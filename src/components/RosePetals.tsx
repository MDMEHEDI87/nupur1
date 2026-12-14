import type { SceneId } from '../data/proposalContent';

interface RosePetalsProps {
  scene: SceneId;
  prefersReducedMotion: boolean;
}

const PETAL_SET = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 19) % 92)}%`,
  width: 11 + (i % 4) * 3,
  height: 15 + (i % 4) * 3,
  duration: `${9.5 + (i % 5) * 1.9}s`,
  delay: `${-((i * 1.45) % 10)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 9)}px`,
  rot: `${(i % 2 === 0 ? 1 : -1) * (120 + (i % 4) * 45)}deg`,
  opacity: 0.45 + (i % 3) * 0.16,
  tone: i % 3 === 0 ? '#F29AAE' : i % 2 === 0 ? '#E3294F' : '#A91632',
}));

export function RosePetals({ scene, prefersReducedMotion }: RosePetalsProps) {
  if (prefersReducedMotion) return null;

  const visibleCount =
    scene === 'yes'
      ? 18
      : scene === 'proposal' || scene === 'rose'
        ? 11
        : scene === 'thinking'
          ? 5
          : 7;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-[6]"
    >
      {PETAL_SET.slice(0, visibleCount).map((petal) => (
        <span
          key={petal.id}
          className="floating-petal-node"
          style={
            {
              left: petal.left,
              width: `${petal.width}px`,
              height: `${petal.height}px`,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
              '--petal-drift': petal.drift,
              '--petal-rot': petal.rot,
              '--petal-opacity': petal.opacity,
            } as React.CSSProperties
          }
        >
          <svg
            viewBox="0 0 24 30"
            width={petal.width}
            height={petal.height}
            fill="none"
          >
            <path
              d="M12 2C18.5 6.5 22 14.5 19.2 22C16.8 27.6 10.5 28.4 6.2 24.4C2.2 20.6 2.8 11.4 12 2Z"
              fill={petal.tone}
              fillOpacity="0.82"
            />
            <path
              d="M12 4.5C15 9.2 16 15.2 13.8 21.8"
              stroke="#FFF5F2"
              strokeOpacity="0.28"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
