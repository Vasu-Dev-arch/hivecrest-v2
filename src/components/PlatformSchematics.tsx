import type { InHousePlatform } from '../data/hivecrest';

interface PlatformSchematicProps {
  id: InHousePlatform['id'];
  className?: string;
}

/**
 * Architectural wave-line diagrams derived from the Hivecrest metallic ribbon
 * geometry — unique visual language for each of the 3 in-house platforms.
 */
export function PlatformSchematic({ id, className = '' }: PlatformSchematicProps) {
  if (id === 'fleet-management-system') {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        <defs>
          <linearGradient id="fleet-grad" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6D23B" />
            <stop offset="55%" stopColor="#C88816" />
            <stop offset="100%" stopColor="#3A3128" />
          </linearGradient>
        </defs>
        {/* Route contour grid */}
        <path d="M24 140C92 140 104 60 180 60C256 60 268 122 336 122" stroke="url(#fleet-grad)" strokeWidth="2.2" />
        <path d="M24 140C92 140 104 60 180 60C256 60 268 122 336 122" stroke="#F6D23B" strokeOpacity="0.8" strokeWidth="1.6" className="schematic-route-flow" />
        <path d="M24 116C84 116 112 36 184 36C256 36 276 92 336 92" stroke="#C88816" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M24 156C96 156 128 96 196 96C260 96 286 144 336 144" stroke="#3A3128" strokeOpacity="0.4" strokeWidth="1.2" />
        {/* Horizon strata */}
        <line x1="24" y1="164" x2="336" y2="164" stroke="#3A3128" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="24" y1="22" x2="336" y2="22" stroke="#3A3128" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 5" />
        {/* Waypoints */}
        <circle cx="52" cy="136" r="5" fill="#F2F1EE" stroke="#C88816" strokeWidth="2" className="schematic-node-breathe" />
        <circle cx="180" cy="60" r="14" stroke="#C88816" strokeOpacity="0.5" strokeWidth="1.2" className="schematic-beacon" />
        <circle cx="180" cy="60" r="6" fill="#E9B12A" stroke="#171411" strokeWidth="1.5" />
        <circle cx="298" cy="116" r="5" fill="#171411" stroke="#E9B12A" strokeWidth="2" className="schematic-node-breathe" />
      </svg>
    );
  }

  if (id === 'service-desk') {
    return (
      <svg
        viewBox="0 0 360 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-full w-full ${className}`}
      >
        <defs>
          <linearGradient id="desk-grad" x1="20" y1="90" x2="340" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3A3128" stopOpacity="0.3" />
            <stop offset="42%" stopColor="#E9B12A" />
            <stop offset="70%" stopColor="#C88816" />
            <stop offset="100%" stopColor="#3A3128" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {/* Acoustic tone waves */}
        <path
          d="M20 90 C55 90, 62 46, 92 46 C122 46, 130 132, 160 132 C190 132, 198 28, 228 28 C258 28, 266 142, 296 142 C316 142, 326 90, 340 90"
          stroke="url(#desk-grad)"
          strokeWidth="2.2"
        />
        <path
          d="M20 90 C55 90, 62 46, 92 46 C122 46, 130 132, 160 132 C190 132, 198 28, 228 28 C258 28, 266 142, 296 142 C316 142, 326 90, 340 90"
          stroke="#F6D23B"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          className="schematic-route-flow"
        />
        <path
          d="M20 90 C58 90, 74 68, 108 68 C142 68, 152 118, 186 118 C220 118, 232 58, 266 58 C300 58, 314 90, 340 90"
          stroke="#C88816"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <line x1="20" y1="90" x2="340" y2="90" stroke="#3A3128" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 5" />
        {/* Cadence markers */}
        {[92, 160, 228, 296].map((x, idx) => (
          <line
            key={x}
            x1={x}
            y1={idx % 2 === 0 ? 152 : 146}
            x2={x}
            y2={162}
            stroke={idx === 2 ? '#C88816' : '#3A3128'}
            strokeOpacity={idx === 2 ? 0.9 : 0.3}
            strokeWidth="1.5"
            className={idx === 2 ? 'schematic-node-breathe' : undefined}
          />
        ))}
        <circle cx="228" cy="28" r="12" stroke="#E9B12A" strokeOpacity="0.45" strokeWidth="1" className="schematic-beacon" />
        <circle cx="228" cy="28" r="5" fill="#E9B12A" stroke="#171411" strokeWidth="1.5" />
        <circle cx="160" cy="132" r="4" fill="#F2F1EE" stroke="#C88816" strokeWidth="1.8" className="schematic-node-breathe" />
      </svg>
    );
  }

  // HIMS: connected orbital strata representing unified hospital departments
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="hims-grad" x1="80" y1="20" x2="280" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6D23B" />
          <stop offset="52%" stopColor="#C88816" />
          <stop offset="100%" stopColor="#3A3128" />
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="90" rx="112" ry="62" stroke="#3A3128" strokeOpacity="0.22" strokeWidth="1.1" />
      <g className="schematic-orbit-spin">
        <ellipse cx="180" cy="90" rx="112" ry="62" stroke="#C88816" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="18 28" />
        <circle cx="292" cy="90" r="3" fill="#E9B12A" />
      </g>
      <ellipse cx="180" cy="90" rx="76" ry="42" stroke="url(#hims-grad)" strokeWidth="1.8" />
      <ellipse cx="180" cy="90" rx="38" ry="22" stroke="#C88816" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="180" y1="18" x2="180" y2="162" stroke="#3A3128" strokeOpacity="0.14" strokeWidth="1" />
      <line x1="56" y1="90" x2="304" y2="90" stroke="#3A3128" strokeOpacity="0.14" strokeWidth="1" />
      {/* Connected department nodes */}
      <circle cx="180" cy="90" r="15" stroke="#E9B12A" strokeOpacity="0.45" strokeWidth="1.1" className="schematic-beacon" />
      <circle cx="180" cy="90" r="8" fill="#E9B12A" stroke="#171411" strokeWidth="1.5" />
      <circle cx="104" cy="90" r="4.5" fill="#F2F1EE" stroke="#C88816" strokeWidth="1.8" className="schematic-node-breathe" />
      <circle cx="256" cy="90" r="4.5" fill="#F2F1EE" stroke="#C88816" strokeWidth="1.8" className="schematic-node-breathe" />
      <circle cx="180" cy="48" r="4.5" fill="#171411" stroke="#E9B12A" strokeWidth="1.8" />
      <circle cx="180" cy="132" r="4.5" fill="#171411" stroke="#C88816" strokeWidth="1.8" />
      <circle cx="268" cy="54" r="3.5" fill="#C88816" />
      <circle cx="92" cy="126" r="3.5" fill="#595147" />
    </svg>
  );
}
