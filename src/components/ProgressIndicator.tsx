import { SCENE_ORDER, type SceneId } from '../data/proposalContent';

interface ProgressIndicatorProps {
  scene: SceneId;
}

export function ProgressIndicator({ scene }: ProgressIndicatorProps) {
  const activeIndex = SCENE_ORDER.indexOf(scene);

  return (
    <nav
      aria-label="Garden story progress"
      className="flex items-center gap-1.5 py-2"
    >
      {SCENE_ORDER.map((item, idx) => {
        const isActive = idx === activeIndex;
        const isDone = activeIndex > idx;
        return (
          <span
            key={item}
            aria-current={isActive ? 'step' : undefined}
            className="block rounded-full transition-all duration-300"
            style={{
              width: isActive ? '22px' : '7px',
              height: '7px',
              background: isActive
                ? 'linear-gradient(90deg, #D9B77A 0%, #E3294F 65%, #F29AAE 100%)'
                : isDone
                  ? 'rgba(217, 183, 122, 0.72)'
                  : 'rgba(255, 245, 242, 0.24)',
              boxShadow: isActive
                ? '0 0 12px rgba(227, 41, 79, 0.72)'
                : 'none',
            }}
          />
        );
      })}
    </nav>
  );
}
