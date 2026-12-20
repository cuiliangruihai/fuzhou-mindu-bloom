/**
 * ClothTransitions.js (V2 Cinema Edition)
 * The 3 signature physical textile transitions for 《闽都窨韵 · MINDU & BLOOM》:
 *
 *  1. `UnravelCurtainTransition` (f_02_3.jpg):
 *     Rises the ACTUAL Hero woven portrait (`setHeroImage(img)`) upward while 420+
 *     crisp jet-black/charcoal warp threads (`1.2–3px` wide, organically staggered
 *     lengths dangling `25–250px` with micro tension jitter) hang straight down over
 *     the live warm-linen Collection stage underneath.
 *  2. `TornLinenWipe` (f_19_6.jpg & 00:32–00:35):
 *     - `mode: 'peel'` (continuous scroll): physically tears & drags full-bleed dark
 *       charcoal (`#0e0e10`) or warm linen (`#f3ede2`) cloth leftward (`x = W * (1 - p)`)
 *       with a high-detail ragged vertical deckle edge, soft folded-cloth drop shadow,
 *       and tone-matched protruding frayed fibers.
 *     - `play()` (story switch): sweeps a torn raw-linen sheet cleanly across behind
 *       the 3D vessel (firing `onMidpoint` while fully covered, then peeling off).
 *  3. `RedStitchSeamTransition` (f_40_2.jpg):
 *     Vivid crimson dashed running-stitch hem (`#c92228`) zipping across with a glinting
 *     needle and rising cleanly upward along `seamY` with a rich downward fabric shadow
 *     (leaving live Botanicals above & live Journal below unobscured in overlay mode,
 *     and working equally cleanly in horizontal strip mode `height <= 160px`).
 */

import {
  createBackdropBuffer,
  createSeededRandom,
  fbm1D,
  getLinenWeaveTile,
} from './CrossStitchEngine.js';

// ---------------------------------------------------------------------------
// Shared Helpers
// ---------------------------------------------------------------------------
function clamp01(v) {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function isDarkHex(color) {
  const s = String(color || '').trim().toLowerCase();
  if (s === 'charcoal' || s === 'dark' || s === 'crimson' || s === 'forest' || s === 'indigo') {
    return true;
  }
  if (!s.startsWith('#')) return false;
  let h = s.slice(1);
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return false;
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}

function resolveCanvas(canvasOrOpts) {
  if (canvasOrOpts instanceof HTMLCanvasElement) {
    return { canvas: canvasOrOpts, reducedMotion: false, heroImage: null };
  }
  const opts = canvasOrOpts || {};
  return {
    canvas: opts.canvas || null,
    reducedMotion: Boolean(opts.reducedMotion),
    heroImage: opts.heroImage || null,
  };
}

function syncCanvasSize(canvas) {
  if (!canvas) return { width: 0, height: 0, dpr: 1 };
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width || window.innerWidth));
  const height = Math.max(1, Math.round(rect.height || window.innerHeight));
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  const targetW = Math.round(width * dpr);
  const targetH = Math.round(height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  return { width, height, dpr };
}

/**
 * Draw an image with exact CSS `object-fit: cover; object-position: center` alignment,
 * shifted vertically by `offsetY` CSS pixels.
 */
function drawImageCover(ctx, img, w, h, offsetY = 0) {
  const iw = img.naturalWidth || img.videoWidth || img.width || 0;
  const ih = img.naturalHeight || img.videoHeight || img.height || 0;
  if (iw <= 0 || ih <= 0) return false;

  const imgRatio = iw / ih;
  const boxRatio = w / h;
  let dw, dh, dx, dy;

  if (imgRatio > boxRatio) {
    dh = h;
    dw = h * imgRatio;
    dx = (w - dw) * 0.5;
    dy = offsetY;
  } else {
    dw = w;
    dh = w / imgRatio;
    dx = 0;
    dy = (h - dh) * 0.5 + offsetY;
  }

  ctx.drawImage(img, dx, dy, dw, dh);
  return true;
}

// ===========================================================================
// 1. UnravelCurtainTransition (f_02_3.jpg — Live Portrait Unraveling Curtain!)
// ===========================================================================
export class UnravelCurtainTransition {
  /**
   * @param {{ canvas: HTMLCanvasElement, heroImage?: HTMLImageElement|HTMLCanvasElement|string, reducedMotion?: boolean }} opts
   */
  constructor(opts = {}) {
    const resolved = resolveCanvas(opts);
    this.canvas = resolved.canvas;
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.reducedMotion = resolved.reducedMotion;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.progress = 0;
    this.threads = [];
    this.darkLinenBuffer = null;
    this.heroImage = null;

    this._rafId = null;
    this._playing = false;
    this._disposed = false;
    this._onResize = this.resize.bind(this);

    if (resolved.heroImage) {
      this.setHeroImage(resolved.heroImage);
    }

    this.resize();
    window.addEventListener('resize', this._onResize, { passive: true });
  }

  /**
   * Provide the actual Hero woven portrait (`HTMLImageElement`, `HTMLCanvasElement`,
   * `ImageBitmap`, or image URL string) so the unraveling curtain lifts the real
   * portrait seamlessly upward with dangling black warp threads (f_02_3.jpg).
   */
  setHeroImage(imgOrUrl) {
    if (this._disposed) return;
    if (!imgOrUrl) {
      this.heroImage = null;
      return;
    }
    if (typeof imgOrUrl === 'string') {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (this._disposed) return;
        this.heroImage = img;
        if (this.progress > 0.002 && this.progress < 0.998) {
          this._renderFrame(this.progress, 1);
        }
      };
      img.src = imgOrUrl;
      return;
    }
    this.heroImage = imgOrUrl;
    if (this.progress > 0.002 && this.progress < 0.998) {
      this._renderFrame(this.progress, 1);
    }
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
  }

  resize() {
    if (this._disposed || !this.canvas || !this.ctx) return;
    const { width, height, dpr } = syncCanvasSize(this.canvas);
    const changed = width !== this.width || height !== this.height || dpr !== this.dpr;
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (changed || this.threads.length === 0) {
      this._buildThreads();
      this.darkLinenBuffer = createBackdropBuffer(
        this.width,
        this.height,
        'charcoal',
        7,
        this.dpr,
        { vignette: true, glowX: 0.68, glowY: 0.45 }
      );
      if (this.progress > 0.002 && this.progress < 0.998) {
        this._renderFrame(this.progress, 1);
      }
    }
  }

  _buildThreads() {
    const rand = createSeededRandom(20263);
    const threads = [];
    // Target ~400–500 crisp vertical warp strands across desktop width (matching f_02_3.jpg!)
    const targetCount = Math.max(260, Math.min(540, Math.round(this.width / 3.15)));
    const stride = this.width / targetCount;

    for (let i = 0; i < targetCount; i++) {
      const jitterX = (rand() - 0.5) * stride * 0.65;
      const x = i * stride + jitterX;
      const nx = clamp01(x / Math.max(1, this.width));

      // Authentic f_02_3.jpg distribution: dense crisp fine black threads + clusters of
      // dramatically long dangling warp tails (`40px` to `245px` below rising hemline!)
      const w = 1.2 + Math.pow(rand(), 1.35) * 1.9;
      const clusterWave = fbm1D(nx * 14.0, 3, 53) * 0.5 + 0.5;
      const roll = rand();

      let hangLength;
      if (roll > 0.87) {
        // Dramatic sparse long silk warp tails dangling far down over warm linen
        hangLength = 155 + Math.pow(rand(), 1.2) * 105 + clusterWave * 28;
      } else if (roll > 0.46) {
        // Organic mid-length comb fringe
        hangLength = 58 + rand() * 88 + clusterWave * 24;
      } else {
        // Tight short frayed edge teeth right below hemline
        hangLength = 16 + rand() * 44;
      }

      // Predominantly deep jet-black & dark ink-charcoal warp threads matching f_02_3.jpg,
      // with subtle charcoal-indigo / warm-ebony tonal richness (zero garish rainbow stripes)
      const shade = Math.floor(10 + rand() * 22);
      const blueTint = rand() > 0.6 ? 5 : 1;
      const color = `rgb(${shade}, ${shade + 1}, ${shade + blueTint})`;

      threads.push({
        x,
        width: w,
        color,
        hangLength,
        lag: rand() * 0.11 + clusterWave * 0.04,
        jitterPhase: rand() * Math.PI * 2,
        jitterAmp: 0.45 + rand() * 1.45,
        tensionFreq: 8 + rand() * 12,
      });
    }

    this.threads = threads;
  }

  /**
   * Drive portrait-unraveling curtain directly from scroll progress `0..1`.
   * Clears completely at `p <= 0.002` or `p >= 0.998`.
   */
  setProgress(p, opts = null) {
    if (this._disposed || !this.ctx) return;
    const clamped = clamp01(Number(p) || 0);
    this.progress = clamped;

    const forceFullAtZero = Boolean(opts?.coverAtZero);
    if ((!forceFullAtZero && clamped <= 0.002) || clamped >= 0.998) {
      this.ctx.clearRect(0, 0, this.width, this.height);
      return;
    }

    this._renderFrame(clamped, opts?.opacity ?? 1);
  }

  /**
   * Programmatically play the Hero -> Collection portrait unravel curtain.
   */
  play({ duration = 1100, onMidpoint, onComplete } = {}) {
    if (this._disposed) return Promise.resolve();
    this._cancelPlay();

    if (this.reducedMotion || !this.ctx) {
      onMidpoint?.();
      this.setProgress(1);
      onComplete?.();
      return Promise.resolve();
    }

    this.resize();
    this._playing = true;
    const totalMs = Math.max(240, duration);
    const lockRatio = 0.14;
    let midpointFired = false;
    const startTime = performance.now();

    return new Promise((resolve) => {
      const step = (now) => {
        if (!this._playing || this._disposed) {
          resolve();
          return;
        }
        const rawT = clamp01((now - startTime) / totalMs);

        if (rawT < lockRatio) {
          const fade = easeOutCubic(rawT / lockRatio);
          this._renderFrame(0.012 * fade, fade);
        } else {
          if (!midpointFired) {
            midpointFired = true;
            onMidpoint?.();
          }
          const liftT = clamp01((rawT - lockRatio) / (1 - lockRatio));
          const p = 0.012 + 0.988 * easeInOutCubic(liftT);
          this.progress = p;
          this._renderFrame(p, 1);
        }

        if (rawT >= 1) {
          this._playing = false;
          this._rafId = null;
          this.progress = 1;
          this.ctx.clearRect(0, 0, this.width, this.height);
          onComplete?.();
          resolve();
          return;
        }

        this._rafId = requestAnimationFrame(step);
      };

      this._rafId = requestAnimationFrame(step);
    });
  }

  _renderFrame(p, opacity = 1) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    if (opacity <= 0.005) return;

    ctx.save();
    ctx.globalAlpha = opacity;

    // Hemline travels from bottom (H) past top (-270) so even longest 250px warp threads
    // pull completely clean past y = 0 by p = 0.998!
    const maxTail = 265;
    const travelDist = h + maxTail;
    const hemY = h - p * travelDist;
    const portraitShiftY = -p * travelDist;

    // Scale fringe opening smoothly as curtain starts detaching from bottom edge
    const fringeOpen = Math.min(1, p * 5.5);

    // 1. Draw 420+ dangling vertical black warp threads FIRST (anchored inside curtain hem)
    // so every single strand hangs naturally directly out of the rising Hero portrait!
    ctx.lineCap = 'round';
    for (let i = 0; i < this.threads.length; i++) {
      const th = this.threads[i];
      const localP = clamp01((p - th.lag * 0.42) / (1 - th.lag * 0.32));
      const localHem = h - localP * travelDist;
      const curLen = th.hangLength * (0.28 + 0.72 * fringeOpen);
      const yEnd = localHem + curLen;

      if (yEnd <= 0) continue;

      // Anchor thread root ~28px inside solid rising cloth so zero seam gap ever appears
      const yStart = Math.max(0, Math.min(localHem, hemY) - 28);
      const clampedEnd = Math.min(h + 2, yEnd);
      if (clampedEnd <= yStart) continue;

      // Subtle delicate tension jitter along loose dangling thread tips
      const tipJitter =
        Math.sin(p * th.tensionFreq + th.jitterPhase) * th.jitterAmp * fringeOpen;

      // Faint realistic thread shadow onto warm linen underneath
      ctx.strokeStyle = 'rgba(18, 15, 12, 0.17)';
      ctx.lineWidth = th.width + 0.7;
      ctx.beginPath();
      ctx.moveTo(th.x + 1.0, yStart);
      ctx.quadraticCurveTo(
        th.x + 1.0 + tipJitter * 0.4,
        (yStart + clampedEnd) * 0.58,
        th.x + 1.0 + tipJitter,
        clampedEnd
      );
      ctx.stroke();

      // Main razor-sharp jet-black silk warp thread
      ctx.strokeStyle = th.color;
      ctx.lineWidth = th.width;
      ctx.beginPath();
      ctx.moveTo(th.x, yStart);
      ctx.quadraticCurveTo(
        th.x + tipJitter * 0.4,
        (yStart + clampedEnd) * 0.58,
        th.x + tipJitter,
        clampedEnd
      );
      ctx.stroke();
    }

    // 2. Draw the rising Hero woven portrait (or charcoal woven cloth fallback) ON TOP of thread roots!
    if (hemY > -36) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);

      // Subtle authentic woven-cloth ragged hemline matching f_02_3.jpg (nearly horizontal with organic ripple)
      const stepX = Math.max(6, Math.round(w / 120));
      for (let x = w; x >= 0; x -= stepX) {
        const nx = x / Math.max(1, w);
        const ripple =
          fbm1D(nx * 11.5, 3, 29) * 14 +
          fbm1D(nx * 46.0, 2, 91) * 4.5;
        const edgeY = Math.max(-8, hemY + ripple);
        ctx.lineTo(x, edgeY);
      }
      ctx.closePath();
      ctx.clip();

      // Deep dark woven backing ensures crisp rich shadows
      if (this.darkLinenBuffer) {
        ctx.drawImage(this.darkLinenBuffer, 0, 0, w, h);
      } else {
        ctx.fillStyle = '#0b0b0d';
        ctx.fillRect(0, 0, w, Math.max(0, hemY + 24));
      }

      // Draw actual Hero woven embroidered portrait rising upward with curtain!
      if (this.heroImage && (this.heroImage.complete !== false)) {
        drawImageCover(ctx, this.heroImage, w, h, portraitShiftY);
      }

      // Subtle frayed horizontal weft highlight along bottom edge of rising cloth
      ctx.strokeStyle = 'rgba(220, 212, 198, 0.10)';
      ctx.lineWidth = 1;
      for (let r = 0; r < 3; r++) {
        const wy = hemY - 3 - r * 5;
        if (wy < 0) continue;
        ctx.beginPath();
        ctx.moveTo(0, wy);
        ctx.lineTo(w, wy);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  _cancelPlay() {
    this._playing = false;
    if (this._rafId != null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this._cancelPlay();
    window.removeEventListener('resize', this._onResize);
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
    this.darkLinenBuffer = null;
    this.heroImage = null;
    this.threads = [];
  }

  destroy() {
    this.dispose();
  }
}

// ===========================================================================
// 2. TornLinenWipe (f_19_6.jpg & 00:32–00:35 Torn-Cloth Peel & Story Switch)
// ===========================================================================
export class TornLinenWipe {
  /**
   * @param {{ canvas: HTMLCanvasElement, reducedMotion?: boolean }} opts
   */
  constructor(opts = {}) {
    const resolved = resolveCanvas(opts);
    this.canvas = resolved.canvas;
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.reducedMotion = resolved.reducedMotion;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.progress = 0;
    this.lastOpts = { mode: 'wipe', direction: 'left-to-right', fillColor: '#f3ede2' };

    this.warmLinenBuffer = null;
    this.darkLinenBuffer = null;
    this.tearProfile = [];
    this.frayThreads = [];

    this._rafId = null;
    this._playing = false;
    this._disposed = false;
    this._onResize = this.resize.bind(this);

    this.resize();
    window.addEventListener('resize', this._onResize, { passive: true });
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
  }

  resize() {
    if (this._disposed || !this.canvas || !this.ctx) return;
    const { width, height, dpr } = syncCanvasSize(this.canvas);
    const changed = width !== this.width || height !== this.height || dpr !== this.dpr;
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (changed || this.tearProfile.length === 0) {
      this._buildTearGeometry();
      this.warmLinenBuffer = createBackdropBuffer(
        this.width,
        this.height,
        'warm',
        7,
        this.dpr,
        { vignette: true, glowX: 0.5, glowY: 0.5 }
      );
      this.darkLinenBuffer = createBackdropBuffer(
        this.width,
        this.height,
        'charcoal',
        7,
        this.dpr,
        { vignette: true, glowX: 0.45, glowY: 0.5 }
      );
      if (this.progress > 0.002 && this.progress < 0.998) {
        this._renderWipe(this.progress, this.lastOpts);
      }
    }
  }

  _buildTearGeometry() {
    const samples = Math.max(150, Math.ceil(this.height / 2.5));
    const profile = [];
    for (let i = 0; i <= samples; i++) {
      const y = (i / samples) * this.height;
      const ny = y / Math.max(1, this.height);
      // High-detail multi-octave organic torn-linen deckle profile (matching 00:20 & 00:32–00:35)
      const coarse = fbm1D(ny * 4.8, 3, 131) * 34;
      const medium = fbm1D(ny * 18.5, 3, 277) * 15;
      const fine = fbm1D(ny * 68.0, 2, 509) * 5.2;
      const micro = fbm1D(ny * 150.0, 2, 919) * 2.2;
      const deckleExtra = Math.abs(fbm1D(ny * 36.0, 2, 733)) * 11 + 3.5;
      profile.push({
        y,
        offset: coarse + medium + fine + micro,
        deckle: deckleExtra,
      });
    }
    this.tearProfile = profile;

    // Delicate protruding loose warp/weft frayed fibers along the vertical tear
    const rand = createSeededRandom(31415);
    const frays = [];
    const frayCount = Math.max(72, Math.round(this.height / 7.5));
    for (let i = 0; i < frayCount; i++) {
      const idx = Math.min(profile.length - 1, Math.floor(rand() * profile.length));
      const pt = profile[idx];
      frays.push({
        y: pt.y,
        baseOffset: pt.offset,
        length: 6 + Math.pow(rand(), 1.35) * 26,
        droop: (rand() - 0.34) * 9.5,
        thickness: 0.55 + rand() * 0.85,
        alpha: 0.44 + rand() * 0.44,
        light: rand() > 0.36,
      });
    }
    this.frayThreads = frays;
  }

  /**
   * Continuous scroll-driven torn-cloth wipe OR curtain peel (`0..1`).
   *
   * - `mode: 'peel'` (V2 Atelier -> Botanicals cinema peel):
   *   Renders full-bleed dark charcoal (`#0e0e10`) or warm linen (`#f3ede2`) cloth
   *   being physically torn & dragged leftward (`edgeX = W * (1 - p)`), exposing the
   *   live scene underneath on the right! (Pass `direction: 'left-to-right'` with
   *   `peelRight: true` to drag rightward instead.)
   * - `mode: 'wipe'` (default V1-compatible sweep):
   *   Sweeps cloth across according to `direction`.
   */
  setProgress(
    p,
    { mode = 'wipe', direction = 'left-to-right', fillColor = '#f3ede2', peelRight = false } = {}
  ) {
    if (this._disposed || !this.ctx) return;
    const clamped = clamp01(Number(p) || 0);
    this.progress = clamped;
    this.lastOpts = { mode, direction, fillColor, peelRight };

    if (clamped <= 0.002 || clamped >= 0.998) {
      this.ctx.clearRect(0, 0, this.width, this.height);
      return;
    }

    if (mode === 'peel') {
      this._renderWipe(clamped, {
        direction: peelRight ? 'right-to-left' : 'left-to-right',
        fillColor,
        phase: 'reveal',
      });
    } else {
      this._renderWipe(clamped, {
        direction,
        fillColor,
        phase: 'cover',
      });
    }
  }

  /**
   * Programmatic story-switch torn raw-linen sweep (`play()`):
   *  - Phase 1 (0..46%): Torn raw linen sweeps in covering the stage behind 3D vessel
   *  - Midpoint (48%): Fires `onMidpoint()` while 100% covered
   *  - Phase 2 (50..100%): Trailing torn edge peels away unveiling the next dyed story!
   */
  play({
    duration = 900,
    direction = 'left-to-right',
    fillColor = '#f3ede2',
    onMidpoint,
    onComplete,
  } = {}) {
    if (this._disposed) return Promise.resolve();
    this._cancelPlay();

    if (this.reducedMotion || !this.ctx) {
      onMidpoint?.();
      this.setProgress(0);
      onComplete?.();
      return Promise.resolve();
    }

    this.resize();
    this._playing = true;
    const totalMs = Math.max(260, duration);
    let midpointFired = false;
    const startTime = performance.now();

    return new Promise((resolve) => {
      const step = (now) => {
        if (!this._playing || this._disposed) {
          resolve();
          return;
        }
        const t = clamp01((now - startTime) / totalMs);

        if (t < 0.45) {
          const pIn = easeInOutCubic(t / 0.45);
          this._renderWipe(pIn, { direction, fillColor, phase: 'cover' });
        } else if (t < 0.52) {
          if (!midpointFired) {
            midpointFired = true;
            onMidpoint?.();
          }
          this._fillFullCloth(fillColor);
        } else {
          if (!midpointFired) {
            midpointFired = true;
            onMidpoint?.();
          }
          const pOut = easeInOutCubic((t - 0.52) / 0.48);
          this._renderWipe(pOut, { direction, fillColor, phase: 'reveal' });
        }

        if (t >= 1) {
          this._playing = false;
          this._rafId = null;
          this.progress = 0;
          this.ctx.clearRect(0, 0, this.width, this.height);
          onComplete?.();
          resolve();
          return;
        }

        this._rafId = requestAnimationFrame(step);
      };

      this._rafId = requestAnimationFrame(step);
    });
  }

  _fillFullCloth(fillColor) {
    const ctx = this.ctx;
    const key = String(fillColor || '#f3ede2').trim().toLowerCase();
    if ((key === '#f3ede2' || key === 'warm') && this.warmLinenBuffer) {
      ctx.drawImage(this.warmLinenBuffer, 0, 0, this.width, this.height);
      return;
    }
    if (
      (key === '#0e0e10' || key === '#0d0d0f' || key === '#0b0b0d' || key === 'charcoal') &&
      this.darkLinenBuffer
    ) {
      ctx.drawImage(this.darkLinenBuffer, 0, 0, this.width, this.height);
      return;
    }
    ctx.fillStyle = fillColor || '#f3ede2';
    ctx.fillRect(0, 0, this.width, this.height);
    this._overlaySubtleWeave(ctx, fillColor);
  }

  _overlaySubtleWeave(ctx, fillColor) {
    const dark = isDarkHex(fillColor);
    const tile = getLinenWeaveTile(dark ? 'charcoal' : 'warm', 7, this.dpr);
    ctx.save();
    ctx.globalAlpha = dark ? 0.36 : 0.25;
    for (let y = 0; y < this.height; y += tile.tileLogical) {
      for (let x = 0; x < this.width; x += tile.tileLogical) {
        ctx.drawImage(tile.canvas, x, y, tile.tileLogical, tile.tileLogical);
      }
    }
    ctx.restore();
  }

  _renderWipe(p, { direction = 'left-to-right', fillColor = '#f3ede2', phase = 'cover' } = {}) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    const pad = 78;
    const isLTR = direction !== 'right-to-left';
    const dark = isDarkHex(fillColor);

    let edgeX;
    let clothOnLeft;
    if (phase === 'cover') {
      if (isLTR) {
        edgeX = -pad + p * (w + pad * 2);
        clothOnLeft = true;
      } else {
        edgeX = w + pad - p * (w + pad * 2);
        clothOnLeft = false;
      }
    } else {
      // Peel / Reveal phase: drags cloth cleanly leftward (`x = W * (1 - p)`) when isLTR!
      if (isLTR) {
        edgeX = w + pad - p * (w + pad * 2);
        clothOnLeft = true;
      } else {
        edgeX = -pad + p * (w + pad * 2);
        clothOnLeft = false;
      }
    }

    const outDir = clothOnLeft ? 1 : -1;
    const profile = this.tearProfile;

    const traceClothPolygon = (extraOut = 0, useDeckle = false) => {
      ctx.beginPath();
      if (clothOnLeft) {
        ctx.moveTo(-12, -12);
        for (let i = 0; i < profile.length; i++) {
          const pt = profile[i];
          const x = edgeX + pt.offset + outDir * (extraOut + (useDeckle ? pt.deckle : 0));
          ctx.lineTo(x, pt.y);
        }
        ctx.lineTo(-12, h + 12);
      } else {
        ctx.moveTo(w + 12, -12);
        for (let i = 0; i < profile.length; i++) {
          const pt = profile[i];
          const x = edgeX + pt.offset + outDir * (extraOut + (useDeckle ? pt.deckle : 0));
          ctx.lineTo(x, pt.y);
        }
        ctx.lineTo(w + 12, h + 12);
      }
      ctx.closePath();
    };

    // 1. Soft physical cast shadow falling onto live section beneath the peeling cloth
    ctx.save();
    traceClothPolygon(4, true);
    ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.56)' : 'rgba(10, 8, 6, 0.48)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetX = outDir * 11;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = dark ? 'rgba(6, 5, 6, 0.52)' : 'rgba(18, 14, 10, 0.42)';
    ctx.fill();
    ctx.restore();

    // 2. Tone-matched torn fiber deckle border (dark grey-taupe cotton for charcoal cloth,
    // raw pale ivory cotton for warm linen!)
    ctx.save();
    traceClothPolygon(1.6, true);
    ctx.fillStyle = dark ? 'rgba(48, 45, 48, 0.86)' : 'rgba(251, 247, 239, 0.88)';
    ctx.fill();
    ctx.restore();

    // 3. Main clipped woven linen cloth + soft folded-cloth shading near the torn edge
    ctx.save();
    traceClothPolygon(0, false);
    ctx.clip();

    this._fillFullCloth(fillColor);

    const foldGrad = ctx.createLinearGradient(
      edgeX - outDir * 56,
      0,
      edgeX + outDir * 18,
      0
    );
    if (dark) {
      foldGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      foldGrad.addColorStop(0.62, 'rgba(0, 0, 0, 0.34)');
      foldGrad.addColorStop(0.88, 'rgba(130, 124, 118, 0.14)');
      foldGrad.addColorStop(1, 'rgba(185, 178, 168, 0.22)');
    } else {
      foldGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      foldGrad.addColorStop(0.68, 'rgba(120, 104, 84, 0.10)');
      foldGrad.addColorStop(1, 'rgba(255, 252, 245, 0.36)');
    }
    ctx.fillStyle = foldGrad;
    ctx.fillRect(edgeX - 80, 0, 160, h);
    ctx.restore();

    // 4. Delicate protruding frayed fibers sticking out along the jagged seam
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < this.frayThreads.length; i++) {
      const f = this.frayThreads[i];
      const sx = edgeX + f.baseOffset - outDir * 2;
      if (sx < -45 || sx > w + 45) continue;
      const ex = sx + outDir * f.length;
      const ey = f.y + f.droop;

      if (dark) {
        ctx.strokeStyle = f.light
          ? `rgba(72, 68, 66, ${(f.alpha * 0.9).toFixed(2)})`
          : `rgba(22, 20, 22, ${(f.alpha * 0.95).toFixed(2)})`;
      } else {
        ctx.strokeStyle = f.light
          ? `rgba(246, 240, 228, ${f.alpha.toFixed(2)})`
          : `rgba(204, 192, 172, ${(f.alpha * 0.85).toFixed(2)})`;
      }
      ctx.lineWidth = f.thickness;
      ctx.beginPath();
      ctx.moveTo(sx, f.y);
      ctx.quadraticCurveTo(
        sx + outDir * f.length * 0.52,
        f.y + f.droop * 0.32,
        ex,
        ey
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  _cancelPlay() {
    this._playing = false;
    if (this._rafId != null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this._cancelPlay();
    window.removeEventListener('resize', this._onResize);
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
    this.warmLinenBuffer = null;
    this.darkLinenBuffer = null;
    this.tearProfile = [];
    this.frayThreads = [];
  }

  destroy() {
    this.dispose();
  }
}

// ===========================================================================
// 3. RedStitchSeamTransition (f_40_2.jpg — Crimson Running-Stitch Zipper Seam)
// ===========================================================================
export class RedStitchSeamTransition {
  /**
   * @param {{ canvas: HTMLCanvasElement, reducedMotion?: boolean }} opts
   */
  constructor(opts = {}) {
    const resolved = resolveCanvas(opts);
    this.canvas = resolved.canvas;
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.reducedMotion = resolved.reducedMotion;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.progress = 0;
    this.warmLinenBuffer = null;

    this._rafId = null;
    this._playing = false;
    this._disposed = false;
    this._onResize = this.resize.bind(this);

    this.resize();
    window.addEventListener('resize', this._onResize, { passive: true });
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
  }

  resize() {
    if (this._disposed || !this.canvas || !this.ctx) return;
    const { width, height, dpr } = syncCanvasSize(this.canvas);
    const changed = width !== this.width || height !== this.height || dpr !== this.dpr;
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (changed || !this.warmLinenBuffer) {
      this.warmLinenBuffer = createBackdropBuffer(
        this.width,
        Math.max(48, Math.min(this.height, 96)),
        'warm',
        7,
        this.dpr,
        { vignette: false }
      );
      this._renderSeam(this.progress);
    }
  }

  /**
   * Drive crimson running-stitch zipper from progress `0..1`.
   *  - In strip mode (`height <= 160px`): stitches across the warm hem divider.
   *  - In full-viewport cinema overlay mode (`height > 160px`): zips crimson dashed
   *    running-stitch across the sleek 34px warm hem band and lifts that stitched seam
   *    smoothly upward (`seamY = H * (1 - liftT)`), casting a rich fabric shadow onto
   *    the dark charcoal Journal below while leaving live Botanicals unobscured above!
   */
  setProgress(p, opts = null) {
    if (this._disposed || !this.ctx) return;
    const clamped = clamp01(Number(p) || 0);
    this.progress = clamped;
    this._renderSeam(clamped, opts);
  }

  play({ duration = 950, onMidpoint, onComplete } = {}) {
    if (this._disposed) return Promise.resolve();
    this._cancelPlay();

    if (this.reducedMotion || !this.ctx) {
      onMidpoint?.();
      this.setProgress(this.height <= 160 ? 1 : 0);
      onComplete?.();
      return Promise.resolve();
    }

    this.resize();
    this._playing = true;
    const totalMs = Math.max(240, duration);
    let midpointFired = false;
    const startTime = performance.now();

    return new Promise((resolve) => {
      const step = (now) => {
        if (!this._playing || this._disposed) {
          resolve();
          return;
        }
        const t = clamp01((now - startTime) / totalMs);
        if (t >= 0.45 && !midpointFired) {
          midpointFired = true;
          onMidpoint?.();
        }
        this.progress = t;
        this._renderSeam(t);

        if (t >= 1) {
          this._playing = false;
          this._rafId = null;
          onComplete?.();
          resolve();
          return;
        }
        this._rafId = requestAnimationFrame(step);
      };
      this._rafId = requestAnimationFrame(step);
    });
  }

  _renderSeam(p, opts = null) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    const isStripMode = h <= 160;

    if (isStripMode) {
      const hemHeight = Math.max(18, Math.round(h * 0.72));
      const stitchY = Math.round(hemHeight * 0.54);

      ctx.fillStyle = '#0b0b0d';
      ctx.fillRect(0, 0, w, h);

      this._drawHemBand(ctx, 0, hemHeight, w);

      const stitchExtent = p <= 0.001 ? 0 : easeOutCubic(p) * w;
      if (stitchExtent > 0) {
        this._drawCrimsonRunningStitch(ctx, 10, stitchExtent, stitchY, p < 0.99);
      }
      return;
    }

    // Full-viewport cinema overlay mode (matching f_40_2.jpg!)
    if (p <= 0.002 || p >= 0.998) {
      return;
    }

    const hemBandH = 34;
    // Allow direct 1:1 upward pull (`seamY = H * (1 - p)`) synced cleanly with Journal clip-path,
    // while rapidly zipping the crimson stitch across during the first 28% of travel!
    const directLift = opts?.directLift !== false;
    let stitchProgress;
    let seamBottomY;

    if (directLift) {
      stitchProgress = easeOutCubic(clamp01(p / 0.28));
      seamBottomY = h * (1 - p);
    } else if (p < 0.30) {
      stitchProgress = easeOutCubic(p / 0.30);
      seamBottomY = h;
    } else {
      stitchProgress = 1;
      const liftT = clamp01((p - 0.30) / 0.70);
      seamBottomY = h * (1 - easeInOutCubic(liftT));
    }

    const bandTopY = seamBottomY - hemBandH;
    if (seamBottomY < -8) return;

    // Draw sleek warm-linen stitched hem strip right along the moving seam boundary,
    // casting rich fabric shadow downward onto the dark Journal rising below
    this._drawHemBand(ctx, bandTopY, hemBandH, w);

    const stitchY = bandTopY + Math.round(hemBandH * 0.56);
    const extent = stitchProgress * w;
    if (extent > 0) {
      this._drawCrimsonRunningStitch(ctx, 10, extent, stitchY, stitchProgress < 0.985);
    }
  }

  _drawHemBand(ctx, topY, bandH, w) {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.62)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;

    if (this.warmLinenBuffer) {
      const sh = Math.min(this.warmLinenBuffer.height, Math.round(bandH * this.dpr));
      ctx.drawImage(
        this.warmLinenBuffer,
        0,
        0,
        this.warmLinenBuffer.width,
        sh,
        0,
        topY,
        w,
        bandH
      );
    } else {
      ctx.fillStyle = '#f3ede2';
      ctx.fillRect(0, topY, w, bandH);
    }
    ctx.restore();

    // Subtle crisp pressed-linen seam crease along top edge of the hem band
    ctx.strokeStyle = 'rgba(130, 114, 92, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, topY + 1);
    ctx.lineTo(w, topY + 1);
    ctx.stroke();
  }

  _drawCrimsonRunningStitch(ctx, startX, endX, y, showNeedle = false) {
    const dashLen = 15;
    const gapLen = 8.5;
    const stride = dashLen + gapLen;

    ctx.save();
    ctx.lineCap = 'round';

    for (let x = startX; x < endX; x += stride) {
      const segEnd = Math.min(endX, x + dashLen);
      if (segEnd - x < 1.5) break;

      ctx.fillStyle = 'rgba(42, 24, 20, 0.42)';
      ctx.beginPath();
      ctx.arc(x, y + 0.3, 1.15, 0, Math.PI * 2);
      ctx.arc(segEnd, y + 0.3, 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(65, 8, 12, 0.32)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(x, y + 1.1);
      ctx.lineTo(segEnd, y + 1.1);
      ctx.stroke();

      ctx.strokeStyle = '#c92228';
      ctx.lineWidth = 2.85;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(segEnd, y);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 190, 185, 0.42)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(x + 1.2, y - 0.65);
      ctx.lineTo(segEnd - 1.2, y - 0.65);
      ctx.stroke();
    }

    if (showNeedle && endX > 12 && endX < this.width - 6) {
      ctx.strokeStyle = 'rgba(201, 34, 40, 0.78)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(endX, y);
      ctx.bezierCurveTo(endX + 12, y - 10, endX + 24, y - 18, endX + 34, y - 11);
      ctx.stroke();

      const nx = endX + 2;
      const ny = y - 1;
      const needleGrad = ctx.createLinearGradient(nx, ny, nx + 26, ny - 10);
      needleGrad.addColorStop(0, '#c2c7cc');
      needleGrad.addColorStop(0.45, '#ffffff');
      needleGrad.addColorStop(1, '#787e85');
      ctx.strokeStyle = needleGrad;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(nx + 26, ny - 10);
      ctx.stroke();
    }

    ctx.restore();
  }

  _cancelPlay() {
    this._playing = false;
    if (this._rafId != null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this._cancelPlay();
    window.removeEventListener('resize', this._onResize);
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
    this.warmLinenBuffer = null;
  }

  destroy() {
    this.dispose();
  }
}

export default {
  UnravelCurtainTransition,
  TornLinenWipe,
  RedStitchSeamTransition,
};
