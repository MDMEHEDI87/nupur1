import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  variant?: 'frosted' | 'crimson' | 'moonlit';
  spacious?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  variant = 'frosted',
  spacious = false,
  className = '',
}: GlassCardProps) {
  const variantClass =
    variant === 'crimson'
      ? 'lg-crimson'
      : variant === 'moonlit'
        ? 'lg-moonlit'
        : 'lg-frosted';

  return (
    <div
      className={`lg-surface ${variantClass} lg-card ${
        spacious ? 'lg-card--spacious' : ''
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
