import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';

interface EnvelopeOpenerProps {
  onOpenComplete: () => void;
}

export function EnvelopeOpener({ onOpenComplete }: EnvelopeOpenerProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    const delay = prefersReducedMotion ? 150 : 1050;
    window.setTimeout(() => {
      onOpenComplete();
    }, delay);
  };

  return (
    <main className="relative z-20 flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={
          isOpening
            ? { opacity: 0, scale: prefersReducedMotion ? 1 : 1.04, y: prefersReducedMotion ? 0 : -18 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{
          duration: isOpening ? 0.65 : 0.9,
          delay: isOpening && !prefersReducedMotion ? 0.45 : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="w-full max-w-md text-center"
      >
        {/* Envelope Visual */}
        <div
          className="relative mx-auto w-full max-w-[360px] select-none"
          style={{ perspective: '1200px' }}
        >
          <div className="relative h-56 w-full overflow-visible rounded-sm bg-[#ede1d2] shadow-[0_28px_60px_-22px_rgba(54,37,33,0.28)] ring-1 ring-umber/15 sm:h-64">
            {/* Inner letter peeking upward on open */}
            <motion.div
              aria-hidden="true"
              initial={{ y: 8 }}
              animate={isOpening ? { y: -44 } : { y: 8 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-5 top-4 bottom-4 rounded-xs bg-[#fcf9f4] px-5 py-6 shadow-sm ring-1 ring-umber/10"
            >
              <div className="h-full border border-dusty-rose/25 p-3 flex flex-col justify-center items-center">
                <span className="font-handwriting text-xl text-burgundy">
                  {siteConfig.hero.title}
                </span>
              </div>
            </motion.div>

            {/* Left & right envelope pocket triangles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-sm"
            >
              <svg
                viewBox="0 0 360 256"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                {/* Left fold */}
                <polygon points="0,0 185,138 0,256" fill="#f3e9dc" />
                {/* Right fold */}
                <polygon points="360,0 175,138 360,256" fill="#efe3d3" />
                {/* Bottom fold */}
                <polygon points="0,256 180,122 360,256" fill="#f7efe4" />
                <polyline
                  points="0,256 180,122 360,256"
                  fill="none"
                  stroke="rgba(109,84,76,0.16)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Top hinged envelope flap */}
            <motion.div
              aria-hidden="true"
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: 165 } : { rotateX: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56%]"
            >
              <svg viewBox="0 0 360 144" preserveAspectRatio="none" className="h-full w-full drop-shadow-sm">
                <polygon points="0,0 360,0 180,140" fill="#efe2d1" />
                <polyline
                  points="0,0 180,140 360,0"
                  fill="none"
                  stroke="rgba(109,84,76,0.2)"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>

            {/* Burgundy Wax Seal centered on flap tip */}
            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              aria-label="Break wax seal and open letter"
              initial={{ scale: 1, opacity: 1 }}
              animate={
                isOpening
                  ? { scale: 1.18, opacity: 0, y: -12 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              whileHover={isOpening || prefersReducedMotion ? undefined : { scale: 1.06 }}
              whileTap={isOpening || prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="wax-seal-surface absolute left-1/2 top-[52%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#a84654]/40 text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy disabled:cursor-default"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f8f2ea]/25 font-display text-lg font-semibold tracking-widest text-[#f8f2ea]/95">
                {siteConfig.openingEnvelope.waxMonogram}
              </span>
            </motion.button>
          </div>
        </div>

        {/* Letterhead Text & CTA */}
        <div className="mt-10 space-y-2.5">
          <p className="font-serif text-xs tracking-[0.2em] text-umber uppercase">
            {siteConfig.openingEnvelope.dateLine}
          </p>
          <h1 className="font-display text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
            {siteConfig.openingEnvelope.toLine}
          </h1>
          <p className="font-serif text-base text-umber italic">
            {siteConfig.openingEnvelope.teaseLine}
          </p>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm bg-burgundy px-8 py-3 font-serif text-sm tracking-[0.12em] text-cream uppercase shadow-[0_10px_25px_-10px_rgba(110,38,50,0.6)] transition-all duration-200 hover:bg-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy disabled:opacity-65 whitespace-nowrap"
          >
            {siteConfig.openingEnvelope.buttonLabel}
          </button>
        </div>
      </motion.div>
    </main>
  );
}
