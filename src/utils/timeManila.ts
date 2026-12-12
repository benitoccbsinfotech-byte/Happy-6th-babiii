export interface ManilaDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  second: number; // 0-59
}

export interface CountdownBreakdown {
  isUnlocked: boolean;
  totalMsRemaining: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface RelationshipElapsed {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const MANILA_OFFSET_MS = 8 * 60 * 60 * 1000;
const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

/**
 * Extracts wall-clock components in Asia/Manila (fixed UTC+8, no DST).
 */
export function getManilaParts(date: Date): ManilaDateParts {
  const shifted = new Date(date.getTime() + MANILA_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
    second: shifted.getUTCSeconds(),
  };
}

/**
 * Converts Manila wall-clock components to a UTC epoch millisecond timestamp.
 */
export function manilaPartsToUtcMs(parts: ManilaDateParts): number {
  return (
    Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) -
    MANILA_OFFSET_MS
  );
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * Adds calendar months in Manila time, clamping day to the end of the target month if needed.
 */
export function addCalendarMonthsManila(
  start: ManilaDateParts,
  monthsToAdd: number
): ManilaDateParts {
  const totalMonths = start.year * 12 + (start.month - 1) + monthsToAdd;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = (totalMonths % 12) + 1;
  const maxDay = daysInMonth(targetYear, targetMonth);
  const targetDay = Math.min(start.day, maxDay);

  return {
    year: targetYear,
    month: targetMonth,
    day: targetDay,
    hour: start.hour,
    minute: start.minute,
    second: start.second,
  };
}

/**
 * Calculates remaining time until targetIso (expected Asia/Manila ISO string).
 */
export function getCountdownToTarget(now: Date, targetIso: string): CountdownBreakdown {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - now.getTime();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      isUnlocked: true,
      totalMsRemaining: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    isUnlocked: false,
    totalMsRemaining: diff,
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * Calculates elapsed relationship duration from startIso using exact calendar months in Asia/Manila time.
 */
export function getRelationshipElapsed(startIso: string, now: Date): RelationshipElapsed {
  const startDate = new Date(startIso);
  const startMs = startDate.getTime();
  const nowMs = now.getTime();

  if (Number.isNaN(startMs) || nowMs <= startMs) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const startParts = getManilaParts(startDate);
  const nowParts = getManilaParts(now);

  let months = (nowParts.year - startParts.year) * 12 + (nowParts.month - startParts.month);
  let anchorParts = addCalendarMonthsManila(startParts, months);
  let anchorMs = manilaPartsToUtcMs(anchorParts);

  if (nowMs < anchorMs && months > 0) {
    months -= 1;
    anchorParts = addCalendarMonthsManila(startParts, months);
    anchorMs = manilaPartsToUtcMs(anchorParts);
  }

  const remainingMs = Math.max(0, nowMs - anchorMs);
  const days = Math.floor(remainingMs / MS_PER_DAY);
  const hours = Math.floor((remainingMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remainingMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remainingMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return { months, days, hours, minutes, seconds };
}

export function padTwoDigits(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}
