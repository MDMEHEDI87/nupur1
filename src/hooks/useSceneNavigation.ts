import { useCallback, useRef, useState } from 'react';
import type { SceneId } from '../data/proposalContent';

export type TransitionTone = 'garden' | 'celebration' | 'moonlit';

export interface SceneNavigationState {
  currentScene: SceneId;
  isTransitioning: boolean;
  transitionTone: TransitionTone;
  replayKey: number;
  goToScene: (
    nextScene: SceneId,
    tone?: TransitionTone,
    delayMs?: number
  ) => void;
  resetExperience: () => void;
}

export function useSceneNavigation(
  onBeforeNavigate?: () => void
): SceneNavigationState {
  const [currentScene, setCurrentScene] = useState<SceneId>('intro');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionTone, setTransitionTone] = useState<TransitionTone>('garden');
  const [replayKey, setReplayKey] = useState<number>(0);
  const lockRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const goToScene = useCallback(
    (
      nextScene: SceneId,
      tone: TransitionTone = 'garden',
      delayMs = 280
    ) => {
      if (lockRef.current) return;
      lockRef.current = true;
      setIsTransitioning(true);
      setTransitionTone(tone);
      onBeforeNavigate?.();

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      timerRef.current = window.setTimeout(() => {
        setCurrentScene(nextScene);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setIsTransitioning(false);
        window.setTimeout(() => {
          lockRef.current = false;
        }, 280);
      }, delayMs);
    },
    [onBeforeNavigate]
  );

  const resetExperience = useCallback(() => {
    if (lockRef.current) return;
    lockRef.current = true;
    setIsTransitioning(true);
    setTransitionTone('garden');

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setReplayKey((prev) => prev + 1);
      setCurrentScene('intro');
      window.scrollTo({ top: 0, behavior: 'auto' });
      setIsTransitioning(false);
      window.setTimeout(() => {
        lockRef.current = false;
      }, 280);
    }, 280);
  }, []);

  return {
    currentScene,
    isTransitioning,
    transitionTone,
    replayKey,
    goToScene,
    resetExperience,
  };
}
