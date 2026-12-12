import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { padTwoDigits, RelationshipElapsed } from '../utils/timeManila';

interface RelationshipCounterProps {
  elapsed: RelationshipElapsed;
}

function AnimatedDigit({ value }: { value: string }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <span className="font-display text-4xl font-medium tracking-tight text-burgundy tabular-nums sm:text-5xl md:text-6xl">
        {value}
      </span>
    );
  }

  return (
    <motion.span
      key={value}
      initial={{ opacity: 0.55, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block font-display text-4xl font-medium tracking-tight text-burgundy tabular-nums sm:text-5xl md:text-6xl"
    >
      {value}
    </motion.span>
  );
}

export function RelationshipCounter({ elapsed }: RelationshipCounterProps) {
  const prefersReducedMotion = useReducedMotion();

  const items = [
    { label: elapsed.months === 1 ? 'Month' : 'Months', value: String(elapsed.months) },
    { label: elapsed.days === 1 ? 'Day' : 'Days', value: padTwoDigits(elapsed.days) },
    { label: elapsed.hours === 1 ? 'Hour' : 'Hours', value: padTwoDigits(elapsed.hours) },
    { label: elapsed.minutes === 1 ? 'Minute' : 'Minutes', value: padTwoDigits(elapsed.minutes) },
    { label: elapsed.seconds === 1 ? 'Second' : 'Seconds', value: padTwoDigits(elapsed.seconds) },
  ];

  return (
    <section
      id="our-time"
      aria-labelledby="counter-heading"
      className="relative z-20 px-6 pt-20 pb-14 sm:px-10 md:pt-28 md:pb-16"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-5xl text-center"
      >
        <p className="font-serif text-xs tracking-[0.22em] text-umber uppercase">
          {siteConfig.counter.sinceLabel}
        </p>

        <h2
          id="counter-heading"
          className="mt-3 font-display text-3xl font-medium tracking-tight text-espresso sm:text-4xl md:text-5xl"
        >
          {siteConfig.counter.sectionTitle}
        </h2>

        {/* Counter Strip */}
        <div className="mt-12 border-y border-umber/15 py-10 sm:py-12">
          <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-5 sm:gap-y-0">
            {items.map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col items-center justify-center px-2 ${
                  idx === items.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                } ${idx < items.length - 1 ? 'sm:border-r sm:border-umber/15' : ''}`}
              >
                <AnimatedDigit value={item.value} />
                <span className="mt-2 font-serif text-xs tracking-[0.18em] text-umber uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-xl font-serif text-base leading-relaxed text-umber italic sm:text-lg">
          {siteConfig.counter.caption}
        </p>
      </motion.div>
    </section>
  );
}
