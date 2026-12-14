import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { PROPOSAL_CONTENT } from '../data/proposalContent';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassHeart } from '../components/GlassHeart';
import singleRoseImg from '../assets/images/crimson_rose_single_1797259812897.jpg';

interface EndingSceneProps {
  mode: 'yes' | 'thinking';
  prefersReducedMotion: boolean;
  onPulseParticle: (x: number, y: number) => void;
  onExplosion?: (x: number, y: number) => void;
  onReplay: () => void;
}

export function EndingScene({
  mode,
  prefersReducedMotion,
  onPulseParticle,
  onExplosion,
  onReplay,
}: EndingSceneProps) {
  const [imgBroken, setImgBroken] = useState(false);

  useEffect(() => {
    if (mode !== 'yes' || prefersReducedMotion || !onExplosion) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    onExplosion(w * 0.5, h * 0.34);
    const t1 = window.setTimeout(() => onExplosion(w * 0.28, h * 0.44), 320);
    const t2 = window.setTimeout(() => onExplosion(w * 0.72, h * 0.44), 560);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [mode, prefersReducedMotion, onExplosion]);

  if (mode === 'yes') {
    const copy = PROPOSAL_CONTENT.yes;
    return (
      <div className="flex-1 flex flex-col justify-between w-full">
        <div className="stage-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassHeart
              size={104}
              tone="gold"
              prefersReducedMotion={prefersReducedMotion}
              onPulseParticle={onPulseParticle}
            />
          </motion.div>

          <motion.div
            className="w-full"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
          >
            <GlassCard variant="crimson" spacious className="text-center">
              <p className="eyebrow-text">{copy.eyebrow}</p>
              <h2 className="heading-display">{copy.heading}</h2>

              <div className="flex flex-col gap-2 pt-1">
                {copy.paragraphs.map((para) => (
                  <p key={para} className="prose-expressive">
                    {para}
                  </p>
                ))}
              </div>

              <hr className="hairline-divider" />

              <div className="signature-block">
                <span className="signature-lead">{copy.signOffLead}</span>
                <span className="signature-name">{copy.signature}</span>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        <div className="stage-actions">
          <GlassButton variant="primary" onClick={onReplay}>
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.cta}</span>
          </GlassButton>
        </div>
      </div>
    );
  }

  const copy = PROPOSAL_CONTENT.thinking;
  return (
    <div className="flex-1 flex flex-col justify-between w-full">
      <div className="stage-center">
        {/* Peaceful single rose beside softly illuminated glass heart */}
        <motion.div
          className="flex items-center justify-center gap-3"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {!imgBroken && (
            <img
              src={singleRoseImg}
              alt="Single crimson rose in quiet moonlight"
              referrerPolicy="no-referrer"
              onError={() => setImgBroken(true)}
              className="w-24 h-24 object-cover rounded-full rose-asset-blend select-none"
            />
          )}
          <GlassHeart
            size={80}
            tone="moonlit"
            prefersReducedMotion={prefersReducedMotion}
            onPulseParticle={onPulseParticle}
          />
        </motion.div>

        <motion.div
          className="w-full"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16 }}
        >
          <GlassCard variant="moonlit" spacious className="text-center">
            <p className="eyebrow-text">{copy.eyebrow}</p>
            <h2 className="heading-display text-[1.68rem]">{copy.heading}</h2>

            <div className="flex flex-col gap-2 pt-1">
              {copy.paragraphs.map((para) => (
                <p key={para} className="prose-expressive">
                  {para}
                </p>
              ))}
            </div>

            <hr className="hairline-divider" />

            <div className="signature-block">
              <span className="signature-name">{copy.signature}</span>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div className="stage-actions">
        <GlassButton variant="secondary" onClick={onReplay}>
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.cta}</span>
        </GlassButton>
      </div>
    </div>
  );
}
