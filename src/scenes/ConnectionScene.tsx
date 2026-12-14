import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROPOSAL_CONTENT } from '../data/proposalContent';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';

interface ConnectionSceneProps {
  prefersReducedMotion: boolean;
  onPulseParticle: (x: number, y: number) => void;
  onNext: () => void;
}

export function ConnectionScene({
  prefersReducedMotion,
  onPulseParticle,
  onNext,
}: ConnectionSceneProps) {
  const { eyebrow, lines, cta } = PROPOSAL_CONTENT.connection;
  const [revealedCount, setRevealedCount] = useState<number>(
    prefersReducedMotion ? lines.length : 1
  );

  // Comfortable gentle auto-reveal so she never waits unnecessarily, plus instant tap advance
  useEffect(() => {
    if (prefersReducedMotion || revealedCount >= lines.length) return;
    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => Math.min(lines.length, prev + 1));
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [revealedCount, lines.length, prefersReducedMotion]);

  const handleCardTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (revealedCount < lines.length) {
      setRevealedCount((prev) => Math.min(lines.length, prev + 1));
      onPulseParticle(e.clientX, e.clientY);
    }
  };

  const progressPct = Math.round((revealedCount / lines.length) * 100);

  return (
    <div className="flex-1 flex flex-col justify-between w-full">
      <div className="stage-center">
        {/* Garden Pathway Progress Ribbon */}
        <div className="w-full px-1 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.14em] uppercase text-[#D9B77A]/90 font-sans">
            <span>{eyebrow}</span>
            <span className="tabular-nums">
              {revealedCount} / {lines.length}
            </span>
          </div>
          <div
            className="w-full h-1 rounded-full overflow-hidden"
            style={{ background: 'rgba(255, 245, 242, 0.14)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progressPct}%`,
                background:
                  'linear-gradient(90deg, #A91632 0%, #E3294F 55%, #D9B77A 100%)',
                boxShadow: '0 0 12px rgba(227, 41, 79, 0.65)',
              }}
            />
          </div>
        </div>

        <div className="w-full cursor-pointer" onClick={handleCardTap}>
          <GlassCard variant="frosted" spacious>
            <div className="flex flex-col gap-2.5 text-center">
              {lines.map((line, index) => {
                const isShown = index < revealedCount;
                const isLastLine = index === lines.length - 1;
                return (
                  <motion.p
                    key={line}
                    initial={false}
                    animate={{
                      opacity: isShown ? 1 : 0.16,
                      y: isShown ? 0 : 6,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      isLastLine && isShown
                        ? 'prose-emphasis text-[1.12rem] pt-1'
                        : 'prose-expressive text-[1.01rem]'
                    }
                  >
                    {line}
                  </motion.p>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="stage-actions">
        <GlassButton
          variant="primary"
          onClick={() => {
            if (revealedCount < lines.length) {
              setRevealedCount(lines.length);
            }
            onNext();
          }}
        >
          <span>{cta}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </GlassButton>
      </div>
    </div>
  );
}
