import { motion } from 'motion/react';
import { Heart, Clock } from 'lucide-react';
import { PROPOSAL_CONTENT } from '../data/proposalContent';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassHeart } from '../components/GlassHeart';

interface ProposalSceneProps {
  prefersReducedMotion: boolean;
  onPulseParticle: (x: number, y: number) => void;
  onYes: () => void;
  onThinking: () => void;
}

export function ProposalScene({
  prefersReducedMotion,
  onPulseParticle,
  onYes,
  onThinking,
}: ProposalSceneProps) {
  const copy = PROPOSAL_CONTENT.proposal;

  return (
    <div className="flex-1 flex flex-col justify-between w-full">
      <div className="stage-center" style={{ gap: '12px' }}>
        {/* Rose Sanctuary Heart Aura */}
        <motion.div
          className="relative flex items-center justify-center w-32 h-32"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full portal-ring-cw"
            style={{
              border: '1px dashed rgba(217, 183, 122, 0.45)',
              boxShadow: '0 0 36px rgba(169, 22, 50, 0.35)',
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-3 rounded-full"
            style={{
              border: '1px solid rgba(242, 154, 174, 0.35)',
              background:
                'radial-gradient(circle, rgba(227, 41, 79, 0.2) 0%, transparent 72%)',
            }}
          />
          <GlassHeart
            size={68}
            tone="crimson"
            prefersReducedMotion={prefersReducedMotion}
            onPulseParticle={onPulseParticle}
          />
        </motion.div>

        {/* Big Question Glass Card */}
        <motion.div
          className="w-full"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.75, delay: 0.15 }}
        >
          <GlassCard variant="crimson" spacious className="text-center">
            <p className="eyebrow-text">{copy.eyebrow}</p>
            <p className="prose-emphasis text-[1.18rem] text-[#F29AAE]">
              {copy.preHeading}
            </p>
            <h2 className="heading-proposal-question">{copy.heading}</h2>

            <hr className="hairline-divider" />

            <div className="flex flex-col gap-2">
              {copy.paragraphs.map((para) => (
                <p key={para} className="prose-expressive text-[0.98rem]">
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-1 flex flex-col gap-0.5">
              <p className="prose-expressive prose-expressive--soft text-[0.96rem] italic">
                {copy.closingLead}
              </p>
              <p className="prose-expressive font-semibold text-[#FFF5F2]">
                {copy.closingQuestion}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Equal, Respectful Proposal Buttons */}
      <div className="stage-actions">
        <GlassButton variant="primary" onClick={onYes}>
          <Heart className="w-4 h-4 shrink-0 fill-current" aria-hidden="true" />
          <span>{copy.yesButton}</span>
        </GlassButton>

        <GlassButton variant="secondary" onClick={onThinking}>
          <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.thinkingButton}</span>
        </GlassButton>
      </div>
    </div>
  );
}
