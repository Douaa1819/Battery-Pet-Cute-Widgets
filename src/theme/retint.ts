/**
 * Re-colours the lavender palette for another theme: every blue-violet → purple
 * hue is moved to the theme's hue (keeping saturation and lightness), so tints,
 * gradients and dark text all follow the theme. Gold, mint, rose, pink etc. are untouched.
 */
export type TintTarget = { hue: number; spread: number };

const BAND_START = 235; // blue-violet
const BAND_END = 305; // magenta-lilac (pinks, hearts and warm whites stay put)
const BASE_HUE = 265;

function hexToRgb(h: string): [number, number, number] {
  const v = h.length === 4 ? h.replace(/#(.)(.)(.)/, '#$1$1$2$2$3$3') : h;
  return [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

const hex2 = (n: number) => n.toString(16).padStart(2, '0');

function shift(rgb: [number, number, number], t: TintTarget): [number, number, number] {
  const [h, s, l] = rgbToHsl(...rgb);
  if (s < 0.04 || h < BAND_START || h > BAND_END) return rgb;
  const nh = (t.hue + (h - BASE_HUE) * t.spread + 360) % 360;
  return hslToRgb(nh, s, l);
}

/** `#rrggbb` or `rgba(r,g,b,a)` → re-tinted string of the same form. */
export function retintColor(c: string, t: TintTarget): string {
  if (c.startsWith('#') && (c.length === 7 || c.length === 4)) {
    const [r, g, b] = shift(hexToRgb(c), t);
    return `#${hex2(r)}${hex2(g)}${hex2(b)}`;
  }
  const m = c.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);
  if (m) {
    const [r, g, b] = shift([+m[1], +m[2], +m[3]], t);
    return `rgba(${r},${g},${b},${m[4]})`;
  }
  return c;
}

/** Re-tints every colour string found anywhere inside an object / array. */
export function retintDeep<T>(value: T, t: TintTarget): T {
  if (typeof value === 'string') return retintColor(value, t) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => retintDeep(v, t)) as unknown as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, retintDeep(v, t)])) as T;
  }
  return value;
}
