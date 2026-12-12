import { motion, useReducedMotion } from 'motion/react';

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  rotate: number;
  opacity: number;
}

const PETALS: PetalSpec[] = [
  { id: 1, leftPercent: 8, size: 14, delay: 0, duration: 16, sway: 28, rotate: 40, opacity: 0.45 },
  { id: 2, leftPercent: 22, size: 11, delay: 3.5, duration: 19, sway: -22, rotate: -35, opacity: 0.36 },
  { id: 3, leftPercent: 39, size: 15, delay: 6, duration: 17, sway: 24, rotate: 55, opacity: 0.4 },
  { id: 4, leftPercent: 56, size: 12, delay: 1.5, duration: 20, sway: -30, rotate: -45, opacity: 0.34 },
  { id: 5, leftPercent: 72, size: 16, delay: 5, duration: 18, sway: 20, rotate: 30, opacity: 0.42 },
  { id: 6, leftPercent: 87, size: 12, delay: 8.5, duration: 21, sway: -24, rotate: -60, opacity: 0.35 },
  { id: 7, leftPercent: 15, size: 10, delay: 10, duration: 22, sway: 18, rotate: 25, opacity: 0.3 },
  { id: 8, leftPercent: 64, size: 13, delay: 12, duration: 19, sway: -18, rotate: 50, opacity: 0.35 },
];

export function FloatingPetals({ dense = false }: { dense?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  const activePetals = dense ? PETALS : PETALS.slice(0, 6);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {activePetals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            rotate: [0, petal.rotate, petal.rotate * 1.6, petal.rotate * 2.2],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${petal.leftPercent}%`,
            top: 0,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 20 25"
            fill="none"
          >
            <path
              d="M10 1C15.5 4.5 18.5 11.5 16.5 18C14.8 23.2 11.2 24.2 10 24C8.8 24.2 5.2 23.2 3.5 18C1.5 11.5 4.5 4.5 10 1Z"
              fill={petal.id % 2 === 0 ? '#D8A7AB' : '#C98E95'}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function PaperBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="paper-grain pointer-events-none fixed inset-0 z-0"
    />
  );
}
