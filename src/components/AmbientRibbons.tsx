import { motion, useReducedMotion } from 'framer-motion';

interface AmbientRibbonsProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const MOTES = [
  { cx: '12%', cy: '28%', r: 2.2, delay: 0 },
  { cx: '28%', cy: '62%', r: 1.8, delay: 1.1 },
  { cx: '48%', cy: '22%', r: 2.5, delay: 0.6 },
  { cx: '66%', cy: '74%', r: 1.9, delay: 1.8 },
  { cx: '84%', cy: '34%', r: 2.3, delay: 0.9 },
  { cx: '92%', cy: '68%', r: 1.6, delay: 2.2 },
];

/**
 * Subtle flowing bezier ribbon curves and drifting warm motes inspired by
 * editorial café motion design. Stays strictly within the warm ivory/beige/brown palette.
 */
export function AmbientRibbons({
  variant = 'light',
  className = '',
}: AmbientRibbonsProps) {
  const shouldReduceMotion = useReducedMotion();
  const strokePrimary =
    variant === 'dark' ? 'rgba(239, 227, 214, 0.24)' : 'rgba(148, 121, 101, 0.22)';
  const strokeSecondary =
    variant === 'dark' ? 'rgba(239, 227, 214, 0.14)' : 'rgba(90, 56, 40, 0.12)';
  const moteFill =
    variant === 'dark' ? 'rgba(251, 249, 244, 0.45)' : 'rgba(148, 121, 101, 0.35)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <motion.path
          d="M-80 260 C 220 120, 480 360, 780 210 C 1060 70, 1260 280, 1520 160"
          stroke={strokePrimary}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={shouldReduceMotion ? undefined : { pathLength: 0.2, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          d="M-60 190 C 260 320, 540 90, 860 240 C 1140 370, 1320 120, 1520 220"
          stroke={strokeSecondary}
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={shouldReduceMotion ? undefined : { pathLength: 0.15, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {MOTES.map((mote, index) => (
          <motion.circle
            key={index}
            cx={mote.cx}
            cy={mote.cy}
            r={mote.r}
            fill={moteFill}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [-6, 6, -6],
                    opacity: [0.3, 0.85, 0.3],
                  }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 4.5 + index * 0.5,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          />
        ))}
      </svg>
    </div>
  );
}
