import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { PROPOSAL_CONTENT } from '../data/proposalContent';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import singleRoseImg from '../assets/images/crimson_rose_single_1797259812897.jpg';

interface IntroSceneProps {
  prefersReducedMotion: boolean;
  onPulseParticle: (x: number, y: number) => void;
  onEnter: () => void;
}

export function IntroScene({
  prefersReducedMotion,
  onPulseParticle,
  onEnter,
}: IntroSceneProps) {
  const [imgBroken, setImgBroken] = useState(false);
  const [isBlooming, setIsBlooming] = useState(false);
  const copy = PROPOSAL_CONTENT.intro;

  const handleEnter = () => {
    setIsBlooming(true);
    onPulseParticle(window.innerWidth / 2, window.innerHeight * 0.34);
    onEnter();
  };

  return (
    <div className="flex-1 flex flex-col justify-between w-full">
      <div className="stage-center">
        {/* Emerging Crimson Rose from Midnight Darkness */}
        <motion.button
          type="button"
          aria-label="Illuminated crimson rose"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            onPulseParticle(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2
            );
          }}
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 0.88, filter: 'brightness(0.45)' }
          }
          animate={
            isBlooming
              ? { opacity: 1, scale: 1.09, filter: 'brightness(1.22)' }
              : { opacity: 1, scale: 1, filter: 'brightness(1)' }
          }
          transition={{ duration: prefersReducedMotion ? 0.2 : 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center w-48 h-48 rounded-full bg-transparent border-0 p-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-full blur-2xl pointer-events-none transition-opacity duration-700"
            style={{
              background:
                'radial-gradient(circle, rgba(227, 41, 79, 0.34) 0%, rgba(217, 183, 122, 0.12) 50%, transparent 74%)',
              opacity: isBlooming ? 1 : 0.72,
            }}
          />

          {!imgBroken ? (
            <img
              src={singleRoseImg}
              alt="Single velvet crimson rose emerging from darkness"
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
              className="w-44 h-44 object-cover rounded-full rose-asset-blend select-none"
            />
          ) : (
            <div className="w-40 h-40 rounded-full flex items-center justify-center bg-gradient-to-b from-[#4B0A16] to-[#080609] border border-[#D9B77A]/35">
              <span className="text-4xl" aria-hidden="true">🌹</span>
            </div>
          )}
        </motion.button>

        {/* Glass Message Card */}
        <motion.div
          className="w-full"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.9, delay: prefersReducedMotion ? 0 : 0.35 }}
        >
          <GlassCard variant="frosted" className="text-center">
            <p className="eyebrow-text">{copy.eyebrow}</p>
            <h1 className="heading-display">{copy.title}</h1>
            <hr className="hairline-divider" />
            <p className="prose-expressive">{copy.subtitle}</p>
          </GlassCard>
        </motion.div>
      </div>

      <motion.div
        className="stage-actions"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, delay: prefersReducedMotion ? 0 : 0.65 }}
      >
        <GlassButton variant="primary" onClick={handleEnter}>
          <Sparkles className="w-4 h-4 shrink-0 text-[#D9B77A]" aria-hidden="true" />
          <span>{copy.cta}</span>
        </GlassButton>
      </motion.div>
    </div>
  );
}
