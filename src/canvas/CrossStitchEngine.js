/**
 * CrossStitchEngine.js
 * Shared high-DPI tactile cross-stitch & woven ramie-linen (夏布) Canvas2D engine
 * for 《闽都窨韵 · MINDU & BLOOM》.
 *
 * Renders:
 *  - Authentic hand-loomed woven linen / Aida grid backdrops with warp/weft slub
 *    and micro needle eyelets (crimson #1d0609, forest #071610, indigo #080a1c,
 *    warm raw linen #f3ede2, deep charcoal #0d0d0f).
 *  - Ultra-crisp 3D silk cross-stitches (`\` under-thread + `/` over-thread with
 *    center crossing shadow, drop-shadow, and specular silk highlight), sprite-cached
 *    at full devicePixelRatio for buttery 60fps rendering of 4,000+ simultaneous stitches.
 */

export const STORY_THEMES = {
  0: {
    key: 'crimson',
    name: '坊巷红焙 · RED SILENCE',
    base: '#1d0609',
    vignette: '#0f0204',
    glow: '#300b10',
    warpLight: 'rgba(128, 38, 46, 0.14)',
    weftLight: 'rgba(104, 28, 36, 0.12)',
    threadShadow: 'rgba(6, 1, 2, 0.36)',
    holeColor: 'rgba(4, 0, 1, 0.52)',
    accent: '#d62828',
    cursorRing: 'rgba(226, 66, 66, 0.88)',
    cursorText: '#f6ede4',
  },
  1: {
    key: 'forest',
    name: '烟山雨窨 · AFTER RAIN',
    base: '#071610',
    vignette: '#030b08',
    glow: '#0f2a1f',
    warpLight: 'rgba(68, 122, 95, 0.14)',
    weftLight: 'rgba(54, 102, 78, 0.12)',
    threadShadow: 'rgba(1, 7, 4, 0.38)',
    holeColor: 'rgba(1, 5, 3, 0.52)',
    accent: '#c9dcc2',
    cursorRing: 'rgba(218, 86, 86, 0.84)',
    cursorText: '#f2f5ee',
  },
  2: {
    key: 'indigo',
    name: '双杭夜炭 · NIGHT THREAD',
    base: '#080a1c',
    vignette: '#040510',
    glow: '#14193f',
    warpLight: 'rgba(78, 88, 166, 0.15)',
    weftLight: 'rgba(60, 70, 142, 0.12)',
    threadShadow: 'rgba(2, 3, 10, 0.40)',
    holeColor: 'rgba(1, 2, 8, 0.54)',
    accent: '#9b87f5',
    cursorRing: 'rgba(214, 92, 122, 0.86)',
    cursorText: '#f2f0fa',
  },
  crimson: null, // linked below
  forest: null,
  indigo: null,
  warm: {
    key: 'warm',
    name: 'Warm Raw Linen',
    base: '#f3ede2',
    vignette: '#e4dac7',
    glow: '#faf6ee',
    warpLight: 'rgba(255, 253, 248, 0.52)',
    weftLight: 'rgba(214, 202, 182, 0.30)',
    threadShadow: 'rgba(138, 124, 102, 0.17)',
    holeColor: 'rgba(122, 108, 88, 0.20)',
    accent: '#c92228',
    cursorRing: 'rgba(201, 34, 40, 0.82)',
    cursorText: '#261e1a',
  },
  charcoal: {
    key: 'charcoal',
    name: 'Deep Charcoal Linen',
    base: '#0d0d0f',
    vignette: '#060607',
    glow: '#1a191c',
    warpLight: 'rgba(84, 80, 76, 0.13)',
    weftLight: 'rgba(70, 67, 64, 0.11)',
    threadShadow: 'rgba(0, 0, 0, 0.44)',
    holeColor: 'rgba(0, 0, 0, 0.54)',
    accent: '#c92228',
    cursorRing: 'rgba(214, 48, 48, 0.85)',
    cursorText: '#f5efe6',
  },
};

STORY_THEMES.crimson = STORY_THEMES[0];
STORY_THEMES.forest = STORY_THEMES[1];
STORY_THEMES.indigo = STORY_THEMES[2];

/**
 * Resolve theme object from story index (0|1|2) or string key.
 */
export function resolveLinenTheme(themeKey = 0) {
  if (themeKey && typeof themeKey === 'object' && themeKey.base) {
    return themeKey;
  }
  return STORY_THEMES[themeKey] || STORY_THEMES[0];
}

/**
 * Deterministic mulberry32 PRNG for reproducible layouts (?screenshot=1).
 */
export function createSeededRandom(seed = 1337) {
  let s = seed >>> 0;
  return function rand() {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Hash integer coordinates to [0, 1] deterministically.
 */
export function hash1D(n, seed = 42) {
  let h = Math.imul((n | 0) ^ (seed | 0), 0x27d4eb2d);
  h = (h ^ (h >>> 15)) >>> 0;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h = (h ^ (h >>> 13)) >>> 0;
  return h / 4294967296;
}

/**
 * Smooth 1D value noise in [-1, 1].
 */
export function valueNoise1D(x, seed = 42) {
  const xi = Math.floor(x);
  const xf = x - xi;
  const u = xf * xf * (3 - 2 * xf);
  const a = hash1D(xi, seed) * 2 - 1;
  const b = hash1D(xi + 1, seed) * 2 - 1;
  return a + (b - a) * u;
}

/**
 * 1D Fractal Brownian Motion in approx [-1, 1] for organic torn edges & botanical profiles.
 */
export function fbm1D(x, octaves = 4, seed = 42) {
  let sum = 0;
  let amp = 0.52;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise1D(x * freq, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    freq *= 2.08;
  }
  return norm > 0 ? sum / norm : 0;
}

// ---------------------------------------------------------------------------
// Color Shading Helpers (cached)
// ---------------------------------------------------------------------------
const colorShadeCache = new Map();

function parseHexColor(hex) {
  let h = String(hex || '#d62828').trim();
  if (h.startsWith('#')) h = h.slice(1);
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }
  const num = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(num)) return [214, 40, 40];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbStr(r, g, b, a = 1) {
  const cr = Math.max(0, Math.min(255, Math.round(r)));
  const cg = Math.max(0, Math.min(255, Math.round(g)));
  const cb = Math.max(0, Math.min(255, Math.round(b)));
  return a >= 0.999 ? `rgb(${cr},${cg},${cb})` : `rgba(${cr},${cg},${cb},${a})`;
}

export function getThreadShades(hexColor) {
  let cached = colorShadeCache.get(hexColor);
  if (cached) return cached;

  const [r, g, b] = parseHexColor(hexColor);
  cached = {
    base: rgbStr(r, g, b),
    // Bottom `\` strand sits slightly deeper in shadow
    under: rgbStr(r * 0.82, g * 0.8, b * 0.82),
    // Top `/` strand catches light cleanly
    over: rgbStr(Math.min(255, r * 1.04), Math.min(255, g * 1.03), Math.min(255, b * 1.03)),
    // Warm silk specular ridge along thread crest
    highlight: rgbStr(
      r + (255 - r) * 0.42,
      g + (250 - g) * 0.38,
      b + (240 - b) * 0.34,
      0.46
    ),
    // Soft secondary highlight on under-strand tips
    underHighlight: rgbStr(
      r + (255 - r) * 0.25,
      g + (248 - g) * 0.22,
      b + (238 - b) * 0.20,
      0.28
    ),
    // Deep shadow beneath thread
    shadow: rgbStr(r * 0.2, g * 0.16, b * 0.18, 0.56),
  };
  colorShadeCache.set(hexColor, cached);
  return cached;
}

// ---------------------------------------------------------------------------
// Tactile Cross-Stitch Sprite Cache
// ---------------------------------------------------------------------------
const stitchSpriteCache = new Map();
const MAX_STITCH_SPRITES = 720;

function createOffscreenCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c;
}

/**
 * Pre-renders a single photorealistic silk `×` cross-stitch cell at exact DPR.
 * Drawing via drawImage lets us render 4,000+ authentic 3D-shaded stitches at 60fps.
 */
export function getCrossStitchSprite(color, cellSize, dpr = 1) {
  const qDpr = Math.min(2.5, Math.max(1, Math.round(dpr * 2) / 2));
  const qCell = Math.max(4, Math.round(cellSize));
  const key = `${color}|${qCell}|${qDpr}`;

  let sprite = stitchSpriteCache.get(key);
  if (sprite) return sprite;

  if (stitchSpriteCache.size >= MAX_STITCH_SPRITES) {
    // Evict oldest quarter safely
    let n = 0;
    for (const k of stitchSpriteCache.keys()) {
      stitchSpriteCache.delete(k);
      if (++n > 180) break;
    }
  }

  const margin = 1;
  const logical = qCell + margin * 2;
  const canvas = createOffscreenCanvas(logical * qDpr, logical * qDpr);
  const sctx = canvas.getContext('2d');
  sctx.scale(qDpr, qDpr);

  const shades = getThreadShades(color);
  const pad = Math.max(0.85, qCell * 0.135);
  const x0 = margin + pad;
  const y0 = margin + pad;
  const x1 = margin + qCell - pad;
  const y1 = margin + qCell - pad;
  const cx = margin + qCell * 0.5;
  const cy = margin + qCell * 0.5;
  const lw = Math.max(1.3, qCell * 0.285);

  sctx.lineCap = 'round';
  sctx.lineJoin = 'round';

  // 1. Subtle micro drop-shadow resting onto dark linen below both strands
  sctx.strokeStyle = 'rgba(0, 0, 0, 0.44)';
  sctx.lineWidth = lw * 1.06;
  sctx.beginPath();
  sctx.moveTo(x0, y0 + 0.65);
  sctx.lineTo(x1, y1 + 0.65);
  sctx.moveTo(x0, y1 + 0.65);
  sctx.lineTo(x1, y0 + 0.65);
  sctx.stroke();

  // 2. Bottom diagonal thread `\` (slightly deeper tone)
  sctx.strokeStyle = shades.under;
  sctx.lineWidth = lw;
  sctx.beginPath();
  sctx.moveTo(x0, y0);
  sctx.lineTo(x1, y1);
  sctx.stroke();

  // Subtle sheen on `\` thread
  sctx.strokeStyle = shades.underHighlight;
  sctx.lineWidth = Math.max(0.55, lw * 0.28);
  sctx.beginPath();
  sctx.moveTo(x0 + 0.15, y0 - 0.18);
  sctx.lineTo(x1 - 0.15, y1 - 0.18);
  sctx.stroke();

  // 3. Soft pinch shadow right across the center of `\` where `/` crosses over
  sctx.strokeStyle = 'rgba(0, 0, 0, 0.30)';
  sctx.lineWidth = lw * 1.1;
  sctx.beginPath();
  sctx.moveTo(cx - qCell * 0.15, cy + qCell * 0.15);
  sctx.lineTo(cx + qCell * 0.15, cy - qCell * 0.15);
  sctx.stroke();

  // 4. Top diagonal thread `/` (full vibrant silk tone)
  sctx.strokeStyle = shades.over;
  sctx.lineWidth = lw;
  sctx.beginPath();
  sctx.moveTo(x0, y1);
  sctx.lineTo(x1, y0);
  sctx.stroke();

  // 5. Crisp silk specular ridge along the upper crest of `/`
  sctx.strokeStyle = shades.highlight;
  sctx.lineWidth = Math.max(0.6, lw * 0.31);
  sctx.beginPath();
  sctx.moveTo(x0 + 0.22, y1 - 0.32);
  sctx.lineTo(x1 - 0.22, y0 - 0.32);
  sctx.stroke();

  sprite = { canvas, margin, logical };
  stitchSpriteCache.set(key, sprite);
  return sprite;
}

/**
 * Draw a razor-sharp tactile cross-stitch `×` at grid coordinate (gx, gy).
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} gx Grid column (integer or fractional)
 * @param {number} gy Grid row (integer or fractional)
 * @param {number} cellSize Stitch cell size in CSS pixels (typically 6–8)
 * @param {string} color Hex color of the embroidery silk thread
 * @param {number} [alpha=1] Opacity [0..1]
 * @param {object} [opts] Optional `{ dpr, scale, offsetX, offsetY }`
 */
export function drawCrossStitch(ctx, gx, gy, cellSize, color, alpha = 1, opts = null) {
  if (alpha <= 0.01) return;
  const dpr = opts?.dpr ?? (typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1);
  const scale = opts?.scale ?? 1;
  const offsetX = opts?.offsetX ?? 0;
  const offsetY = opts?.offsetY ?? 0;

  const sprite = getCrossStitchSprite(color, cellSize, dpr);
  const px = offsetX + gx * cellSize;
  const py = offsetY + gy * cellSize;

  const prevAlpha = ctx.globalAlpha;
  if (alpha < 0.999) {
    ctx.globalAlpha = prevAlpha * alpha;
  }

  if (scale === 1) {
    ctx.drawImage(
      sprite.canvas,
      px - sprite.margin,
      py - sprite.margin,
      sprite.logical,
      sprite.logical
    );
  } else {
    const cx = px + cellSize * 0.5;
    const cy = py + cellSize * 0.5;
    const size = sprite.logical * scale;
    ctx.drawImage(sprite.canvas, cx - size * 0.5, cy - size * 0.5, size, size);
  }

  if (alpha < 0.999) {
    ctx.globalAlpha = prevAlpha;
  }
}

/**
 * Draw a single diagonal half-stitch (`\` when dir >= 0, `/` when dir < 0),
 * ideal for mid-animation sewing emergence, delicate moss accents, and wisps.
 */
export function drawHalfStitch(ctx, gx, gy, cellSize, color, dir = 1, alpha = 1, offsetX = 0, offsetY = 0) {
  if (alpha <= 0.01) return;
  const shades = getThreadShades(color);
  const pad = Math.max(0.85, cellSize * 0.14);
  const x0 = offsetX + gx * cellSize + pad;
  const y0 = offsetY + gy * cellSize + pad;
  const x1 = offsetX + (gx + 1) * cellSize - pad;
  const y1 = offsetY + (gy + 1) * cellSize - pad;
  const lw = Math.max(1.2, cellSize * 0.27);

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineCap = 'round';
  ctx.lineWidth = lw;
  ctx.strokeStyle = dir >= 0 ? shades.under : shades.over;
  ctx.beginPath();
  if (dir >= 0) {
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
  } else {
    ctx.moveTo(x0, y1);
    ctx.lineTo(x1, y0);
  }
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Woven Linen / Aida Fabric Tile & Backdrop Renderer (cached)
// ---------------------------------------------------------------------------
const linenTileCache = new Map();

/**
 * Create (or fetch cached) tileable woven ramie-linen / Aida cross-stitch canvas tile.
 */
export function getLinenWeaveTile(themeKey = 0, cellSize = 7, dpr = 1) {
  const theme = resolveLinenTheme(themeKey);
  const qDpr = Math.min(2, Math.max(1, Math.round(dpr * 2) / 2));
  const qCell = Math.max(4, Math.round(cellSize));
  const key = `${theme.key}|${qCell}|${qDpr}`;

  let cached = linenTileCache.get(key);
  if (cached) return cached;

  const cellsPerTile = 24;
  const tileLogical = qCell * cellsPerTile;
  const canvas = createOffscreenCanvas(tileLogical * qDpr, tileLogical * qDpr);
  const tctx = canvas.getContext('2d');
  tctx.scale(qDpr, qDpr);

  const rand = createSeededRandom(
    theme.key.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 77)
  );

  // 1. Deep base dye fill
  tctx.fillStyle = theme.base;
  tctx.fillRect(0, 0, tileLogical, tileLogical);

  // 2. Subtle organic hand-loomed ramie warp & weft slubs (breaks digital uniformity)
  for (let i = 0; i < cellsPerTile; i++) {
    const pos = i * qCell;
    const slubW = 0.65 + rand() * 0.85;
    const isStrong = rand() > 0.72;

    // Vertical warp bundle
    tctx.fillStyle = theme.warpLight;
    tctx.globalAlpha = isStrong ? 0.95 : 0.55;
    tctx.fillRect(pos + 1, 0, Math.max(1, qCell * 0.24 * slubW), tileLogical);
    tctx.fillRect(pos + qCell * 0.52, 0, Math.max(0.8, qCell * 0.16), tileLogical);

    // Horizontal weft bundle
    tctx.fillStyle = theme.weftLight;
    tctx.globalAlpha = isStrong ? 0.9 : 0.52;
    tctx.fillRect(0, pos + 1, tileLogical, Math.max(1, qCell * 0.24 * slubW));
    tctx.fillRect(0, pos + qCell * 0.52, tileLogical, Math.max(0.8, qCell * 0.16));
  }

  // 3. Crisp Aida cell boundary grooves (warp/weft recessed channels)
  tctx.globalAlpha = 1;
  tctx.strokeStyle = theme.threadShadow;
  tctx.lineWidth = 0.85;
  tctx.beginPath();
  for (let i = 0; i <= cellsPerTile; i++) {
    const p = i * qCell + 0.25;
    tctx.moveTo(p, 0);
    tctx.lineTo(p, tileLogical);
    tctx.moveTo(0, p);
    tctx.lineTo(tileLogical, p);
  }
  tctx.stroke();

  // 4. Micro needle eyelet pinholes at every grid intersection (classic Aida cloth)
  tctx.fillStyle = theme.holeColor;
  const holeSize = Math.max(1.1, qCell * 0.17);
  for (let gy = 0; gy < cellsPerTile; gy++) {
    for (let gx = 0; gx < cellsPerTile; gx++) {
      tctx.fillRect(gx * qCell - holeSize * 0.4, gy * qCell - holeSize * 0.4, holeSize, holeSize);
    }
  }

  // 5. Microscopic textile grain flecks so close inspection feels photographic
  for (let n = 0; n < 340; n++) {
    const fx = rand() * tileLogical;
    const fy = rand() * tileLogical;
    const light = rand() > 0.5;
    tctx.fillStyle = light ? theme.warpLight : theme.threadShadow;
    tctx.globalAlpha = 0.25 + rand() * 0.28;
    tctx.fillRect(fx, fy, 1 + rand() * 2.2, 0.85);
  }
  tctx.globalAlpha = 1;

  cached = { canvas, tileLogical, qDpr };
  linenTileCache.set(key, cached);
  return cached;
}

/**
 * Paint a full-viewport woven linen grid backdrop with gallery lighting vignette.
 * Focuses subtle ambient light behind the right vessel stage while keeping the
 * left editorial typography pocket rich, calm, and high-contrast.
 */
export function drawLinenBackdrop(ctx, width, height, themeKey = 0, cellSize = 7, dpr = 1, opts = null) {
  const theme = resolveLinenTheme(themeKey);
  const tile = getLinenWeaveTile(theme, cellSize, dpr);
  const offsetX = opts?.offsetX ?? 0;
  const offsetY = opts?.offsetY ?? 0;
  const withVignette = opts?.vignette !== false;

  ctx.save();
  // Tile seamlessly with exact pixel alignment to the cross-stitch grid
  const startX = ((offsetX % tile.tileLogical) - tile.tileLogical) % tile.tileLogical;
  const startY = ((offsetY % tile.tileLogical) - tile.tileLogical) % tile.tileLogical;
  for (let y = startY; y < height; y += tile.tileLogical) {
    for (let x = startX; x < width; x += tile.tileLogical) {
      ctx.drawImage(tile.canvas, x, y, tile.tileLogical, tile.tileLogical);
    }
  }

  if (withVignette) {
    // Subtle directional gallery glow centered behind right vessel area
    const glowX = width * (opts?.glowX ?? 0.72);
    const glowY = height * (opts?.glowY ?? 0.5);
    const glowR = Math.max(width, height) * 0.58;
    const glowGrad = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, glowR);
    glowGrad.addColorStop(0, theme.glow);
    glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = theme.key === 'warm' ? 0.35 : 0.42;
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, width, height);

    // Gentle outer edge vignette (deepens left copy pocket slightly for crisp WCAG contrast)
    const vigGrad = ctx.createRadialGradient(
      width * 0.58,
      height * 0.5,
      Math.min(width, height) * 0.24,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.78
    );
    vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
    vigGrad.addColorStop(1, theme.vignette);
    ctx.globalAlpha = theme.key === 'warm' ? 0.28 : 0.62;
    ctx.fillStyle = vigGrad;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.restore();
}

/**
 * Build a reusable static offscreen backdrop buffer for ultra-fast 60fps per-frame blits.
 */
export function createBackdropBuffer(width, height, themeKey = 0, cellSize = 7, dpr = 1, opts = null) {
  const qDpr = Math.min(2, Math.max(1, dpr));
  const canvas = createOffscreenCanvas(width * qDpr, height * qDpr);
  const bctx = canvas.getContext('2d');
  bctx.scale(qDpr, qDpr);
  drawLinenBackdrop(bctx, width, height, themeKey, cellSize, qDpr, opts);
  return canvas;
}

/**
 * Clear sprite & linen caches (called on full unmount if needed).
 */
export function clearStitchCaches() {
  stitchSpriteCache.clear();
  linenTileCache.clear();
}

/**
 * Convenience class wrapper for consumers expecting an engine instance.
 */
export class CrossStitchEngine {
  constructor({ cellSize = 7, dpr = null } = {}) {
    this.cellSize = cellSize;
    this.dpr = dpr ?? (typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1);
  }

  setCellSize(size) {
    this.cellSize = Math.max(4, Math.round(size));
  }

  setDpr(dpr) {
    this.dpr = Math.min(2, Math.max(1, dpr || 1));
  }

  drawBackdrop(ctx, width, height, themeKey = 0, opts = null) {
    drawLinenBackdrop(ctx, width, height, themeKey, this.cellSize, this.dpr, opts);
  }

  createBackdrop(width, height, themeKey = 0, opts = null) {
    return createBackdropBuffer(width, height, themeKey, this.cellSize, this.dpr, opts);
  }

  drawStitch(ctx, gx, gy, color, alpha = 1, opts = null) {
    drawCrossStitch(ctx, gx, gy, this.cellSize, color, alpha, {
      dpr: this.dpr,
      ...opts,
    });
  }

  drawCrossStitch(ctx, gx, gy, cellSize, color, alpha = 1, opts = null) {
    drawCrossStitch(ctx, gx, gy, cellSize || this.cellSize, color, alpha, {
      dpr: this.dpr,
      ...opts,
    });
  }

  drawHalfStitch(ctx, gx, gy, color, dir = 1, alpha = 1, offsetX = 0, offsetY = 0) {
    drawHalfStitch(ctx, gx, gy, this.cellSize, color, dir, alpha, offsetX, offsetY);
  }
}

export default CrossStitchEngine;
