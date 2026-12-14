import { useEffect, useState } from 'react';
import type { SceneId } from '../data/proposalContent';
import gardenArchImg from '../assets/images/midnight_rose_garden_arch_1797259813982.jpg';
import sanctuaryImg from '../assets/images/rose_heart_sanctuary_1797259815726.jpg';

interface RoseGardenProps {
  scene: SceneId;
  prefersReducedMotion: boolean;
}

const BUTTERFLIES = [
  { id: 1, top: '14%', left: '9%', size: 28, glideDur: '13s', glideDelay: '-1s', flap: '0.46s', color: '#E3294F' },
  { id: 2, top: '23%', right: '8%', size: 24, glideDur: '15s', glideDelay: '-4s', flap: '0.42s', color: '#D9B77A' },
  { id: 3, top: '72%', right: '11%', size: 26, glideDur: '14s', glideDelay: '-7s', flap: '0.48s', color: '#F29AAE' },
];

export function RoseGarden({ scene, prefersReducedMotion }: RoseGardenProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [archBroken, setArchBroken] = useState(false);
  const [sanctuaryBroken, setSanctuaryBroken] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [prefersReducedMotion]);

  const showArchBackdrop = scene === 'connection' || scene === 'thinking';
  const showSanctuaryBackdrop = scene === 'proposal' || scene === 'yes';

  const bgTransform = prefersReducedMotion
    ? undefined
    : {
        transform: `translate3d(${-parallax.x * 10}px, ${-parallax.y * 8}px, 0) scale(1.04)`,
      };

  const fgTransform = prefersReducedMotion
    ? undefined
    : {
        transform: `translate3d(${parallax.x * 14}px, ${parallax.y * 10}px, 0)`,
      };

  return (
    <div className="rose-garden-world" aria-hidden="true">
      {/* LAYER 1: Deep night sky & distant garden tree silhouettes */}
      <div className="garden-layer-sky" style={bgTransform}>
        <svg
          className="garden-svg-layer opacity-40"
          viewBox="0 0 430 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Soft moonlight orb */}
          <circle cx="332" cy="112" r="42" fill="#FFF5F2" fillOpacity="0.09" />
          <circle cx="332" cy="112" r="90" fill="#D9B77A" fillOpacity="0.06" />
          {/* Distant tree silhouettes */}
          <path
            d="M0 900V520C32 490 66 510 92 480C120 448 152 475 186 508C228 548 272 505 316 468C358 432 396 462 430 492V900H0Z"
            fill="#0D060A"
            fillOpacity="0.88"
          />
        </svg>
      </div>

      {/* LAYER 2: Atmospheric burgundy fog & volumetric moonlight beams */}
      <div className="garden-layer-fog">
        <div
          className="fog-bank fog-bank--burgundy"
          style={{ opacity: scene === 'intro' ? 0.48 : 0.85 }}
        />
        <div
          className="fog-bank fog-bank--crimson"
          style={{ opacity: scene === 'rose' || scene === 'yes' ? 0.82 : 0.48 }}
        />
        <div
          className="moonlight-beam"
          style={{ opacity: scene === 'thinking' ? 0.65 : scene === 'proposal' ? 0.82 : 0.48 }}
        />
      </div>

      {/* LAYER 3: Enchanted rose garden arch & sanctuary environments */}
      {!archBroken && (
        <img
          src={gardenArchImg}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setArchBroken(true)}
          className="garden-backdrop-photo"
          style={{
            opacity: showArchBackdrop ? (scene === 'thinking' ? 0.34 : 0.56) : scene === 'rose' ? 0.24 : 0,
            transform: showArchBackdrop ? 'scale(1.04)' : 'scale(1.09)',
            filter: scene === 'thinking' ? 'saturate(0.75) brightness(0.75)' : 'brightness(0.88)',
          }}
        />
      )}

      {!sanctuaryBroken && (
        <img
          src={sanctuaryImg}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setSanctuaryBroken(true)}
          className="garden-backdrop-photo"
          style={{
            opacity: showSanctuaryBackdrop ? (scene === 'yes' ? 0.64 : 0.58) : 0,
            transform: showSanctuaryBackdrop ? 'scale(1.02)' : 'scale(1.08)',
            filter: scene === 'yes' ? 'saturate(1.12) brightness(0.95)' : 'brightness(0.86)',
          }}
        />
      )}

      {/* Controlled contrast scrim keeping the backdrop moody & text 4.5:1 legible */}
      <div
        className="garden-scrim"
        style={{
          opacity: scene === 'intro' ? 0.96 : 0.9,
        }}
      />

      {/* LAYER 4: Garden rose arch filigree & lower bush silhouettes */}
      <svg
        className="garden-svg-layer transition-opacity duration-700"
        style={{
          opacity: scene === 'intro' ? 0.32 : 0.72,
        }}
        viewBox="0 0 430 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M28 900V240C28 108 118 36 215 36C312 36 402 108 402 240V900"
          stroke="#4B0A16"
          strokeOpacity="0.6"
          strokeWidth="2.2"
        />
        <path
          d="M44 900V252C44 128 124 58 215 58C306 58 386 128 386 252V900"
          stroke="#D9B77A"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="5 8"
        />
        {/* Distant lower garden rose bushes silhouette */}
        <path
          d="M-10 900C10 812 58 790 105 820C140 844 176 870 215 866C258 862 290 830 336 806C382 782 420 818 440 860V900H-10Z"
          fill="#1A050A"
          fillOpacity="0.88"
        />
      </svg>

      {/* LAYER 6: Foreground climbing vines, leaves & butterflies */}
      <div
        className="fixed inset-0 pointer-events-none transition-transform duration-500 ease-out"
        style={fgTransform}
      >
        <svg
          className="garden-svg-layer"
          style={{ opacity: scene === 'intro' ? 0.42 : 0.78 }}
          viewBox="0 0 430 900"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Top-left climbing vine */}
          <path
            d="M-8 90C45 78 86 42 126 -6"
            stroke="#26070E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="42" cy="70" rx="14" ry="7" transform="rotate(-24 42 70)" fill="#26070E" stroke="#D9B77A" strokeOpacity="0.24" />
          <ellipse cx="88" cy="36" rx="12" ry="6" transform="rotate(-38 88 36)" fill="#4B0A16" fillOpacity="0.72" />
          <circle cx="62" cy="54" r="6.5" fill="#A91632" fillOpacity="0.7" />

          {/* Top-right climbing vine */}
          <path
            d="M438 110C382 94 342 56 306 -6"
            stroke="#26070E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="386" cy="84" rx="14" ry="7" transform="rotate(26 386 84)" fill="#26070E" stroke="#D9B77A" strokeOpacity="0.22" />
          <ellipse cx="342" cy="46" rx="12" ry="6" transform="rotate(36 342 46)" fill="#4B0A16" fillOpacity="0.7" />
          <circle cx="364" cy="64" r="6" fill="#E3294F" fillOpacity="0.62" />
        </svg>

        {!prefersReducedMotion &&
          scene !== 'intro' &&
          BUTTERFLIES.map((b) => (
            <div
              key={b.id}
              className="garden-butterfly"
              style={
                {
                  top: b.top,
                  left: b.left,
                  right: b.right,
                  width: `${b.size}px`,
                  height: `${b.size}px`,
                  opacity: scene === 'thinking' ? 0.38 : 0.72,
                  '--glide-dur': b.glideDur,
                  '--glide-delay': b.glideDelay,
                  '--flap-speed': b.flap,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 64 64" fill="none">
                <g className="butterfly-wing-l">
                  <path
                    d="M31 32C24 14 7 12 9 25C10.5 34 21 35 31 33Z"
                    fill={b.color}
                    fillOpacity="0.58"
                    stroke="#D9B77A"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                  <path
                    d="M31 34C22 36 13 44 17 51C21 57 29 47 31 35Z"
                    fill="#4B0A16"
                    fillOpacity="0.72"
                    stroke="#F29AAE"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                </g>
                <g className="butterfly-wing-r">
                  <path
                    d="M33 32C40 14 57 12 55 25C53.5 34 43 35 33 33Z"
                    fill={b.color}
                    fillOpacity="0.58"
                    stroke="#D9B77A"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                  <path
                    d="M33 34C42 36 51 44 47 51C43 57 35 47 33 35Z"
                    fill="#4B0A16"
                    fillOpacity="0.72"
                    stroke="#F29AAE"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                </g>
                <line
                  x1="32"
                  y1="22"
                  x2="32"
                  y2="44"
                  stroke="#FFF5F2"
                  strokeOpacity="0.75"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}
      </div>
    </div>
  );
}
