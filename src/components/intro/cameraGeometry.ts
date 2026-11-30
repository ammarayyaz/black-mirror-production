/**
 * 3/4 (oblique) cinema-camera model for the intro.
 *
 * Parts are defined in 3D (x = length toward the lens, y = up, z = depth away
 * from the viewer) and projected so depth recedes up and to the right. That
 * shows the front, top and right-hand (lens) faces, giving a 3/4 view.
 */

type Pt = [number, number];

const DX = 0.55; // horizontal shift per unit of depth
const DY = 0.3; // vertical shift per unit of depth

export const project = (x: number, y: number, z: number): Pt => [x + DX * z, -y - DY * z];

export type Shade = 'front' | 'top' | 'side' | 'cyl' | 'cap' | 'glass' | 'dark';

export interface Face {
  d: string;
  shade: Shade;
  /** Outline is drawn (line-art stage) before the fill fades in. */
  edge?: boolean;
}

const poly = (pts: Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;

/** Visible faces of an axis-aligned box: front (z0), top (y1), right (x1). */
const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Face[] => [
  { shade: 'front', edge: true, d: poly([project(x0, y0, z0), project(x1, y0, z0), project(x1, y1, z0), project(x0, y1, z0)]) },
  { shade: 'top', edge: true, d: poly([project(x0, y1, z0), project(x1, y1, z0), project(x1, y1, z1), project(x0, y1, z1)]) },
  { shade: 'side', edge: true, d: poly([project(x1, y0, z0), project(x1, y0, z1), project(x1, y1, z1), project(x1, y1, z0)]) },
];

const ring = (x: number, cy: number, cz: number, r: number, n = 48): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    return project(x, cy + r * Math.cos(t), cz + r * Math.sin(t));
  });

/** Andrew's monotone chain convex hull. */
const hull = (pts: Pt[]): Pt[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Pt[] = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper: Pt[] = [];
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
};

/** Cylinder along x: shaded body plus its front (lens-facing) cap. */
const cyl = (x0: number, x1: number, cy: number, cz: number, r: number, capShade: Shade = 'cap'): Face[] => {
  const back = ring(x0, cy, cz, r);
  const front = ring(x1, cy, cz, r);
  return [
    { shade: 'cyl', edge: true, d: poly(hull([...back, ...front])) },
    { shade: capShade, edge: true, d: poly(front) },
  ];
};

// Optical axis and lens front, shared with the dive.
const AXIS_Y = 108;
const AXIS_Z = 78;
const LENS_FRONT_X = 520;

export const LENS_FRONT = project(LENS_FRONT_X, AXIS_Y, AXIS_Z);

/** Parts in back-to-front paint order. */
export const CAMERA_PARTS: Face[][] = [
  // 15mm rods + baseplate
  cyl(-40, 560, -22, 120, 7),
  box(-14, 300, -14, 0, 14, 142),
  cyl(-40, 560, -22, 36, 7),
  // Battery + viewfinder (rear)
  box(-56, 0, 26, 176, 22, 134),
  box(-118, -20, 168, 214, 46, 100),
  cyl(-150, -118, 191, 73, 20, 'dark'),
  // Body
  box(0, 268, 0, 210, 0, 156),
  // Top handle
  box(48, 64, 210, 236, 62, 96),
  box(204, 220, 210, 236, 62, 96),
  box(36, 232, 236, 252, 62, 96),
  // On-board monitor
  box(150, 262, 252, 262, 40, 120),
  box(160, 252, 262, 330, 74, 82),
  // Lens: mount, barrel, focus & iris rings, front element
  cyl(268, 292, AXIS_Y, AXIS_Z, 64),
  cyl(292, 486, AXIS_Y, AXIS_Z, 50),
  cyl(318, 364, AXIS_Y, AXIS_Z, 57),
  cyl(394, 440, AXIS_Y, AXIS_Z, 57),
  cyl(486, LENS_FRONT_X, AXIS_Y, AXIS_Z, 62, 'glass'),
  // Follow-focus unit under the focus ring
  box(322, 362, 30, 54, -6, 20),
];

/** Small details drawn on the body's front face (no depth distortion there). */
export const BODY_DETAILS: string[] = [
  poly([project(22, 104, 0), project(132, 104, 0), project(132, 184, 0), project(22, 184, 0)]),
  'M160 -180 h86 M160 -166 h86 M160 -152 h86 M160 -138 h86',
  poly([project(158, 32, 0), project(246, 32, 0), project(246, 84, 0), project(158, 84, 0)]),
];

export const BODY_BUTTONS: Pt[] = [
  [40, -54],
  [68, -54],
  [96, -54],
];

/** Concentric rings on the lens front cap (the glass). */
export const LENS_GLASS_RINGS: string[] = [44, 30, 16].map((r) => poly(ring(LENS_FRONT_X, AXIS_Y, AXIS_Z, r)));

/** Bounding box of the whole drawing, for the SVG viewBox. */
export const CAMERA_BOUNDS = (() => {
  const nums = CAMERA_PARTS.flat()
    .map((f) => f.d)
    .join(' ')
    .match(/-?\d+(\.\d+)?/g)!
    .map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0);
  const ys = nums.filter((_, i) => i % 2 === 1);
  const pad = 30;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  return { minX, minY, w: Math.max(...xs) + pad - minX, h: Math.max(...ys) + pad - minY };
})();

/**
 * Iris (aperture) path for the lens front view: the blades fill the area
 * between the outer ring and an 8-sided opening of radius `open`.
 */
export const irisPath = (open: number, outer = 360, blades = 8) => {
  const r = Math.max(0.5, Math.min(open, outer * 0.985));
  const twist = (1 - r / outer) * 0.7; // blades rotate as they close
  const verts: Pt[] = Array.from({ length: blades }, (_, k) => {
    const a = (k / blades) * Math.PI * 2 + twist;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  const outerCircle = `M${outer} 0 A${outer} ${outer} 0 1 0 ${-outer} 0 A${outer} ${outer} 0 1 0 ${outer} 0 Z`;
  return `${outerCircle} ${poly(verts)}`;
};

/** Seams between iris blades, swept from each opening corner to the outer ring. */
export const irisSeams = (open: number, outer = 360, blades = 8) => {
  const r = Math.max(0.5, Math.min(open, outer * 0.985));
  const twist = (1 - r / outer) * 0.7;
  return Array.from({ length: blades }, (_, k) => {
    const a = (k / blades) * Math.PI * 2 + twist;
    const b = a + 0.95;
    return `M${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)} L${(outer * Math.cos(b)).toFixed(1)} ${(outer * Math.sin(b)).toFixed(1)}`;
  }).join(' ');
};
