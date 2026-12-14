import { useCallback, useEffect, useRef } from 'react';
import type { SceneId } from '../data/proposalContent';

interface StarDust {
  x: number;
  y: number;
  r: number;
  phase: number;
  alpha: number;
  color: string;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  decay: number;
  color: string;
}

export function useParticles(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  scene: SceneId,
  prefersReducedMotion: boolean
) {
  const burstsRef = useRef<BurstSpark[]>([]);
  const celebrationRef = useRef<BurstSpark[]>([]);

  const emitBurst = useCallback(
    (clientX: number, clientY: number, amount = 8) => {
      if (prefersReducedMotion) return;
      const bursts = burstsRef.current;
      if (bursts.length > 40) {
        bursts.splice(0, bursts.length - 40);
      }
      for (let i = 0; i < amount; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 3.0;
        const speed = 0.65 + Math.random() * 1.45;
        bursts.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.2,
          radius: 1.4 + Math.random() * 2.1,
          life: 1,
          decay: 0.017 + Math.random() * 0.012,
          color:
            i % 3 === 0
              ? 'rgba(217, 183, 122, 0.94)'
              : i % 3 === 1
                ? 'rgba(242, 154, 174, 0.92)'
                : 'rgba(227, 41, 79, 0.92)',
        });
      }
    },
    [prefersReducedMotion]
  );

  const emitCelebrationExplosion = useCallback(
    (centerX: number, centerY: number) => {
      if (prefersReducedMotion) return;
      const sparks = celebrationRef.current;
      const palette = [
        'rgba(227, 41, 79, 0.96)',
        'rgba(242, 154, 174, 0.95)',
        'rgba(217, 183, 122, 0.95)',
        'rgba(169, 22, 50, 0.95)',
        'rgba(255, 245, 242, 0.92)',
      ];
      for (let i = 0; i < 30; i += 1) {
        const angle = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.2;
        const speed = 1.2 + Math.random() * 2.4;
        sparks.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          radius: 1.7 + Math.random() * 2.2,
          life: 1,
          decay: 0.01 + Math.random() * 0.008,
          color: palette[i % palette.length],
        });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId: number | null = null;
    let lastExplosion = 0;

    // Subtle moonlight & golden pollen dust
    const dustCount = scene === 'thinking' ? 24 : scene === 'rose' ? 42 : 34;
    const dust: StarDust[] = Array.from({ length: dustCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.65 + Math.random() * 1.25,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.2 + Math.random() * 0.48,
      color:
        i % 3 === 0
          ? '#D9B77A'
          : i % 4 === 0
            ? '#F29AAE'
            : '#FFF5F2',
    }));

    // Warm golden fireflies with soft light trails
    const fireflyCount =
      scene === 'thinking'
        ? 8
        : scene === 'yes'
          ? 16
          : scene === 'intro'
            ? 10
            : 13;

    const fireflies: Firefly[] = Array.from({ length: fireflyCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: -(0.14 + Math.random() * 0.24),
      phase: Math.random() * Math.PI * 2,
      radius: 1.5 + Math.random() * 1.5,
      color: i % 3 === 0 ? '#FFF5F2' : '#D9B77A',
      trail: [],
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing pollen & night sky sparkles
      for (const d of dust) {
        const twinkle = prefersReducedMotion
          ? 0.85
          : 0.4 + 0.6 * Math.sin(now * 0.0014 + d.phase);
        ctx.globalAlpha = d.alpha * twinkle;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm golden fireflies with soft glowing trails
      for (const f of fireflies) {
        if (!prefersReducedMotion) {
          f.trail.push({ x: f.x, y: f.y });
          if (f.trail.length > 6) f.trail.shift();

          f.x += f.vx + Math.sin(now * 0.0011 + f.phase) * 0.24;
          f.y += f.vy;

          if (f.y < -20) {
            f.y = height + 16;
            f.x = Math.random() * width;
            f.trail = [];
          }
          if (f.x < -20) f.x = width + 16;
          if (f.x > width + 20) f.x = -16;
        }

        for (let t = 0; t < f.trail.length; t += 1) {
          const pt = f.trail[t];
          ctx.globalAlpha = ((t + 1) / (f.trail.length + 1)) * 0.26;
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, f.radius * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }

        const glow = prefersReducedMotion
          ? 0.72
          : 0.5 + 0.5 * Math.sin(now * 0.0024 + f.phase);
        ctx.globalAlpha = 0.24 * glow;
        ctx.fillStyle = '#D9B77A';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.9 * glow;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Scene 05A crimson & rose-pink celebration bursts
      if (scene === 'yes' && !prefersReducedMotion && now - lastExplosion > 2000) {
        lastExplosion = now;
        emitCelebrationExplosion(
          width * (0.18 + Math.random() * 0.64),
          height * (0.16 + Math.random() * 0.36)
        );
      }

      const bursts = burstsRef.current;
      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const sp = bursts[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.radius * sp.life, 0, Math.PI * 2);
        ctx.fill();
      }

      const exp = celebrationRef.current;
      for (let i = exp.length - 1; i >= 0; i -= 1) {
        const e = exp[i];
        e.x += e.vx;
        e.y += e.vy;
        e.vy += 0.018;
        e.vx *= 0.986;
        e.life -= e.decay;
        if (e.life <= 0) {
          exp.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = e.life * 0.9;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * e.life, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!prefersReducedMotion && rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [canvasRef, scene, prefersReducedMotion, emitCelebrationExplosion]);

  return { emitBurst, emitCelebrationExplosion };
}
