import type { RefObject } from 'react';

interface FirefliesProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

export function Fireflies({ canvasRef }: FirefliesProps) {
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[4]"
    />
  );
}
