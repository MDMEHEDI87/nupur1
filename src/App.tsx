import { useCallback, useRef, useState } from 'react';
import { PROPOSAL_CONTENT } from './data/proposalContent';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSceneNavigation } from './hooks/useSceneNavigation';
import { useAudio } from './hooks/useAudio';
import { useParticles } from './hooks/useParticles';
import { RoseGarden } from './components/RoseGarden';
import { Fireflies } from './components/Fireflies';
import { RosePetals } from './components/RosePetals';
import { ProgressIndicator } from './components/ProgressIndicator';
import { MusicControl } from './components/MusicControl';
import { SceneTransition } from './components/SceneTransition';
import { IntroScene } from './scenes/IntroScene';
import { ConnectionScene } from './scenes/ConnectionScene';
import { RoseScene } from './scenes/RoseScene';
import { ProposalScene } from './scenes/ProposalScene';
import { EndingScene } from './scenes/EndingScene';

interface TapRipple {
  id: number;
  x: number;
  y: number;
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rippleIdRef = useRef(0);
  const [bgRipples, setBgRipples] = useState<TapRipple[]>([]);

  const audio = useAudio();
  const navigation = useSceneNavigation(audio.playTransitionSfx);
  const { emitBurst, emitCelebrationExplosion } = useParticles(
    canvasRef,
    navigation.currentScene,
    prefersReducedMotion
  );

  const handleBackgroundPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('button, a, [role="button"]')) {
        return;
      }

      const x = event.clientX;
      const y = event.clientY;
      if (!x && !y) return;

      emitBurst(x, y, 6);
      const id = ++rippleIdRef.current;
      setBgRipples((prev) => [...prev.slice(-4), { id, x, y }]);
      window.setTimeout(() => {
        setBgRipples((prev) => prev.filter((r) => r.id !== id));
      }, 740);
    },
    [emitBurst, prefersReducedMotion]
  );

  const handlePulseParticle = useCallback(
    (x: number, y: number) => {
      audio.playClickSfx();
      emitBurst(x, y, 10);
    },
    [audio, emitBurst]
  );

  const handleReplay = useCallback(() => {
    audio.playClickSfx();
    audio.resetAudio();
    navigation.resetExperience();
  }, [audio, navigation]);

  const { currentScene, isTransitioning, transitionTone, replayKey, goToScene } =
    navigation;

  const isEnding = currentScene === 'yes' || currentScene === 'thinking';

  return (
    <div
      onPointerDown={handleBackgroundPointerDown}
      className="relative min-h-[100dvh] w-full overflow-x-hidden"
    >
      {/* Depth Layers 1–4 & 6: Night Sky, Fog, Garden Arches, Foliage & Butterflies */}
      <RoseGarden
        scene={currentScene}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Depth Layer 6: Floating Crimson & Soft Rose Petals */}
      <RosePetals
        scene={currentScene}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Depth Layer 7: Golden Fireflies, Pollen Dust & Celebrations */}
      <Fireflies canvasRef={canvasRef} />

      {bgRipples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="bg-touch-ripple"
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
        />
      ))}

      {/* Depth Layer 5: Mobile-First Interactive Rose Stage */}
      <main className="mobile-stage">
        <header className="stage-top-utility">
          <div className="flex items-center min-w-0">
            {!isEnding ? (
              <ProgressIndicator scene={currentScene} />
            ) : (
              <span className="text-[0.76rem] font-sans tracking-[0.1em] uppercase text-[#D9B77A]/85 truncate">
                {PROPOSAL_CONTENT[currentScene].chapterLabel}
              </span>
            )}
          </div>

          <MusicControl
            isPlaying={audio.isMusicPlaying}
            isMuted={audio.isMuted}
            onToggleMusic={() => {
              audio.playClickSfx();
              audio.toggleMusic();
            }}
            onToggleMute={() => audio.toggleMute()}
          />
        </header>

        <SceneTransition
          sceneKey={`${currentScene}-${replayKey}`}
          isTransitioning={isTransitioning}
          transitionTone={transitionTone}
          prefersReducedMotion={prefersReducedMotion}
        >
          {currentScene === 'intro' && (
            <IntroScene
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={handlePulseParticle}
              onEnter={() => {
                audio.playClickSfx();
                goToScene('connection', 'garden', 320);
              }}
            />
          )}

          {currentScene === 'connection' && (
            <ConnectionScene
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={handlePulseParticle}
              onNext={() => {
                audio.playClickSfx();
                goToScene('rose', 'garden', 280);
              }}
            />
          )}

          {currentScene === 'rose' && (
            <RoseScene
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={handlePulseParticle}
              onNext={() => {
                audio.playClickSfx();
                goToScene('proposal', 'garden', 320);
              }}
            />
          )}

          {currentScene === 'proposal' && (
            <ProposalScene
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={handlePulseParticle}
              onYes={() => {
                audio.playCelebrationSfx();
                goToScene('yes', 'celebration', 420);
              }}
              onThinking={() => {
                audio.playClickSfx();
                goToScene('thinking', 'moonlit', 320);
              }}
            />
          )}

          {currentScene === 'yes' && (
            <EndingScene
              mode="yes"
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={handlePulseParticle}
              onExplosion={emitCelebrationExplosion}
              onReplay={handleReplay}
            />
          )}

          {currentScene === 'thinking' && (
            <EndingScene
              mode="thinking"
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={handlePulseParticle}
              onReplay={handleReplay}
            />
          )}
        </SceneTransition>
      </main>
    </div>
  );
}
