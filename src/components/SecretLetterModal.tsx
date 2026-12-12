import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Heart, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface SecretLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SecretLetterModal({ isOpen, onClose }: SecretLetterModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="secret-letter-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/55 px-5 py-8"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.97 }
            }
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="stationery-paper relative w-full max-w-md rounded-xs px-7 py-10 text-center sm:px-10 sm:py-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close secret letter"
              className="absolute top-3 right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-umber transition-colors hover:bg-parchment hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blush/25 text-burgundy">
              <Heart className="h-4 w-4 fill-burgundy/20" strokeWidth={1.6} />
            </div>

            <p
              id="secret-letter-heading"
              className="mt-5 font-serif text-xs tracking-[0.2em] text-umber uppercase"
            >
              {siteConfig.secretLetter.eyebrow}
            </p>

            <div aria-hidden="true" className="mx-auto my-5 h-px w-12 bg-dusty-rose/50" />

            <p className="font-serif text-base leading-relaxed text-espresso sm:text-lg">
              {siteConfig.secretLetter.message}
            </p>

            <p className="mt-7 font-handwriting text-2xl text-burgundy">
              {siteConfig.secretLetter.signature}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
