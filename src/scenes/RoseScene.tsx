import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { PROPOSAL_CONTENT } from '../data/proposalContent';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import bloomRoseImg from '../assets/images/crimson_rose_bloom_hero_1797259816118.jpg';

interface RoseSceneProps {
  prefersReducedMotion: boolean;
  onPulseParticle: (x: number, y: number) => void;
  onNext: () => void;
}

export function RoseScene({
  prefersReducedMotion,
  onPulseParticle,
  onNext,
}: RoseSceneProps) {
  const [imgBroken, setImgBroken] = useState(false);
  const copy = PROPOSAL_CONTENT.rose;

  return (
    <div className="flex-1 flex flex-col justify-between w-full">
      <div className="stage-center">
        {/* Giant Blooming Crimson Rose Hero */}
        <motion.button
          type="button"
          aria-label="Giant blooming crimson rose"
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
              : { opacity: 0, scale: 0.86, rotate: -3 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: [0.96, 1.02, 1], rotate: 0 }
          }
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center w-48 h-48 rounded-full bg-transparent border-0 p-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full blur-2xl pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(227, 41, 79, 0.38) 0%, rgba(217, 183, 122, 0.16) 48%, transparent 74%)',
            }}
          />

          {!imgBroken ? (
            <img
              src={bloomRoseImg}
              alt="Velvety crimson rose in lush full bloom with golden pollen"
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
              className="w-48 h-48 object-cover rounded-full rose-asset-blend select-none"
            />
          ) : (
            <div className="w-40 h-40 rounded-full flex items-center justify-center bg-gradient-to-b from-[#A91632]/40 to-[#080609] border border-[#D9B77A]/40">
              <span className="text-4xl" aria-hidden="true">🌹</span>
            </div>
          )}
        </motion.button>

        {/* Honest Confession Card */}
        <motion.div
          className="w-full"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, delay: prefersReducedMotion ? 0 : 0.2 }}
        >
          <GlassCard variant="crimson" className="text-center">
            <p className="eyebrow-text">{copy.eyebrow}</p>
            <h2 className="heading-display text-[1.52rem]">{copy.heading}</h2>

            <div className="flex flex-col gap-2 pt-1">
              {copy.lines.map((line, idx) => {
                const isLast = idx === copy.lines.length - 1;
                return (
                  <p
                    key={line}
                    className={
                      isLast
                        ? 'prose-emphasis crimson-gold-highlight pt-0.5'
                        : 'prose-expressive text-[0.99rem]'
                    }
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div className="stage-actions">
        <GlassButton variant="primary" onClick={onNext}>
          <Sparkles className="w-4 h-4 shrink-0 text-[#D9B77A]" aria-hidden="true" />
          <span>{copy.cta}</span>
        </GlassButton>
      </div>
    </div>
  );
}
