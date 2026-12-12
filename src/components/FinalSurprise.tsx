import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface StarNode {
  id: number;
  cx: number;
  cy: number;
  r: number;
  delay: number;
}

// Heart constellation coordinates on a 400x220 viewBox
const HEART_STARS: StarNode[] = [
  { id: 1, cx: 200, cy: 76, r: 2.5, delay: 0.1 },
  { id: 2, cx: 174, cy: 48, r: 2, delay: 0.25 },
  { id: 3, cx: 138, cy: 44, r: 2.4, delay: 0.4 },
  { id: 4, cx: 112, cy: 68, r: 2, delay: 0.55 },
  { id: 5, cx: 116, cy: 106, r: 2.3, delay: 0.7 },
  { id: 6, cx: 154, cy: 144, r: 2, delay: 0.85 },
  { id: 7, cx: 200, cy: 184, r: 3, delay: 1.0 },
  { id: 8, cx: 246, cy: 144, r: 2, delay: 1.15 },
  { id: 9, cx: 284, cy: 106, r: 2.3, delay: 1.3 },
  { id: 10, cx: 288, cy: 68, r: 2, delay: 1.45 },
  { id: 11, cx: 262, cy: 44, r: 2.4, delay: 1.6 },
  { id: 12, cx: 226, cy: 48, r: 2, delay: 1.75 },
];

const CONSTELLATION_PATH =
  'M200,76 L174,48 L138,44 L112,68 L116,106 L154,144 L200,184 L246,144 L284,106 L288,68 L262,44 L226,48 Z';

const AMBIENT_SPARKS = [
  { id: 1, x: '12%', y: '18%', size: 4, delay: 0 },
  { id: 2, x: '26%', y: '72%', size: 3, delay: 0.8 },
  { id: 3, x: '48%', y: '14%', size: 3, delay: 1.6 },
  { id: 4, x: '74%', y: '24%', size: 4, delay: 0.4 },
  { id: 5, x: '86%', y: '66%', size: 3, delay: 1.2 },
  { id: 6, x: '34%', y: '88%', size: 3, delay: 2.0 },
  { id: 7, x: '64%', y: '82%', size: 4, delay: 1.5 },
];

interface FinalSurpriseProps {
  isRevealed: boolean;
  onRevealChange: (revealed: boolean) => void;
}

export function FinalSurprise({ isRevealed, onRevealChange }: FinalSurpriseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="final-surprise-heading"
      className={`relative z-20 overflow-hidden px-6 py-24 transition-colors duration-1000 sm:px-10 md:py-32 ${
        isRevealed ? 'bg-[#211015] text-[#f8f2ea]' : 'bg-transparent text-espresso'
      }`}
    >
      {/* Ambient glowing particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {AMBIENT_SPARKS.map((spark) => (
          <motion.span
            key={spark.id}
            animate={
              prefersReducedMotion
                ? { opacity: isRevealed ? 0.55 : 0.25 }
                : {
                    opacity: isRevealed ? [0.25, 0.75, 0.25] : [0.15, 0.45, 0.15],
                    scale: [1, 1.35, 1],
                  }
            }
            transition={{
              duration: 4.5,
              delay: spark.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: spark.x,
              top: spark.y,
              width: spark.size,
              height: spark.size,
            }}
            className={`absolute rounded-full ${
              isRevealed ? 'bg-[#f3d1d5]' : 'bg-dusty-rose/60'
            }`}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        {/* Sequential closing lines */}
        <div className="space-y-4">
          {siteConfig.finalSurprise.sequenceLines.map((line, index) => (
            <motion.p
              key={line}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.75,
                delay: prefersReducedMotion ? 0 : index * 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`font-serif text-lg sm:text-xl ${
                isRevealed ? 'text-[#e8d9d4]' : 'text-espresso/85'
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.85,
            delay: prefersReducedMotion ? 0 : 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-10 space-y-2"
        >
          <h2
            id="final-surprise-heading"
            className={`font-display text-3xl font-semibold tracking-tight sm:text-5xl ${
              isRevealed ? 'text-[#f8f2ea]' : 'text-burgundy'
            }`}
          >
            {siteConfig.finalSurprise.highlightLine}
          </h2>
          <p
            className={`font-serif text-sm tracking-[0.18em] uppercase ${
              isRevealed ? 'text-[#d8a7ab]' : 'text-umber'
            }`}
          >
            {siteConfig.finalSurprise.dateLine}
          </p>
        </motion.div>

        {/* Interactive Reveal Button */}
        {!isRevealed && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: prefersReducedMotion ? 0 : 1.1 }}
            className="mt-12"
          >
            <button
              type="button"
              onClick={() => onRevealChange(true)}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-sm bg-burgundy px-9 py-3.5 font-serif text-sm tracking-[0.14em] text-cream uppercase shadow-[0_14px_30px_-10px_rgba(110,38,50,0.5)] transition-all duration-200 hover:bg-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy whitespace-nowrap"
            >
              {siteConfig.finalSurprise.buttonLabel}
            </button>
          </motion.div>
        )}

        {/* Revealed Constellation & Finale Scene */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 space-y-8"
            >
              {/* Animated Heart Constellation */}
              <div className="mx-auto max-w-sm">
                <svg
                  viewBox="0 0 400 215"
                  aria-label="Constellation of hearts"
                  className="mx-auto w-full"
                >
                  <motion.path
                    d={CONSTELLATION_PATH}
                    fill="none"
                    stroke="rgba(216, 167, 171, 0.42)"
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                    initial={{ pathLength: prefersReducedMotion ? 1 : 0, opacity: 0.3 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2.2, ease: 'easeInOut' }}
                  />
                  {HEART_STARS.map((star) => (
                    <motion.g key={star.id}>
                      <motion.circle
                        cx={star.cx}
                        cy={star.cy}
                        r={star.r * 2.2}
                        fill="rgba(243, 209, 213, 0.16)"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 0.4 }
                            : { scale: [1, 1.4, 1], opacity: [0.25, 0.65, 0.25] }
                        }
                        transition={{
                          duration: 3,
                          delay: star.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                      <motion.circle
                        cx={star.cx}
                        cy={star.cy}
                        r={star.r}
                        fill="#f8f2ea"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.45, delay: star.delay }}
                      />
                    </motion.g>
                  ))}
                </svg>
              </div>

              {/* Final Customizable Message & Handwritten Signature */}
              <div className="mx-auto max-w-xl space-y-6 pt-2">
                <p className="font-serif text-lg leading-relaxed text-[#f1e6d8] sm:text-xl">
                  {siteConfig.finalSurprise.revealedMessage}
                </p>
                <p className="pt-2 font-handwriting text-4xl text-[#f3d1d5]">
                  {siteConfig.finalSurprise.revealedSignature}
                </p>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onRevealChange(false)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 font-serif text-xs tracking-[0.16em] text-[#d8a7ab] uppercase transition-colors hover:text-[#f8f2ea] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d1d5]"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Return to warm daylight</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
