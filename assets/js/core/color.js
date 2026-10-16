// Core color math — pure functions, no DOM access, unit-testable in browser or Node.
// Implements the normative algorithms in PRD §7.2. Every function validates its
// input and returns null (or a safe fallback) rather than throwing.

// ---------------------------------------------------------------------------
// HEX parsing / serialization
// ---------------------------------------------------------------------------

// Accepts #RGB, #RRGGBB, #RRGGBBAA, with or without '#', case-insensitive.
// Returns {r,g,b} (0-255) or null. Alpha is read but discarded for RGB output.
export function parseHex(str) {
  if (typeof str !== "string") return null;
  let s = str.trim();
  if (s.startsWith("#")) s = s.slice(1);
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$|^[0-9a-fA-F]{8}$/.test(s)) return null;
  if (s.length === 3) {
    s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  }
  const r = parseInt(s.slice(0, 2), 16);
  const g = parseInt(s.slice(2, 4), 16);
  const b = parseInt(s.slice(4, 6), 16);
  return { r, g, b };
}

export function isValidHex(str) {
  return parseHex(str) !== null;
}

// Returns "#RRGGBB" (uppercase). Clamps each channel to [0,255].
export function toHex({ r, g, b }) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  const h = (n) => clamp(n).toString(16).padStart(2, "0").toUpperCase();
  return `#${h(r)}${h(g)}${h(b)}`;
}

// ---------------------------------------------------------------------------
// RGB <-> HSL
// ---------------------------------------------------------------------------

export function rgbToHsl({ r, g, b }) {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn: h = (gn - bn) / d + (gn < bn ? 6 : 0); break;
      case gn: h = (bn - rn) / d + 2; break;
      default: h = (rn - gn) / d + 4;
    }
    h *= 60;
  }
  return { h: h % 360, s: s * 100, l: l * 100 };
}

export function hslToRgb({ h, s, l }) {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return {
    r: Math.round(hue(hn + 1 / 3) * 255),
    g: Math.round(hue(hn) * 255),
    b: Math.round(hue(hn - 1 / 3) * 255),
  };
}

// ---------------------------------------------------------------------------
// String parsing (rgb()/hsl() and bare triplets)
// ---------------------------------------------------------------------------

// Accepts "rgb(38, 70, 83)", "38 70 83", "38,70,83", "rgba(38,70,83,1)".
export function parseRgbString(str) {
  if (typeof str !== "string") return null;
  const s = str.trim();
  const m = s.match(/^rgba?\(\s*([^)]+)\)$/i);
  const inner = m ? m[1] : s;
  const parts = inner.split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const r = parseFloat(parts[0]);
  const g = parseFloat(parts[1]);
  const b = parseFloat(parts[2]);
  if ([r, g, b].some((n) => Number.isNaN(n))) return null;
  // Integer check for the strict 0-255 form; tolerate floats by rounding.
  if (!Number.isInteger(r) || !Number.isInteger(g) || !Number.isInteger(b)) return null;
  if (r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) return null;
  return { r, g, b };
}

// Accepts "hsl(193, 37%, 24%)" and "hsla(...)".
export function parseHslString(str) {
  if (typeof str !== "string") return null;
  const s = str.trim();
  const m = s.match(/^hsla?\(\s*([^)]+)\)$/i);
  const inner = m ? m[1] : s;
  const parts = inner.split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const h = parseFloat(parts[0]);
  const sl = parseFloat(parts[1]);
  const l = parseFloat(parts[2]);
  if ([h, sl, l].some((n) => Number.isNaN(n))) return null;
  if (h < 0 || h > 360 || sl < 0 || sl > 100 || l < 0 || l > 100) return null;
  return { h, s: sl, l };
}

// ---------------------------------------------------------------------------
// WCAG relative luminance and contrast
// ---------------------------------------------------------------------------

export function relativeLuminance({ r, g, b }) {
  const f = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

// Returns (L1 + 0.05) / (L2 + 0.05) with L1 >= L2, or null if either color is invalid.
export function contrastRatio(c1, c2) {
  if (!c1 || !c2) return null;
  const L1 = relativeLuminance(c1);
  const L2 = relativeLuminance(c2);
  if (!Number.isFinite(L1) || !Number.isFinite(L2)) return null;
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

// Picks "#000000" or "#FFFFFF" — whichever has higher contrast against c.
export function readableTextColor(c) {
  const black = contrastRatio(c, { r: 0, g: 0, b: 0 });
  const white = contrastRatio(c, { r: 255, g: 255, b: 255 });
  return (black ?? 0) >= (white ?? 0) ? "#000000" : "#FFFFFF";
}

// WCAG threshold check. Returns { level, pass } for a single threshold.
export function passesLevel(ratio, threshold) {
  if (ratio == null) return false;
  return ratio >= threshold;
}

// ---------------------------------------------------------------------------
// Mixing
// ---------------------------------------------------------------------------

export function mix(c1, c2, weight = 0.5) {
  const w = Math.max(0, Math.min(1, weight));
  return {
    r: Math.round(c1.r + (c2.r - c1.r) * w),
    g: Math.round(c1.g + (c2.g - c1.g) * w),
    b: Math.round(c1.b + (c2.b - c1.b) * w),
  };
}

// ---------------------------------------------------------------------------
// RGB -> Lab (D65) and CIE76 ΔE (for palette duplicate detection, §8.1)
// ---------------------------------------------------------------------------

export function rgbToLab({ r, g, b }) {
  const lin = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const rl = lin(r), gl = lin(g), bl = lin(b);
  // sRGB (D65) -> XYZ
  const x = rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375;
  const y = rl * 0.2126729 + gl * 0.7151522 + bl * 0.0721750;
  const z = rl * 0.0193339 + gl * 0.1191920 + bl * 0.9503041;
  // XYZ -> Lab (D65 white point)
  const xn = 0.95047, yn = 1.0, zn = 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : (7.787 * t) + (16 / 116));
  const fx = f(x / xn), fy = f(y / yn), fz = f(z / zn);
  return {
    L: 116 * fy - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz),
  };
}

export function deltaE76(lab1, lab2) {
  const dL = lab1.L - lab2.L;
  const da = lab1.a - lab2.a;
  const db = lab1.b - lab2.b;
  return Math.sqrt(dL * dL + da * da + db * db);
}

// Convenience: ΔE76 between two RGB colors.
export function colorDistance(c1, c2) {
  return deltaE76(rgbToLab(c1), rgbToLab(c2));
}
