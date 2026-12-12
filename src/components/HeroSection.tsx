import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToCounter = () => {
    const el = document.getElementById('our-time');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="Hero introduction"
      className="relative z-20 flex min-h-screen flex-col justify-between px-6 pt-16 pb-12 sm:px-10 md:pt-24 lg:px-16"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto my-auto flex w-full max-w-3xl flex-col items-center text-center"
      >
        <p className="font-serif text-xs tracking-[0.24em] text-umber uppercase">
          {siteConfig.hero.dateRange}
        </p>

        {/* Delicate botanical ornament */}
        <div
          aria-hidden="true"
          className="my-7 flex items-center justify-center gap-4 text-dusty-rose/75"
        >
          <span className="h-px w-14 bg-umber/20" />
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M12 21s-6.5-4.35-9-9.5C1 7.2 3.8 3.5 7.6 3.5c2.1 0 3.7 1.1 4.4 2.5.7-1.4 2.3-2.5 4.4-2.5 3.8 0 6.6 3.7 4.6 8-2.5 5.15-9 9.5-9 9.5z" />
          </svg>
          <span className="h-px w-14 bg-umber/20" />
        </div>

        <h1 className="font-display text-5xl leading-[1.06] font-medium tracking-tight text-espresso text-balance sm:text-6xl lg:text-7xl">
          {siteConfig.hero.title}
        </h1>

        <p className="mt-7 max-w-xl font-serif text-lg leading-relaxed text-espresso/85 sm:text-xl">
          {siteConfig.hero.subtitle}
        </p>

        <p className="mt-9 font-handwriting text-3xl text-burgundy sm:text-4xl">
          {siteConfig.hero.signature}
        </p>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-10 flex justify-center"
      >
        <button
          type="button"
          onClick={scrollToCounter}
          aria-label="Scroll down to Our Time Together"
          className="group inline-flex min-h-[44px] cursor-pointer flex-col items-center gap-1.5 px-4 py-1 text-umber transition-colors hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
        >
          <span className="font-serif text-[11px] tracking-[0.22em] uppercase">
            {siteConfig.hero.scrollPrompt}
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
