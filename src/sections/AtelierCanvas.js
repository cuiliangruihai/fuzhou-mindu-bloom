/**
 * Section 3 — The Atelier Live 3-Step Craft Choreography (V2 — Exact Homage to `f_28_5.jpg` & `f_30_8.jpg`)
 * 《闽都窨韵 · MINDU & BLOOM》
 *
 * Stage 0 (01 裱布勾稿 · SKETCH):  Graceful tilted 5-petal pointed-almond chalk blossom + petal veins + 3 leaves + poised razor-thin silver needle
 * Stage 1 (02 窨花滴露 · DISTILL): Luminous jasmine-tea droplets fall, rippling crimson & jade essence and blushing chalk outlines
 * Stage 2 (03 飞针走线 · STITCH):  Razor-thin long metallic silver needle + fine curved silk thread laying ~1,050 feathered crimson→blush & veined emerald satin strands
 */

import { ATELIER_BG_MOTIFS, drawCrossStitch } from '../data/stitchPatterns.js';

const STEP_TARGETS = [0.33, 0.65, 1.0];
const STEP_STARTS = [0.02, 0.34, 0.66];

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function evalCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

/**
 * Sample an organic pointed-almond botanical petal contour matching `f_28_5.jpg`!
 * Narrow base at origin (0,0), lush graceful belly, delicate pointed crown tip.
 */
function buildAlmondPetalContour(angleRad, length, width, curveBias = 0.04, segments = 46) {
  const pts = [];
  const ca = Math.cos(angleRad);
  const sa = Math.sin(angleRad);
  const nx = -sa;
  const ny = ca;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const theta = t * Math.PI * 2;
    const u = (1 - Math.cos(theta)) * 0.5; // 0 at heart -> 1 at pointed tip -> 0 at heart
    const side = Math.sin(theta);
    // Pointed almond profile: broad graceful mid-belly, fine organic pointed tip
    const profile = Math.pow(Math.sin(u * Math.PI), 0.78) * (1 - 0.16 * u);
    const organic = 1 + 0.032 * Math.sin(theta * 3 + angleRad * 1.4);
    const along = u * length;
    const bend = Math.sin(u * Math.PI) * curveBias * length;
    const across = side * width * profile * organic + bend;

    pts.push({
      x: ca * along + nx * across,
      y: sa * along + ny * across,
    });
  }

  // Central petal midrib vein from heart to 88% toward tip
  const vein = [];
  for (let i = 0; i <= 14; i++) {
    const u = (i / 14) * 0.88;
    const along = u * length;
    const bend = Math.sin(u * Math.PI) * curveBias * length;
    vein.push({
      x: ca * along + nx * bend,
      y: sa * along + ny * bend,
    });
  }

  return { contour: pts, vein };
}

/**
 * Sample an organic pointed botanical leaf contour from base to tip and back.
 */
function buildLeafContour(base, tip, width, curveOffset = 0.04, segments = 30) {
  const dx = tip.x - base.x;
  const dy = tip.y - base.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const pts = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const theta = t * Math.PI * 2;
    const u = (1 - Math.cos(theta)) * 0.5;
    const side = Math.sin(theta);
    const profile = Math.pow(Math.sin(u * Math.PI), 0.84) * (1 - 0.14 * u);
    const arch = Math.sin(u * Math.PI) * curveOffset;
    const across = side * width * profile + arch;
    pts.push({
      x: base.x + ux * (u * len) + nx * across,
      y: base.y + uy * (u * len) + ny * across,
    });
  }

  const vein = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const arch = Math.sin(u * Math.PI) * curveOffset;
    vein.push({
      x: base.x + ux * (u * len) + nx * arch,
      y: base.y + uy * (u * len) + ny * arch,
    });
  }

  return { contour: pts, vein };
}

/**
 * Precompute the tilted botanical blossom & ~1,050 feathered satin silk strands.
 */
function buildBotanicalCraftModel() {
  const rng = mulberry32(20260429);

  // Graceful tilted 5-petal botanical blossom matching `f_28_5.jpg` & `f_30_8.jpg`
  // Ordered to stitch upper crimson petals first -> lower blush-rose petals next!
  const petalDefs = [
    {
      id: 'top',
      angle: (-98 * Math.PI) / 180,
      length: 0.90,
      width: 0.34,
      curveBias: -0.03,
      palette: ['#38050a', '#680b14', '#98141f', '#bd1d28', '#d62e39'],
      tipPalette: ['#a81824', '#c72430', '#de3d48'],
      wash: 'rgba(182, 22, 34, 0.24)',
      strands: 190,
    },
    {
      id: 'upper-left',
      angle: (-166 * Math.PI) / 180,
      length: 0.81,
      width: 0.31,
      curveBias: 0.04,
      palette: ['#3d060c', '#6e0c16', '#9e1521', '#c2202c', '#da3440'],
      tipPalette: ['#b01a26', '#ce2835', '#e4424d'],
      wash: 'rgba(176, 20, 32, 0.22)',
      strands: 175,
    },
    {
      id: 'upper-right',
      angle: (-24 * Math.PI) / 180,
      length: 0.86,
      width: 0.32,
      curveBias: 0.035,
      palette: ['#44070e', '#760e18', '#aa1724', '#ca2431', '#e03b47'],
      tipPalette: ['#ba202c', '#d52f3c', '#e84d58'],
      wash: 'rgba(190, 26, 38, 0.24)',
      strands: 180,
    },
    {
      id: 'lower-left',
      angle: (126 * Math.PI) / 180,
      length: 0.72,
      width: 0.29,
      curveBias: -0.04,
      // Warm dusty-blush / rose-mauve silk lower petal (homage to `f_30_8.jpg`!)
      palette: ['#692c38', '#8f4d5b', '#b87a87', '#d5a4ae', '#e8c7ce'],
      tipPalette: ['#c48895', '#ddaeb8', '#efd3d9'],
      wash: 'rgba(205, 134, 148, 0.22)',
      strands: 165,
    },
    {
      id: 'lower-right',
      angle: (46 * Math.PI) / 180,
      length: 0.77,
      width: 0.30,
      curveBias: 0.035,
      // Dusty crimson transitioning smoothly into pale rose-blush silk
      palette: ['#5f222e', '#89404e', '#b36b79', '#d29aa5', '#e6bfc7'],
      tipPalette: ['#be7987', '#d9a4af', '#ecccd3'],
      wash: 'rgba(198, 122, 138, 0.22)',
      strands: 165,
    },
  ];

  const petals = petalDefs.map((def) => {
    const geom = buildAlmondPetalContour(def.angle, def.length, def.width, def.curveBias, 44);
    return { ...def, ...geom };
  });

  // Slender diagonal curved stem descending down-left (`f_28_5.jpg` & `f_30_8.jpg`)
  const stemCurve = [
    { x: -0.03, y: 0.14 },
    { x: -0.22, y: 0.48 },
    { x: -0.48, y: 0.84 },
    { x: -0.76, y: 1.20 },
  ];
  const stemPts = [];
  for (let i = 0; i <= 38; i++) {
    stemPts.push(evalCubic(stemCurve[0], stemCurve[1], stemCurve[2], stemCurve[3], i / 38));
  }

  // 3 finely veined emerald-olive pointed leaves matching `f_28_5.jpg` & `f_30_8.jpg`!
  const leaves = [
    {
      // Upper-right leaf branching cleanly below the lower petals
      base: evalCubic(stemCurve[0], stemCurve[1], stemCurve[2], stemCurve[3], 0.36),
      tip: { x: 0.04, y: 0.76 },
      width: 0.14,
      curve: 0.03,
      strands: 58,
    },
    {
      // Lower-left pointed leaf extending diagonally left-down
      base: evalCubic(stemCurve[0], stemCurve[1], stemCurve[2], stemCurve[3], 0.62),
      tip: { x: -0.82, y: 0.88 },
      width: 0.145,
      curve: -0.025,
      strands: 62,
    },
    {
      // Lower-right opposite leaf arching gracefully down-right
      base: evalCubic(stemCurve[0], stemCurve[1], stemCurve[2], stemCurve[3], 0.72),
      tip: { x: -0.32, y: 1.15 },
      width: 0.138,
      curve: 0.025,
      strands: 58,
    },
  ].map((lf) => ({
    ...lf,
    ...buildLeafContour(lf.base, lf.tip, lf.width, lf.curve, 28),
  }));

  // Build ordered embroidery sequence:
  // 1) Slender diagonal stem + 3 finely veined emerald-olive leaves (always visible early in Stage 2 like `f_30_8.jpg`!)
  // 2) Top crimson petal -> Upper-left crimson -> Upper-right crimson -> Lower-left blush -> Lower-right blush
  const stitches = [];
  const leafPalette = ['#23391b', '#365528', '#52773a', '#759c51', '#95ba6d'];

  // 1) Fine diagonal stem whip stitches
  for (let i = 0; i < 40; i++) {
    const t0 = i / 40;
    const t1 = Math.min(1, (i + 1.35) / 40);
    const p0 = evalCubic(stemCurve[0], stemCurve[1], stemCurve[2], stemCurve[3], t0);
    const p1 = evalCubic(stemCurve[0], stemCurve[1], stemCurve[2], stemCurve[3], t1);
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.hypot(dx, dy) || 0.01;
    const nx = -dy / len;
    const ny = dx / len;
    const w = 0.018 * (1 - 0.2 * t0);
    stitches.push({
      x0: p0.x - nx * w,
      y0: p0.y - ny * w,
      x1: p1.x + nx * w,
      y1: p1.y + ny * w,
      color: leafPalette[i % 3 === 0 ? 1 : 2],
      width: 1.25,
      group: 'stem',
      petalIdx: -1,
    });
  }

  // 2) Finely veined emerald-olive leaf satin strands fanning from crisp dark midrib (`f_30_8.jpg`)
  for (const lf of leaves) {
    const dx = lf.tip.x - lf.base.x;
    const dy = lf.tip.y - lf.base.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const half = Math.floor(lf.strands / 2);

    for (const side of [-1, 1]) {
      for (let i = 0; i < half; i++) {
        const u = 0.05 + (i / half) * 0.90;
        const profile = Math.pow(Math.sin(u * Math.PI), 0.84) * (1 - 0.14 * u);
        const arch = Math.sin(u * Math.PI) * lf.curve;
        const uEdge = Math.min(0.99, u + 0.14);
        const edgeProfile = Math.pow(Math.sin(uEdge * Math.PI), 0.84) * (1 - 0.14 * uEdge);
        const edgeW = lf.width * Math.max(profile, edgeProfile * 0.9) * (0.94 + rng() * 0.1);
        const x0 = lf.base.x + ux * (u * len) + nx * arch;
        const y0 = lf.base.y + uy * (u * len) + ny * arch;
        const x1 = lf.base.x + ux * (uEdge * len) + nx * (arch + side * edgeW);
        const y1 = lf.base.y + uy * (uEdge * len) + ny * (arch + side * edgeW);

        // Luminous emerald upper half, rich deep moss underside
        let shade = side > 0 ? (u > 0.35 ? 3 : 2) : u < 0.3 ? 0 : 1;
        if (rng() > 0.65) shade = Math.min(leafPalette.length - 1, shade + 1);
        stitches.push({
          x0,
          y0,
          x1,
          y1,
          color: leafPalette[shade],
          width: 1.05 + rng() * 0.42,
          group: 'leaf',
          petalIdx: -1,
        });
      }
    }
    // Crisp dark central leaf midrib vein
    for (let v = 0; v < lf.vein.length - 1; v++) {
      stitches.push({
        x0: lf.vein[v].x,
        y0: lf.vein[v].y,
        x1: lf.vein[v + 1].x,
        y1: lf.vein[v + 1].y,
        color: '#1b2e14',
        width: 1.1,
        group: 'leaf',
        petalIdx: -1,
      });
    }
  }

  // 3) Soft feathered radial multi-length satin silk strands per petal (`f_30_8.jpg`!)
  // Track stitch index ranges per petal so unfilled petals retain crisp crimson dashed contours
  const petalStitchRanges = [];

  petals.forEach((petal, pIdx) => {
    const startIdx = stitches.length;
    const ca = Math.cos(petal.angle);
    const sa = Math.sin(petal.angle);
    const nx = -sa;
    const ny = ca;

    // 4 overlapping multi-length tiers create velvety hand-embroidered silk density with soft feathered tips!
    const tiers = [
      { r0: 0.02, r1: 0.48, share: 0.24, shadeBias: 0, widthMul: 1.05 },
      { r0: 0.14, r1: 0.78, share: 0.30, shadeBias: 1, widthMul: 1.0 },
      { r0: 0.32, r1: 0.96, share: 0.28, shadeBias: 2, widthMul: 0.95 },
      { r0: 0.56, r1: 1.04, share: 0.18, shadeBias: 3, widthMul: 0.85, featheredTip: true },
    ];

    for (const tier of tiers) {
      const count = Math.round(petal.strands * tier.share);
      for (let i = 0; i < count; i++) {
        // Sweep across petal width [-1..1] with soft organic spacing
        const sweep = count > 1 ? (i / (count - 1)) * 2 - 1 : 0;
        const s = Math.max(-0.99, Math.min(0.99, sweep + (rng() - 0.5) * 0.045));

        // Natural feathered tip length falloff near outer lateral margins
        const edgeFalloff = 1 - 0.20 * Math.pow(Math.abs(s), 1.85);
        const featherJitter = tier.featheredTip ? (rng() - 0.45) * 0.11 : (rng() - 0.5) * 0.065;
        const u0 = Math.max(0.015, tier.r0 + (rng() - 0.5) * 0.055);
        const u1 = Math.max(u0 + 0.12, Math.min(1.06, tier.r1 * edgeFalloff + featherJitter));

        const prof0 = Math.pow(Math.sin(Math.min(0.96, u0) * Math.PI), 0.78) * (1 - 0.16 * u0);
        const prof1 = Math.pow(Math.sin(Math.min(0.96, u1) * Math.PI), 0.78) * (1 - 0.16 * u1);

        const bend0 = Math.sin(Math.min(1, u0) * Math.PI) * petal.curveBias * petal.length;
        const bend1 = Math.sin(Math.min(1, u1) * Math.PI) * petal.curveBias * petal.length;

        const across0 = s * petal.width * prof0 * 0.76 + bend0;
        const across1 = s * petal.width * prof1 * 1.02 + bend1;

        const r0 = u0 * petal.length;
        const r1 = u1 * petal.length;

        const x0 = ca * r0 + nx * across0;
        const y0 = sa * r0 + ny * across0;
        const x1 = ca * r1 + nx * across1;
        const y1 = sa * r1 + ny * across1;

        let color;
        if (tier.featheredTip) {
          color = petal.tipPalette[Math.floor(rng() * petal.tipPalette.length)];
        } else {
          let shadeIdx = tier.shadeBias;
          if (Math.abs(s) > 0.70) shadeIdx = Math.max(0, shadeIdx - 1);
          else if (Math.abs(s) < 0.24 && rng() > 0.42) shadeIdx = Math.min(petal.palette.length - 1, shadeIdx + 1);
          else if (rng() > 0.68) shadeIdx = Math.min(petal.palette.length - 1, shadeIdx + 1);
          color = petal.palette[shadeIdx];
        }

        stitches.push({
          x0,
          y0,
          x1,
          y1,
          color,
          width: (0.98 + rng() * 0.52) * tier.widthMul,
          group: 'petal',
          petalIdx: pIdx,
        });
      }
    }

    petalStitchRanges.push({ start: startIdx, end: stitches.length });
  });

  // 4) Fine blush-garnet heart stitches + warm golden stamen dots
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2 + (rng() - 0.5) * 0.14;
    const len = 0.09 + rng() * 0.06;
    stitches.push({
      x0: Math.cos(ang) * 0.015,
      y0: Math.sin(ang) * 0.015,
      x1: Math.cos(ang) * len,
      y1: Math.sin(ang) * len,
      color: i % 3 === 0 ? '#2b0509' : i % 3 === 1 ? '#62101a' : '#b87683',
      width: 1.15,
      group: 'heart',
      petalIdx: -1,
    });
  }

  const pollenDots = [
    { x: 0.0, y: 0.0, r: 0.020, color: '#e8bc58' },
    { x: 0.038, y: -0.034, r: 0.016, color: '#fae2a0' },
    { x: -0.034, y: -0.025, r: 0.015, color: '#e6b64e' },
    { x: 0.018, y: 0.042, r: 0.015, color: '#d49a3c' },
    { x: -0.042, y: 0.030, r: 0.014, color: '#f7db92' },
  ];

  // Subtle low-opacity ghost cross-stitch fragments scattered in dark linen weave (`f_28_5.jpg` & `f_30_8.jpg`)
  const bgPlacements = [
    { nx: 0.08, ny: 0.15, motifIdx: 1, alpha: 0.34, phase: 0.3 },
    { nx: 0.42, ny: 0.11, motifIdx: 3, alpha: 0.28, phase: 1.2 },
    { nx: 0.80, ny: 0.14, motifIdx: 1, alpha: 0.35, phase: 2.1 },
    { nx: 0.89, ny: 0.30, motifIdx: 0, alpha: 0.30, phase: 2.9 },
    { nx: 0.12, ny: 0.36, motifIdx: 2, alpha: 0.28, phase: 3.6 },
    { nx: 0.08, ny: 0.68, motifIdx: 1, alpha: 0.36, phase: 4.3 },
    { nx: 0.16, ny: 0.84, motifIdx: 0, alpha: 0.38, phase: 5.1 },
    { nx: 0.32, ny: 0.90, motifIdx: 1, alpha: 0.34, phase: 0.9 },
    { nx: 0.48, ny: 0.86, motifIdx: 3, alpha: 0.30, phase: 1.8 },
    { nx: 0.84, ny: 0.72, motifIdx: 2, alpha: 0.26, phase: 2.6 },
    { nx: 0.74, ny: 0.88, motifIdx: 0, alpha: 0.26, phase: 3.4 },
  ];

  return { petals, petalStitchRanges, stemPts, stemCurve, leaves, stitches, pollenDots, bgPlacements };
}

export class AtelierCanvas {
  constructor({ canvas, reducedMotion = false, onDrop, onStitch, onStepChange } = {}) {
    if (!canvas) {
      throw new Error('AtelierCanvas requires a canvas element');
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.reducedMotion = Boolean(reducedMotion);
    this.onDrop = onDrop || null;
    this.onStitch = onStitch || null;
    this.onStepChange = onStepChange || null;

    this.model = buildBotanicalCraftModel();
    this.motifSprites = [];
    this.buildMotifSprites();

    this.width = 640;
    this.height = 600;
    this.dpr = 1;

    this.progress = 0;
    this.targetProgress = 0.33;
    this.activeStep = 0;
    this.autoPlaying = false;
    this.animSpeed = 0.12;
    this.isActive = true;
    this.disposed = false;

    this.time = 0;
    this.lastFrameTime = 0;
    this.rafId = null;

    this._firedDrops = new Set();
    this._lastStitchSoundIdx = -1;
    this._lastStitchSoundAt = 0;

    this.pointerX = 0;
    this.pointerY = 0;

    this._onPointerMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this.pointerX = clamp01((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerY = clamp01((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    this.canvas.addEventListener('pointermove', this._onPointerMove, { passive: true });

    this._resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => this.resize())
        : null;
    if (this._resizeObserver) {
      this._resizeObserver.observe(this.canvas);
    }

    this.resize();
    if (this.reducedMotion) {
      this.completeImmediately();
    } else {
      this.setStep(0, { immediate: false });
      this.startLoop();
    }
  }

  buildMotifSprites() {
    this.motifSprites = ATELIER_BG_MOTIFS.map((motif) => {
      const cell = 5.2;
      const rows = motif.grid.length;
      const cols = motif.grid[0].length;
      const off = document.createElement('canvas');
      off.width = Math.ceil(cols * cell * 2);
      off.height = Math.ceil(rows * cell * 2);
      const octx = off.getContext('2d');
      octx.scale(2, 2);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ch = motif.grid[r][c];
          if (ch === '.' || !motif.palette[ch]) continue;
          drawCrossStitch(octx, c * cell, r * cell, cell, motif.palette[ch], {
            darkGround: true,
          });
        }
      }
      return { canvas: off, w: cols * cell, h: rows * cell };
    });
  }

  resize() {
    if (this.disposed) return;
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.max(280, Math.round(rect.width || this.canvas.clientWidth || 640));
    const cssH = Math.max(280, Math.round(rect.height || this.canvas.clientHeight || 560));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = cssW;
    this.height = cssH;
    this.dpr = dpr;

    if (this.canvas.width !== Math.round(cssW * dpr) || this.canvas.height !== Math.round(cssH * dpr)) {
      this.canvas.width = Math.round(cssW * dpr);
      this.canvas.height = Math.round(cssH * dpr);
    }
    this.render();
  }

  setStep(stepIndex, { immediate = false } = {}) {
    const idx = Math.max(0, Math.min(2, Math.floor(stepIndex)));
    const prevStep = this.activeStep;
    this.activeStep = idx;

    if (immediate || this.reducedMotion) {
      this.autoPlaying = false;
      this.progress = STEP_TARGETS[idx];
      this.targetProgress = this.progress;
      this.render();
    } else {
      if (idx === 0) {
        this.progress = 0.01;
        this.targetProgress = STEP_TARGETS[0];
        this.animSpeed = 0.16;
        this._firedDrops.clear();
      } else if (idx === 1) {
        this.progress = Math.max(0.34, Math.min(this.progress, 0.35));
        this.targetProgress = STEP_TARGETS[1];
        this.animSpeed = 0.14;
        this._firedDrops.clear();
      } else {
        this.progress = this.progress < 0.66 || this.progress > 0.96 ? STEP_STARTS[2] : this.progress;
        this.targetProgress = STEP_TARGETS[2];
        this.animSpeed = 0.095;
      }
      this.autoPlaying = true;
      this.startLoop();
    }

    if (prevStep !== idx) {
      this.onStepChange?.(idx);
    }
  }

  setProgress(p) {
    const next = clamp01(Number.isFinite(p) ? p : 0);
    this.autoPlaying = false;
    const prevProgress = this.progress;
    this.progress = next;
    this.targetProgress = next;

    const step = next < 0.34 ? 0 : next < 0.66 ? 1 : 2;
    if (step !== this.activeStep) {
      this.activeStep = step;
      this.onStepChange?.(step);
    }

    if (next >= 0.34 && next <= 0.68 && next > prevProgress) {
      this._checkDropTriggers(prevProgress, next);
    }
    if (next > 0.66 && next > prevProgress) {
      this._checkStitchTriggers(performance.now());
    }
    if (next < 0.34) {
      this._firedDrops.clear();
    }

    this.render();
  }

  completeImmediately() {
    this.autoPlaying = false;
    this.progress = 1.0;
    this.targetProgress = 1.0;
    const prev = this.activeStep;
    this.activeStep = 2;
    if (prev !== 2) this.onStepChange?.(2);
    this.render();
  }

  setActive(active) {
    this.isActive = Boolean(active);
    if (this.isActive && !this.reducedMotion && !this.disposed) {
      this.startLoop();
    } else if (!this.isActive && this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
    if (this.reducedMotion) {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.completeImmediately();
    } else if (this.isActive) {
      this.startLoop();
    }
  }

  startLoop() {
    if (this.rafId || this.disposed || this.reducedMotion || !this.isActive) return;
    this.lastFrameTime = performance.now();
    const tick = (now) => {
      if (this.disposed || !this.isActive || this.reducedMotion) {
        this.rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;
      this.time += dt;

      if (this.autoPlaying) {
        const prev = this.progress;
        const dir = this.targetProgress >= this.progress ? 1 : -1;
        this.progress += dir * this.animSpeed * dt;
        if ((dir > 0 && this.progress >= this.targetProgress) || (dir < 0 && this.progress <= this.targetProgress)) {
          this.progress = this.targetProgress;
          this.autoPlaying = false;
        }
        this._checkDropTriggers(prev, this.progress);
        this._checkStitchTriggers(now);
      }

      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  _checkDropTriggers(prevP, curP) {
    const prevD = clamp01((prevP - 0.34) / 0.32);
    const curD = clamp01((curP - 0.34) / 0.32);
    const impacts = [0.26, 0.54, 0.80];
    impacts.forEach((t, idx) => {
      if (prevD < t && curD >= t && !this._firedDrops.has(idx)) {
        this._firedDrops.add(idx);
        this.onDrop?.(idx);
      }
    });
  }

  _checkStitchTriggers(now) {
    if (this.progress <= 0.66 || this.progress >= 0.999) return;
    const stitchT = clamp01((this.progress - 0.66) / 0.34);
    const idx = Math.floor(stitchT * this.model.stitches.length);
    if (idx !== this._lastStitchSoundIdx && now - this._lastStitchSoundAt > 110) {
      this._lastStitchSoundIdx = idx;
      this._lastStitchSoundAt = now;
      this.onStitch?.(idx, this.model.stitches.length);
    }
  }

  _getStageTransform() {
    const scale = Math.min(this.width * 0.36, this.height * 0.34);
    const cx = this.width * 0.56;
    const cy = this.height * 0.43;
    return { cx, cy, scale };
  }

  _toScreen(pt, tf) {
    return {
      x: tf.cx + pt.x * tf.scale,
      y: tf.cy + pt.y * tf.scale,
    };
  }

  render() {
    if (this.disposed) return;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const tf = this._getStageTransform();
    const p = this.progress;
    const sketchT = clamp01(p / 0.34);
    const distillT = clamp01((p - 0.34) / 0.32);
    const stitchT = clamp01((p - 0.66) / 0.34);

    // 1. Subtle ghost cross-stitch botanical fragments + poetic upper-left golden loose thread (`f_28_5.jpg` & `f_30_8.jpg`)
    this._drawBackgroundMotifs(ctx, w, h, stitchT);

    // 2. Stage 1 soft translucent botanical essence washes
    if (distillT > 0.14) {
      this._drawDistillWash(ctx, tf, distillT, stitchT);
    }

    // 3. Stage 0 tailor's chalk dashed contours (blush crimson on unfilled petals in Stage 2 just like `f_30_8.jpg`!)
    this._drawChalkOutline(ctx, tf, sketchT, distillT, stitchT);

    // 4. Stage 1 falling luminous essence droplets & ripples
    if (distillT > 0 && stitchT < 0.22) {
      this._drawEssenceDroplets(ctx, tf, distillT, 1 - stitchT * 4.5);
    }

    // 5. Stage 2 lush feathered satin-stitch embroidery (~1,050 fine silk strands)
    let activeNeedleState = null;
    if (stitchT > 0.001) {
      activeNeedleState = this._drawSatinStitches(ctx, tf, stitchT);
    }

    // 6. Razor-thin long bright metallic silver sewing needle + fine curved silk thread
    this._drawNeedleAndThread(ctx, w, h, tf, sketchT, distillT, stitchT, activeNeedleState);
  }

  _drawBackgroundMotifs(ctx, w, h, stitchT) {
    const { bgPlacements } = this.model;
    const t = this.reducedMotion ? 0 : this.time;

    const pool = ctx.createRadialGradient(w * 0.54, h * 0.45, 20, w * 0.54, h * 0.45, Math.max(w, h) * 0.58);
    pool.addColorStop(0, 'rgba(34, 24, 26, 0.18)');
    pool.addColorStop(0.62, 'rgba(13, 13, 14, 0)');
    pool.addColorStop(1, 'rgba(5, 5, 6, 0.24)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < bgPlacements.length; i++) {
      const m = bgPlacements[i];
      const sprite = this.motifSprites[m.motifIdx];
      if (!sprite) continue;
      const driftX = Math.sin(t * 0.42 + m.phase) * 3.5 - this.pointerX * 5 * (0.4 + (i % 3) * 0.2);
      const driftY = Math.cos(t * 0.36 + m.phase * 1.25) * 3.5 - this.pointerY * 4.5 * (0.4 + (i % 3) * 0.2);
      const breath = 0.88 + 0.12 * Math.sin(t * 0.65 + m.phase);

      ctx.save();
      ctx.globalAlpha = m.alpha * breath;
      ctx.drawImage(
        sprite.canvas,
        m.nx * w - sprite.w * 0.5 + driftX,
        m.ny * h - sprite.h * 0.5 + driftY,
        sprite.w,
        sprite.h
      );
      ctx.restore();
    }

    // Delicate pale-gold arched loose thread in upper-left dark weave (homage to `f_30_8.jpg`!)
    if (stitchT > 0.05) {
      const goldAlpha = easeOutCubic(clamp01((stitchT - 0.05) / 0.28)) * 0.62;
      const sway = Math.sin(t * 0.7) * 2.5;
      ctx.save();
      ctx.strokeStyle = `rgba(214, 198, 124, ${goldAlpha})`;
      ctx.lineWidth = 1.15;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.24, h * 0.14);
      ctx.bezierCurveTo(
        w * 0.31,
        h * 0.22 + sway,
        w * 0.34,
        h * 0.04 - sway,
        w * 0.44,
        h * 0.06
      );
      ctx.quadraticCurveTo(w * 0.52, h * 0.08 + sway * 0.6, w * 0.55, h * 0.18);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawDistillWash(ctx, tf, distillT, stitchT) {
    const washAlpha = easeOutCubic(clamp01((distillT - 0.16) / 0.62)) * (1 - stitchT * 0.65);
    if (washAlpha <= 0.01) return;

    ctx.save();
    const petalGlow = ctx.createRadialGradient(tf.cx, tf.cy, tf.scale * 0.04, tf.cx, tf.cy, tf.scale * 0.88);
    petalGlow.addColorStop(0, `rgba(210, 38, 50, ${0.30 * washAlpha})`);
    petalGlow.addColorStop(0.55, `rgba(165, 24, 38, ${0.15 * washAlpha})`);
    petalGlow.addColorStop(1, 'rgba(130, 16, 28, 0)');
    ctx.fillStyle = petalGlow;
    ctx.beginPath();
    ctx.arc(tf.cx, tf.cy, tf.scale * 0.90, 0, Math.PI * 2);
    ctx.fill();

    for (const petal of this.model.petals) {
      ctx.beginPath();
      petal.contour.forEach((pt, idx) => {
        const sp = this._toScreen(pt, tf);
        if (idx === 0) ctx.moveTo(sp.x, sp.y);
        else ctx.lineTo(sp.x, sp.y);
      });
      ctx.closePath();
      ctx.globalAlpha = washAlpha * 0.68;
      ctx.fillStyle = petal.wash;
      ctx.fill();
    }

    const leafWash = easeOutCubic(clamp01((distillT - 0.56) / 0.44)) * (1 - stitchT * 0.65);
    if (leafWash > 0.01) {
      ctx.globalAlpha = leafWash * 0.58;
      ctx.fillStyle = 'rgba(104, 152, 74, 0.24)';
      for (const lf of this.model.leaves) {
        ctx.beginPath();
        lf.contour.forEach((pt, idx) => {
          const sp = this._toScreen(pt, tf);
          if (idx === 0) ctx.moveTo(sp.x, sp.y);
          else ctx.lineTo(sp.x, sp.y);
        });
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawChalkOutline(ctx, tf, sketchT, distillT, stitchT) {
    if (sketchT <= 0.002) return;
    const petalTint = easeOutCubic(clamp01((distillT - 0.14) / 0.52));
    const leafTint = easeOutCubic(clamp01((distillT - 0.50) / 0.42));

    const pr = Math.round(lerp(236, 224, petalTint));
    const pg = Math.round(lerp(232, 86, petalTint));
    const pb = Math.round(lerp(224, 98, petalTint));

    const lr = Math.round(lerp(232, 136, leafTint));
    const lg = Math.round(lerp(228, 178, leafTint));
    const lb = Math.round(lerp(220, 106, leafTint));

    const drawPartialPolyline = (pts, localT, strokeStyle, dash = [4.0, 3.8], width = 1.1) => {
      const t = clamp01(localT);
      if (t <= 0.001 || pts.length < 2) return null;
      const totalSegs = pts.length - 1;
      const exact = t * totalSegs;
      const whole = Math.floor(exact);
      const frac = exact - whole;

      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.setLineDash(dash);
      ctx.beginPath();
      const first = this._toScreen(pts[0], tf);
      ctx.moveTo(first.x, first.y);
      let tipPt = first;
      for (let i = 1; i <= whole && i < pts.length; i++) {
        tipPt = this._toScreen(pts[i], tf);
        ctx.lineTo(tipPt.x, tipPt.y);
      }
      if (whole < totalSegs && frac > 0.001) {
        const a = this._toScreen(pts[whole], tf);
        const b = this._toScreen(pts[whole + 1], tf);
        tipPt = { x: lerp(a.x, b.x, frac), y: lerp(a.y, b.y, frac) };
        ctx.lineTo(tipPt.x, tipPt.y);
      }
      ctx.stroke();
      ctx.restore();
      return t < 0.99 ? tipPt : null;
    };

    const currentStitchIdx = stitchT * this.model.stitches.length;
    let activeChalkTip = null;

    // Petals: stay crisply visible in crimson dashed chalk while NOT yet embroidered (just like `f_30_8.jpg`!)
    this.model.petals.forEach((petal, idx) => {
      const range = this.model.petalStitchRanges[idx];
      const petalFillFrac = range ? clamp01((currentStitchIdx - range.start) / Math.max(1, range.end - range.start)) : 0;
      const petalOpacity = lerp(0.80, 0.14, petalFillFrac);
      const col = `rgba(${pr}, ${pg}, ${pb}, ${petalOpacity})`;

      const start = idx * 0.105;
      const localT = (sketchT - start) / 0.24;
      const tip = drawPartialPolyline(petal.contour, localT, col, [4.2, 3.8], 1.12);
      if (tip) activeChalkTip = tip;

      // Delicate dashed central petal midrib vein (`f_28_5.jpg`)
      if (sketchT > start + 0.12 && petalFillFrac < 0.7) {
        const veinCol = `rgba(${pr}, ${pg}, ${pb}, ${petalOpacity * 0.65})`;
        drawPartialPolyline(petal.vein, (sketchT - start - 0.12) / 0.14, veinCol, [3.2, 4.0], 0.85);
      }
    });

    // Stem & leaves fade softly once stitched over
    const leafFillFrac = clamp01(currentStitchIdx / 215);
    const leafCol = `rgba(${lr}, ${lg}, ${lb}, ${lerp(0.76, 0.12, leafFillFrac)})`;

    const stemTip = drawPartialPolyline(this.model.stemPts, (sketchT - 0.56) / 0.24, leafCol, [4.2, 3.8], 1.18);
    if (stemTip) activeChalkTip = stemTip;

    this.model.leaves.forEach((lf, idx) => {
      const start = 0.70 + idx * 0.08;
      const tip = drawPartialPolyline(lf.contour, (sketchT - start) / 0.18, leafCol, [3.8, 3.6], 1.05);
      if (tip) activeChalkTip = tip;
      if (sketchT > start + 0.09) {
        drawPartialPolyline(lf.vein, (sketchT - start - 0.09) / 0.12, leafCol, [3.0, 3.8], 0.85);
      }
    });

    if (activeChalkTip && sketchT < 0.99) {
      ctx.save();
      const glow = ctx.createRadialGradient(
        activeChalkTip.x,
        activeChalkTip.y,
        0.5,
        activeChalkTip.x,
        activeChalkTip.y,
        8.5
      );
      glow.addColorStop(0, 'rgba(255, 250, 240, 0.92)');
      glow.addColorStop(0.45, 'rgba(240, 232, 218, 0.34)');
      glow.addColorStop(1, 'rgba(240, 232, 218, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(activeChalkTip.x, activeChalkTip.y, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawEssenceDroplets(ctx, tf, distillT, fadeAlpha) {
    if (fadeAlpha <= 0.01) return;

    const drops = [
      {
        startT: 0.0,
        impactT: 0.26,
        target: { x: 0.0, y: -0.02 },
        ringColor: '170, 224, 126',
        ringColor2: '226, 68, 78',
      },
      {
        startT: 0.28,
        impactT: 0.54,
        target: { x: 0.24, y: -0.22 },
        ringColor: '234, 92, 98',
        ringColor2: '188, 228, 138',
      },
      {
        startT: 0.56,
        impactT: 0.80,
        target: { x: -0.44, y: 0.72 },
        ringColor: '154, 212, 114',
        ringColor2: '214, 236, 174',
      },
    ];

    ctx.save();
    for (const d of drops) {
      const targetPt = this._toScreen(d.target, tf);
      const fallStartY = targetPt.y - tf.scale * 0.85;

      if (distillT >= d.startT && distillT < d.impactT) {
        const u = clamp01((distillT - d.startT) / (d.impactT - d.startT));
        const easeFall = u * u * (0.4 + 0.6 * u);
        const dy = lerp(fallStartY, targetPt.y, easeFall);
        const dx = targetPt.x;
        const r = tf.scale * 0.045 * (0.85 + 0.25 * u);

        const halo = ctx.createRadialGradient(dx, dy, r * 0.2, dx, dy, r * 3.4);
        halo.addColorStop(0, `rgba(218, 255, 174, ${0.78 * fadeAlpha})`);
        halo.addColorStop(0.4, `rgba(142, 212, 108, ${0.34 * fadeAlpha})`);
        halo.addColorStop(1, 'rgba(110, 180, 90, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(dx, dy, r * 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(dx, dy - r * 1.95);
        ctx.bezierCurveTo(dx + r * 0.95, dy - r * 0.4, dx + r * 1.05, dy + r * 0.75, dx, dy + r * 1.0);
        ctx.bezierCurveTo(dx - r * 1.05, dy + r * 0.75, dx - r * 0.95, dy - r * 0.4, dx, dy - r * 1.95);
        ctx.closePath();
        const dropGrad = ctx.createRadialGradient(dx - r * 0.2, dy - r * 0.1, r * 0.1, dx, dy + r * 0.1, r * 1.3);
        dropGrad.addColorStop(0, `rgba(248, 255, 224, ${0.98 * fadeAlpha})`);
        dropGrad.addColorStop(0.55, `rgba(182, 232, 128, ${0.92 * fadeAlpha})`);
        dropGrad.addColorStop(1, `rgba(98, 168, 76, ${0.85 * fadeAlpha})`);
        ctx.fillStyle = dropGrad;
        ctx.fill();
      }

      if (distillT >= d.impactT) {
        const after = clamp01((distillT - d.impactT) / 0.44);
        if (after < 1) {
          for (let ring = 0; ring < 2; ring++) {
            const rt = clamp01(after - ring * 0.16);
            if (rt <= 0) continue;
            const radius = tf.scale * (0.06 + easeOutCubic(rt) * (0.56 + ring * 0.18));
            const alpha = (1 - rt) * (1 - rt) * 0.70 * fadeAlpha;
            ctx.strokeStyle = `rgba(${ring === 0 ? d.ringColor : d.ringColor2}, ${alpha})`;
            ctx.lineWidth = 1.3 - rt * 0.65;
            ctx.beginPath();
            ctx.arc(targetPt.x, targetPt.y, radius, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
    }
    ctx.restore();
  }

  _drawSatinStitches(ctx, tf, stitchT) {
    const { stitches, pollenDots } = this.model;
    const total = stitches.length;
    const exactCount = stitchT * total;
    const whole = Math.min(total, Math.floor(exactCount));
    const frac = exactCount - whole;
    const scaleFactor = Math.max(0.75, tf.scale / 205);

    ctx.save();
    ctx.lineCap = 'round';

    for (let i = 0; i < whole; i++) {
      const st = stitches[i];
      const p0 = this._toScreen({ x: st.x0, y: st.y0 }, tf);
      const p1 = this._toScreen({ x: st.x1, y: st.y1 }, tf);

      // Soft dark bed shadow beneath silk strand for velvety layered relief
      ctx.strokeStyle = 'rgba(7, 2, 4, 0.28)';
      ctx.lineWidth = st.width * scaleFactor * 1.2;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y + 0.75);
      ctx.lineTo(p1.x, p1.y + 0.75);
      ctx.stroke();

      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.width * scaleFactor;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();

      // Delicate silk specular ridge on every 4th strand
      if (i % 4 === 0) {
        ctx.strokeStyle = 'rgba(255, 238, 236, 0.13)';
        ctx.lineWidth = Math.max(0.45, st.width * scaleFactor * 0.30);
        ctx.beginPath();
        ctx.moveTo(lerp(p0.x, p1.x, 0.24), lerp(p0.y, p1.y, 0.24) - 0.25);
        ctx.lineTo(lerp(p0.x, p1.x, 0.74), lerp(p0.y, p1.y, 0.74) - 0.25);
        ctx.stroke();
      }
    }

    let needleAnchor = null;
    if (whole < total) {
      const st = stitches[whole];
      const p0 = this._toScreen({ x: st.x0, y: st.y0 }, tf);
      const p1 = this._toScreen({ x: st.x1, y: st.y1 }, tf);
      const cur = { x: lerp(p0.x, p1.x, frac), y: lerp(p0.y, p1.y, frac) };
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.width * scaleFactor * 1.06;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(cur.x, cur.y);
      ctx.stroke();
      needleAnchor = {
        anchor: cur,
        entry: p0,
        target: p1,
        frac,
        group: st.group,
        petalIdx: st.petalIdx,
      };
    }

    if (stitchT > 0.92) {
      const knotAlpha = clamp01((stitchT - 0.92) / 0.08);
      for (const dot of pollenDots) {
        const sp = this._toScreen(dot, tf);
        const r = Math.max(1.8, dot.r * tf.scale) * knotAlpha;
        ctx.fillStyle = 'rgba(18, 5, 7, 0.45)';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y + 0.9, r * 1.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = dot.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
    return needleAnchor;
  }

  /**
   * Razor-thin, long, bright metallic silver sewing needle + fine curved silk thread (`f_28_5.jpg` & `f_30_8.jpg`).
   */
  _drawNeedleAndThread(ctx, w, h, tf, sketchT, distillT, stitchT, activeNeedleState) {
    const needleLen = Math.min(w * 0.34, h * 0.36);
    const t = this.reducedMotion ? 0 : this.time;

    let tipX, tipY, angle, threadStartX, threadStartY, threadColor;

    if (stitchT <= 0.001) {
      // Stages 0 & 1: Long slender gleaming silver needle poised top-left pointing down-right (`f_28_5.jpg`)
      const breathe = Math.sin(t * 1.25) * 2.4;
      tipX = w * 0.25 + breathe * 0.5;
      tipY = h * 0.28 + breathe;
      angle = 0.41 + Math.sin(t * 0.75) * 0.015;
      threadStartX = -16;
      threadStartY = h * 0.36;
      threadColor = '#c93848';
    } else if (stitchT < 0.995 && activeNeedleState) {
      // Stage 2 active stitching: long silver needle sweeping gracefully from left across the bloom (`f_30_8.jpg`!)
      const { anchor, entry, frac, group, petalIdx } = activeNeedleState;
      const plunge = Math.sin(frac * Math.PI) * 12;
      // Needle approaches from the left side at an elegant ~22° downward angle like `f_30_8.jpg`
      angle = 0.34 + Math.sin(frac * Math.PI * 2) * 0.08;
      tipX = anchor.x + Math.cos(angle) * (4 - plunge * 0.45);
      tipY = anchor.y + Math.sin(angle) * (4 - plunge * 0.45);
      threadStartX = entry.x;
      threadStartY = entry.y;
      threadColor =
        group === 'stem' || group === 'leaf'
          ? '#79a156'
          : petalIdx >= 3
            ? '#d98c9a'
            : '#d64454';
    } else {
      // Completed embroidered bloom: gleaming razor-thin silver needle poised elegantly across lower-left (`f_30_8.jpg`!)
      const rest = this._toScreen({ x: 0.04, y: 0.16 }, tf);
      const shimmer = Math.sin(t * 1.05) * 1.8;
      tipX = rest.x + shimmer * 0.4;
      tipY = rest.y + shimmer * 0.25;
      angle = 0.35;
      const anchorPt = this._toScreen({ x: 0.14, y: 0.20 }, tf);
      threadStartX = anchorPt.x;
      threadStartY = anchorPt.y;
      threadColor = '#d87d8d';
    }

    const eyeX = tipX - Math.cos(angle) * needleLen;
    const eyeY = tipY - Math.sin(angle) * needleLen;

    // 1. Fine gossamer catenary silk thread sweeping gracefully under the needle (`f_30_8.jpg`)
    ctx.save();
    const midX = (eyeX + threadStartX) * 0.5;
    const midY = (eyeY + threadStartY) * 0.5;
    const dist = Math.hypot(eyeX - threadStartX, eyeY - threadStartY);
    const sag = Math.min(78, 28 + dist * 0.26) + Math.sin(t * 2.2) * 3.5;

    const cp1x = lerp(eyeX, midX, 0.48) + Math.sin(angle) * 18;
    const cp1y = lerp(eyeY, midY, 0.48) + sag * 0.92;
    const cp2x = lerp(midX, threadStartX, 0.65);
    const cp2y = lerp(midY, threadStartY, 0.65) + sag * 0.48;

    ctx.strokeStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(eyeX, eyeY + 1.6);
    ctx.bezierCurveTo(cp1x, cp1y + 2.4, cp2x, cp2y + 2.4, threadStartX, threadStartY + 1.6);
    ctx.stroke();

    ctx.strokeStyle = threadColor;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(eyeX, eyeY);
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, threadStartX, threadStartY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 224, 228, 0.36)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(eyeX, eyeY - 0.4);
    ctx.bezierCurveTo(cp1x, cp1y - 0.5, cp2x, cp2y - 0.5, threadStartX, threadStartY - 0.4);
    ctx.stroke();
    ctx.restore();

    // 2. Razor-thin, long, bright metallic silver sewing needle (`f_28_5.jpg` & `f_30_8.jpg`)
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(angle);

    // Subtle soft cast shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.40)';
    ctx.beginPath();
    ctx.moveTo(1, 2.8);
    ctx.lineTo(-needleLen, 1.4);
    ctx.lineTo(-needleLen, 4.2);
    ctx.closePath();
    ctx.fill();

    // Ultra-slender gleaming brushed-steel silhouette
    const shaftGrad = ctx.createLinearGradient(0, -1.6, 0, 1.6);
    shaftGrad.addColorStop(0, '#ffffff');
    shaftGrad.addColorStop(0.38, '#f0f3f7');
    shaftGrad.addColorStop(0.75, '#a8b0ba');
    shaftGrad.addColorStop(1, '#585f6a');

    ctx.fillStyle = shaftGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-needleLen * 0.22, -0.95);
    ctx.lineTo(-needleLen * 0.92, -1.55);
    ctx.quadraticCurveTo(-needleLen * 1.02, -1.4, -needleLen * 1.04, 0);
    ctx.quadraticCurveTo(-needleLen * 1.02, 1.4, -needleLen * 0.92, 1.55);
    ctx.lineTo(-needleLen * 0.22, 0.95);
    ctx.closePath();
    ctx.fill();

    // Pure white razor specular edge
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-2, -0.2);
    ctx.lineTo(-needleLen * 0.9, -0.95);
    ctx.stroke();

    // Fine elongated eye near back end
    ctx.fillStyle = '#111215';
    ctx.beginPath();
    ctx.ellipse(-needleLen * 0.93, 0, needleLen * 0.036, 0.62, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = threadColor;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-needleLen * 0.95, -0.4);
    ctx.lineTo(-needleLen * 0.91, 0.65);
    ctx.stroke();

    ctx.restore();
  }

  dispose() {
    this.disposed = true;
    this.isActive = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.canvas.removeEventListener('pointermove', this._onPointerMove);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
  }
}

export default AtelierCanvas;
