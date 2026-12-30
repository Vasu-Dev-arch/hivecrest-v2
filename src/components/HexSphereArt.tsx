import { useMemo } from 'react';
import { generateHexSphereCells } from '../utils/hexSphere';

/**
 * Elevated, living metallic hexagonal sphere inspired by the attached reference.
 * Pure SVG + compositor-friendly CSS sheen waves — no cursor follower.
 */
export function HexSphereArt() {
  const cells = useMemo(() => generateHexSphereCells(240, 240, 21.8, 184), []);

  return (
    <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[420px] lg:max-w-[490px]">
      {/* Soft warm sunlit aura breathing quietly behind the upper-left crest */}
      <div
        aria-hidden="true"
        className="animate-crest-glow pointer-events-none absolute inset-4 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 38% 34%, rgba(246,210,59,0.28) 0%, rgba(200,136,22,0.12) 44%, rgba(242,241,238,0) 74%)',
        }}
      />

      {/* Slowly turning architectural orbit rings */}
      <svg
        viewBox="0 0 480 480"
        aria-hidden="true"
        className="hex-orbit-slow pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="240"
          cy="240"
          r="214"
          fill="none"
          stroke="#171411"
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <path
          d="M 80 112 A 206 206 0 0 1 398 118"
          fill="none"
          stroke="#C88816"
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        <circle cx="80" cy="112" r="3" fill="#E9B12A" />
      </svg>

      <svg
        viewBox="0 0 480 480"
        aria-hidden="true"
        className="hex-orbit-reverse pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="240"
          cy="240"
          r="198"
          fill="none"
          stroke="#C88816"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <circle cx="380" cy="380" r="2.5" fill="#171411" fillOpacity="0.45" />
      </svg>

      {/* Main animated metallic honeycomb sphere */}
      <div className="animate-crest-float relative h-full w-full">
        <svg
          viewBox="0 0 480 480"
          role="img"
          aria-label="Animated gold and obsidian hexagonal sphere representing Hivecrest Technologies"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="hex-sheen-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF7CF" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#F6D23B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C88816" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="hex-rim-shadow" cx="62%" cy="68%" r="52%">
              <stop offset="0%" stopColor="#0E0C0A" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#0E0C0A" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#0E0C0A" stopOpacity="0" />
            </radialGradient>

            <filter id="hex-depth" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.4" floodColor="#171411" floodOpacity="0.14" />
            </filter>
          </defs>

          {/* Subtle grounded elliptical shadow beneath sphere */}
          <ellipse cx="244" cy="436" rx="112" ry="11" fill="#171411" fillOpacity="0.09" />

          {/* Ambient shadow cup reinforcing 3D depth */}
          <circle cx="246" cy="248" r="184" fill="url(#hex-rim-shadow)" />

          {/* Faceted honeycomb cells with staggered entrance & continuous harmonic sheen */}
          <g filter="url(#hex-depth)">
            {cells.map((cell) => (
              <g
                key={cell.id}
                className="hex-cell-wrap"
                style={{
                  transformOrigin: `${cell.cx.toFixed(1)}px ${cell.cy.toFixed(1)}px`,
                  animationDelay: `${cell.entranceDelayMs}ms`,
                }}
              >
                <polygon
                  points={cell.points}
                  fill={cell.fill}
                  stroke={cell.stroke}
                  strokeWidth={cell.shade > 0.55 ? 0.9 : 0.6}
                  strokeLinejoin="round"
                  className="hex-facet"
                />
                {/* Continuous subtle specular sunlight wave */}
                <polygon
                  points={cell.points}
                  fill="url(#hex-sheen-grad)"
                  className={`hex-sheen hex-sheen-${cell.pulseGroup}`}
                  style={{ pointerEvents: 'none' }}
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
