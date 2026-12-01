export const SWITCH_LENS_BLUR = 1.2;

/**
 * Builds a displacement map (PNG data URL) for a rounded "lens" of the given size.
 * Centre is neutral (no shift); towards the rim the backdrop is sampled from further inside,
 * so whatever sits under the glass bends and bulges along the edge, like the Dribbble shot.
 * R = x shift, G = y shift, used with <feDisplacementMap scale={scale}> (sRGB).
 */
export function createLensMap(width: number, height: number, { strength = 0.5, sideStart = 0.55, bulge = 0 } = {}) {
  const w = Math.max(2, Math.round(width));
  const h = Math.max(2, Math.round(height));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(w, h);
  const scale = Math.max(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = ((x + 0.5) / w) * 2 - 1;
      const ny = ((y + 0.5) / h) * 2 - 1;
      // Refraction is driven by distance to the left/right rim: what's under the glass is pulled in
      // from the centre line, so a band (the track) arches up and down along the sides while the
      // top/bottom centre stays almost clear — exactly what the shot shows.
      const t = Math.min(1, Math.max(0, (Math.abs(nx) - sideStart) / (1 - sideStart)));
      const f = t * t * (3 - 2 * t);
      const oy = -ny * strength * f * (h / 2);
      const ox = -nx * bulge * f * (w / 2);
      const i = (y * w + x) * 4;
      img.data[i] = Math.round(Math.min(255, Math.max(0, (0.5 + ox / scale) * 255)));
      img.data[i + 1] = Math.round(Math.min(255, Math.max(0, (0.5 + oy / scale) * 255)));
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL("image/png"), scale };
}

export function supportsBackdropSvgFilter() {
  if (typeof window === "undefined" || typeof CSS === "undefined") return false;
  const ua = navigator.userAgent;
  const chromium = /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua);
  return chromium && CSS.supports("backdrop-filter", "url(#a) blur(1px)");
}

/**
 * Displacement map for a capsule or rounded rectangle: a band along the rim samples the
 * backdrop from further inside, so what's behind bends and bulges at the edge like a glass dome.
 */
export function createPillLensMap(width: number, height: number, { band = 14, strength = 9, radius = Infinity } = {}) {
  const w = Math.max(2, Math.round(width));
  const h = Math.max(2, Math.round(height));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(w, h);
  const r = Math.min(radius, w / 2, h / 2);
  const scale = strength * 2.2;
  const b = Math.min(band, r);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      // Nearest point on the inner rectangle, or centre segment for a capsule.
      const cx = Math.min(Math.max(px, r), w - r);
      const cy = Math.min(Math.max(py, r), h - r);
      const vx = px - cx;
      const vy = py - cy;
      const len = Math.hypot(vx, vy) || 1;
      const inside = r - len; // distance from the rim, inward
      const t = Math.min(1, Math.max(0, 1 - inside / b));
      const f = t * t;
      const ox = -(vx / len) * strength * f;
      const oy = -(vy / len) * strength * f;
      const i = (y * w + x) * 4;
      img.data[i] = Math.round(Math.min(255, Math.max(0, (0.5 + ox / scale) * 255)));
      img.data[i + 1] = Math.round(Math.min(255, Math.max(0, (0.5 + oy / scale) * 255)));
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL("image/png"), scale };
}
