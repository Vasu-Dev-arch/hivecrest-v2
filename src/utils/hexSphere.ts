export interface HexCell {
  id: string;
  q: number;
  r: number;
  cx: number;
  cy: number;
  radius: number;
  /** Light intensity from 0 (deep obsidian shadow) to 1 (sunlit gold crest) */
  shade: number;
  /** Normalized radial distance from center (0..1) */
  distNorm: number;
  /** Diagonal position along the light sweep axis (0..1) */
  sweepOrder: number;
  /** CSS entrance delay in milliseconds */
  entranceDelayMs: number;
  /** Sheen pulse group index (0..3) */
  pulseGroup: number;
  /** Base hex fill color derived from logo palette */
  fill: string;
  /** Subtle top-bevel highlight stroke */
  stroke: string;
  /** Points string for flat/pointy SVG polygon */
  points: string;
}

const SQRT3 = Math.sqrt(3);

// Warm gold -> burnished amber -> espresso bronze -> deep obsidian stops
const COLOR_STOPS: ReadonlyArray<{ t: number; rgb: [number, number, number] }> = [
  { t: 0.0, rgb: [16, 13, 10] }, // obsidian base #100D0A
  { t: 0.22, rgb: [42, 30, 15] }, // deep espresso #2A1E0F
  { t: 0.45, rgb: [108, 68, 16] }, // dark bronze #6C4410
  { t: 0.68, rgb: [188, 128, 26] }, // burnished amber #BC801A
  { t: 0.86, rgb: [233, 180, 52] }, // sunlit gold #E9B434
  { t: 1.0, rgb: [248, 224, 124] }, // specular crest #F8E07C
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function sampleMetallicGold(tRaw: number): string {
  const t = Math.max(0, Math.min(1, tRaw));
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    const start = COLOR_STOPS[i];
    const end = COLOR_STOPS[i + 1];
    if (t >= start.t && t <= end.t) {
      const localT = (t - start.t) / (end.t - start.t);
      const r = Math.round(lerp(start.rgb[0], end.rgb[0], localT));
      const g = Math.round(lerp(start.rgb[1], end.rgb[1], localT));
      const b = Math.round(lerp(start.rgb[2], end.rgb[2], localT));
      return `rgb(${r}, ${g}, ${b})`;
    }
  }
  return 'rgb(233, 180, 52)';
}

function pointyHexPoints(cx: number, cy: number, radius: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

/**
 * Generates the sculpted spherical honeycomb lattice echoing the attached
 * reference mark while adding true 3D-normal shading and gentle rim perspective.
 */
export function generateHexSphereCells(
  centerX = 240,
  centerY = 240,
  hexStep = 21.5,
  sphereRadius = 186
): HexCell[] {
  const cells: HexCell[] = [];
  const gridRange = 6;

  // Virtual light vector pointing from upper-left front onto the sphere
  const lx = -0.52;
  const ly = -0.56;
  const lz = 0.645;

  // Slight organic rim trimming so the perimeter feels sculpted, not rigid
  const trimmedCorners = new Set(['-5,4', '5,-4', '-5,5', '5,-5', '0,-5', '-1,-5', '1,5']);

  for (let q = -gridRange; q <= gridRange; q++) {
    for (let r = -gridRange; r <= gridRange; r++) {
      if (trimmedCorners.has(`${q},${r}`)) continue;

      const ox = hexStep * SQRT3 * (q + r / 2);
      const oy = hexStep * 1.5 * r;
      const dist = Math.hypot(ox, oy);

      if (dist > sphereRadius - 10) continue;

      const distNorm = Math.min(1, dist / sphereRadius);
      // Slight 3D sphere tilt + foreshortening near the outer rim
      const nz = Math.sqrt(Math.max(0.08, 1 - distNorm * distNorm * 0.88));
      const nx = ox / sphereRadius;
      const ny = oy / sphereRadius;

      // Lambertian + gentle wrap diffuse + specular glint centered at upper-left crest
      const dot = nx * lx + ny * ly + nz * lz;
      const wrapped = Math.max(0, Math.min(1, (dot + 0.34) / 1.24));
      const specDist = Math.hypot(nx - -0.34, ny - -0.26);
      const crestBoost = Math.max(0, 1 - specDist / 0.68) ** 2.1 * 0.36;
      const shade = Math.max(0.02, Math.min(1, Math.pow(wrapped, 1.32) * 0.86 + crestBoost));

      // Gentle radial scale taper for subtle spherical volume
      const radius = hexStep * (0.87 - distNorm * 0.16);
      const cx = centerX + ox;
      const cy = centerY + oy;

      // Diagonal sweep coordinate (0 upper-left -> 1 lower-right)
      const sweepOrder = Math.max(0, Math.min(1, ((ox + oy) / (sphereRadius * 2.45) + 1) * 0.5));
      const entranceDelayMs = Math.round(sweepOrder * 520 + distNorm * 140);
      const pulseGroup = Math.min(3, Math.floor(sweepOrder * 4));

      cells.push({
        id: `${q},${r}`,
        q,
        r,
        cx,
        cy,
        radius,
        shade,
        distNorm,
        sweepOrder,
        entranceDelayMs,
        pulseGroup,
        fill: sampleMetallicGold(shade),
        stroke:
          shade > 0.62
            ? `rgba(255, 245, 200, ${(0.28 + (shade - 0.62) * 0.7).toFixed(2)})`
            : shade > 0.28
              ? 'rgba(233, 180, 52, 0.16)'
              : 'rgba(255, 255, 255, 0.05)',
        points: pointyHexPoints(cx, cy, radius),
      });
    }
  }

  return cells;
}
