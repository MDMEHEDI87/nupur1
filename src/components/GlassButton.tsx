import { useCallback, useEffect, useRef, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  sheenIntervalMs?: number;
  children: ReactNode;
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function GlassButton({
  variant = 'primary',
  sheenIntervalMs = 5200,
  children,
  className = '',
  onClick,
  ...rest
}: GlassButtonProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const [isSweeping, setIsSweeping] = useState(false);
  const rippleIdRef = useRef(0);

  useEffect(() => {
    if (variant !== 'primary' || sheenIntervalMs <= 0) return;

    let sweepTimeout: number | null = null;
    const triggerSweep = () => {
      setIsSweeping(true);
      sweepTimeout = window.setTimeout(() => {
        setIsSweeping(false);
      }, 1200);
    };

    const initialTimer = window.setTimeout(triggerSweep, 900);
    const interval = window.setInterval(triggerSweep, sheenIntervalMs);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      if (sweepTimeout !== null) window.clearTimeout(sweepTimeout);
    };
  }, [variant, sheenIntervalMs]);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
      const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
      const id = ++rippleIdRef.current;

      setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 580);

      onClick?.(event);
    },
    [onClick]
  );

  const variantClass =
    variant === 'primary' ? 'lg-btn-primary' : 'lg-btn-secondary';

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`lg-btn ${variantClass} ${isSweeping ? 'is-sweeping' : ''} ${className}`.trim()}
      {...rest}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="touch-ripple"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: `${r.size}px`,
            height: `${r.size}px`,
          }}
        />
      ))}
      <span className="lg-btn__label">{children}</span>
    </button>
  );
}
