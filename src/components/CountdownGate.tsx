import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { CountdownBreakdown, padTwoDigits } from '../utils/timeManila';

interface CountdownGateProps {
  countdown: CountdownBreakdown;
}

export function CountdownGate({ countdown }: CountdownGateProps) {
  const prefersReducedMotion = useReducedMotion();

  const units = [
    { label: 'Days', value: padTwoDigits(countdown.days) },
    { label: 'Hours', value: padTwoDigits(countdown.hours) },
    { label: 'Minutes', value: padTwoDigits(countdown.minutes) },
    { label: 'Seconds', value: padTwoDigits(countdown.seconds) },
  ];

  return (
    <main className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl"
      >
        <p className="font-serif text-xs tracking-[0.22em] text-umber uppercase">
          {siteConfig.countdown.eyebrow}
        </p>

        {/* Delicate botanical hairline divider */}
        <div
          aria-hidden="true"
          className="mx-auto my-6 flex items-center justify-center gap-4 text-dusty-rose/70"
        >
          <span className="h-px w-14 bg-umber/20" />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 21s-6.5-4.35-9-9.5C1 7.2 3.8 3.5 7.6 3.5c2.1 0 3.7 1.1 4.4 2.5.7-1.4 2.3-2.5 4.4-2.5 3.8 0 6.6 3.7 4.6 8-2.5 5.15-9 9.5-9 9.5z" />
          </svg>
          <span className="h-px w-14 bg-umber/20" />
        </div>

        <h1 className="font-display text-4xl font-medium tracking-tight text-espresso text-balance sm:text-5xl md:text-6xl">
          {siteConfig.countdown.headline}
        </h1>

        <p className="mx-auto mt-5 max-w-md font-serif text-base leading-relaxed text-umber italic">
          {siteConfig.countdown.subtitle}
        </p>

        {/* Countdown Grid */}
        <section
          aria-label="Countdown to December 13, 2026"
          className="mt-10 border-y border-umber/15 py-8 sm:py-10"
        >
          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0">
            {units.map((unit, index) => (
              <div
                key={unit.label}
                className={`flex flex-col items-center px-3 ${
                  index < units.length - 1 ? 'sm:border-r sm:border-umber/15' : ''
                }`}
              >
                <span className="font-display text-5xl font-medium tracking-tight text-burgundy tabular-nums sm:text-6xl">
                  {unit.value}
                </span>
                <span className="mt-2 font-serif text-xs tracking-[0.18em] text-umber uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 font-handwriting text-2xl text-burgundy/85">
          {siteConfig.openingEnvelope.toLine}
        </p>
        <p className="mt-2 font-serif text-xs tracking-wider text-umber/80">
          {siteConfig.countdown.targetLabel}
        </p>
      </motion.div>
    </main>
  );
}
