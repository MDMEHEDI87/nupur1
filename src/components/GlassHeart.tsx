import { motion } from 'motion/react';

interface GlassHeartProps {
  size?: number;
  tone?: 'crimson' | 'gold' | 'moonlit';
  prefersReducedMotion?: boolean;
  onPulseParticle?: (x: number, y: number) => void;
}

export function GlassHeart({
  size = 112,
  tone = 'crimson',
  prefersReducedMotion = false,
  onPulseParticle,
}: GlassHeartProps) {
  const gradStart =
    tone === 'moonlit'
      ? '#FFF5F2'
      : tone === 'gold'
        ? '#D9B77A'
        : '#F29AAE';
  const gradMid =
    tone === 'moonlit'
      ? 'rgba(242, 154, 174, 0.42)'
      : tone === 'gold'
        ? '#E3294F'
        : '#E3294F';
  const gradEnd =
    tone === 'moonlit' ? 'rgba(75, 10, 22, 0.56)' : '#A91632';

  const gradId = `heart-glass-${tone}`;

  return (
    <motion.button
      type="button"
      aria-label="Illuminated glass heart"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        onPulseParticle?.(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
      }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              scale: [1, 1.045, 1],
              y: [0, -5, 0],
            }
      }
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
      className="relative flex items-center justify-center rounded-full bg-transparent border-0 p-2 cursor-pointer focus-visible:outline-2"
      style={{ width: size + 24, height: size + 24 }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-1 rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            tone === 'moonlit'
              ? 'radial-gradient(circle, rgba(255, 245, 242, 0.22), transparent 70%)'
              : 'radial-gradient(circle, rgba(227, 41, 79, 0.45), rgba(217, 183, 122, 0.16) 50%, transparent 72%)',
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        className="relative z-10 drop-shadow-[0_12px_28px_rgba(169,22,50,0.55)]"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="12"
            y1="10"
            x2="68"
            y2="70"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={gradStart} stopOpacity="0.92" />
            <stop offset="50%" stopColor={gradMid} stopOpacity="0.82" />
            <stop offset="100%" stopColor={gradEnd} stopOpacity="0.94" />
          </linearGradient>
        </defs>
        <path
          d="M40 68C40 68 12 49.5 12 29.5C12 20.4 19 13 27.8 13C33.4 13 37.8 16.1 40 20.5C42.2 16.1 46.6 13 52.2 13C61 13 68 20.4 68 29.5C68 49.5 40 68 40 68Z"
          fill={`url(#${gradId})`}
          stroke="#FFF5F2"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <path
          d="M23 23C20.5 25.5 19.5 29.5 20.5 33.5"
          stroke="#FFF5F2"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </motion.button>
  );
}
