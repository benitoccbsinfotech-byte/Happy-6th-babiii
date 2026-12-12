import { motion, useReducedMotion } from 'motion/react';
import { Heart } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface MonthsaryLetterProps {
  onOpenSecretLetter: () => void;
}

export function MonthsaryLetter({ onOpenSecretLetter }: MonthsaryLetterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="monthsary-letter-heading"
      className="relative z-20 px-4 pt-8 pb-16 sm:px-8 md:pt-12 md:pb-24"
    >
      <motion.article
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 28, scale: 0.985 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="stationery-paper relative mx-auto max-w-2xl rounded-xs px-6 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20"
      >
        {/* Subtle top pressed-ink ornament */}
        <div
          aria-hidden="true"
          className="mb-8 flex items-center justify-center gap-3 text-dusty-rose/75"
        >
          <span className="h-px w-10 bg-umber/20" />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 22c0-6-4-9.5-8-10.5C6.5 9.5 9.5 6.5 12 2c2.5 4.5 5.5 7.5 8 9.5-4 1-8 4.5-8 10.5z" />
          </svg>
          <span className="h-px w-10 bg-umber/20" />
        </div>

        <header className="text-center">
          <p className="font-serif text-xs tracking-[0.2em] text-umber uppercase">
            {siteConfig.monthsaryLetter.eyebrow}
          </p>
          <h2
            id="monthsary-letter-heading"
            className="mt-2 font-handwriting text-4xl text-burgundy sm:text-5xl"
          >
            {siteConfig.monthsaryLetter.heading}
          </h2>
        </header>

        <div className="mt-10 space-y-6 font-serif text-[16px] leading-[1.85] text-espresso sm:text-[17px]">
          {siteConfig.monthsaryLetter.paragraphs.map((paragraph, index) => {
            if (paragraph.emphasis === 'bold') {
              return (
                <p
                  key={index}
                  className="pt-2 font-display text-2xl font-semibold tracking-tight text-burgundy sm:text-3xl"
                >
                  {paragraph.text}
                </p>
              );
            }

            if (paragraph.emphasis === 'date') {
              return (
                <p
                  key={index}
                  className="font-serif text-sm tracking-[0.14em] text-umber"
                >
                  {paragraph.text}
                </p>
              );
            }

            return <p key={index}>{paragraph.text}</p>;
          })}
        </div>

        {/* Stationery footer with subtle hidden secret heart button */}
        <footer className="mt-12 flex items-end justify-between border-t border-umber/12 pt-6">
          <p className="font-handwriting text-2xl text-umber">
            {siteConfig.monthsaryLetter.postscriptMark}
          </p>

          {/* Subtle discoverable heart button */}
          <button
            type="button"
            onClick={onOpenSecretLetter}
            aria-label="Discover hidden secret love letter"
            title={siteConfig.secretLetter.triggerHint}
            className="group relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-dusty-rose/65 transition-all duration-300 hover:scale-110 hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
          >
            <Heart
              className="h-4 w-4 transition-transform duration-300 group-hover:fill-burgundy/20"
              strokeWidth={1.6}
            />
          </button>
        </footer>
      </motion.article>
    </section>
  );
}
