import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCountdownToTarget,
  getManilaParts,
  getRelationshipElapsed,
} from './timeManila';

test('getManilaParts converts UTC instant to Asia/Manila wall clock', () => {
  // 2026-12-12T16:00:00Z is 2026-12-13T00:00:00+08:00 in Manila
  const parts = getManilaParts(new Date('2026-12-12T16:00:00Z'));
  assert.deepEqual(parts, {
    year: 2026,
    month: 12,
    day: 13,
    hour: 0,
    minute: 0,
    second: 0,
  });
});

test('getCountdownToTarget stays locked before midnight Manila time and unlocks at zero', () => {
  const target = '2026-12-13T00:00:00+08:00';

  const before = getCountdownToTarget(new Date('2026-12-12T22:30:15+08:00'), target);
  assert.equal(before.isUnlocked, false);
  assert.equal(before.days, 0);
  assert.equal(before.hours, 1);
  assert.equal(before.minutes, 29);
  assert.equal(before.seconds, 45);

  const exact = getCountdownToTarget(new Date('2026-12-13T00:00:00+08:00'), target);
  assert.equal(exact.isUnlocked, true);
  assert.equal(exact.totalMsRemaining, 0);

  const after = getCountdownToTarget(new Date('2026-12-14T10:00:00+08:00'), target);
  assert.equal(after.isUnlocked, true);
});

test('getRelationshipElapsed uses calendar months rather than fixed 30-day months', () => {
  const start = '2026-06-13T00:00:00+08:00';

  // Exact 6th monthsary midnight
  const atSixMonths = getRelationshipElapsed(start, new Date('2026-12-13T00:00:00+08:00'));
  assert.deepEqual(atSixMonths, {
    months: 6,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // One day and 2 hours before 6th monthsary (Nov has 30 days, so Nov 13 -> Dec 12 is 29 days)
  const beforeSixMonths = getRelationshipElapsed(start, new Date('2026-12-12T02:15:30+08:00'));
  assert.deepEqual(beforeSixMonths, {
    months: 5,
    days: 29,
    hours: 2,
    minutes: 15,
    seconds: 30,
  });

  // July 13 -> Aug 14 (July has 31 days; Aug 13 -> Aug 14 is 1 day)
  const twoMonthsOneDay = getRelationshipElapsed(start, new Date('2026-08-14T05:06:07+08:00'));
  assert.deepEqual(twoMonthsOneDay, {
    months: 2,
    days: 1,
    hours: 5,
    minutes: 6,
    seconds: 7,
  });
});

test('getRelationshipElapsed clamps safely if current time precedes start date', () => {
  const start = '2026-06-13T00:00:00+08:00';
  const beforeStart = getRelationshipElapsed(start, new Date('2026-06-12T23:59:59+08:00'));
  assert.deepEqual(beforeStart, {
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
});
