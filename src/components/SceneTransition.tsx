import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { SceneId } from '../data/proposalContent';
import type { TransitionTone } from '../hooks/useSceneNavigation';

interface SceneTransitionProps {
  sceneKey: SceneId | string;
  isTransitioning: boolean;
  transitionTone: TransitionTone;
  prefersReducedMotion: boolean;
  children: ReactNode;
}

export function SceneTransition({
  sceneKey,
  isTransitioning,
  transitionTone,
  prefersReducedMotion,
  children,
}: SceneTransitionProps) {
  const veilGradient =
    transitionTone === 'moonlit'
      ? 'radial-gradient(circle at 50% 45%, rgba(255, 245, 242, 0.1) 0%, rgba(20, 7, 12, 0.94) 58%, rgba(8, 6, 9, 0.99) 100%)'
      : transitionTone === 'celebration'
        ? 'radial-gradient(circle at 50% 45%, rgba(227, 41, 79, 0.28) 0%, rgba(38, 7, 14, 0.9) 55%, rgba(8, 6, 9, 0.98) 100%)'
        : 'radial-gradient(circle at 50% 45%, rgba(169, 22, 50, 0.22) 0%, rgba(38, 7, 14, 0.94) 55%, rgba(8, 6, 9, 0.99) 100%)';

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={sceneKey}
          className="flex-1 flex flex-col justify-between w-full"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12, scale: 0.985, filter: 'blur(4px)' }
          }
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -10, scale: 0.985, filter: 'blur(4px)' }
          }
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.52,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-40 pointer-events-none transition-opacity duration-300"
        style={{
          background: veilGradient,
          opacity: isTransitioning ? 1 : 0,
        }}
      />
    </>
  );
}
