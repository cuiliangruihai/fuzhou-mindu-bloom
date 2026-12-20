/**
 * Section 5 — Giant Animated Cross-Stitch Wordmark & Stitched Divider (V2 — Exact Homage to `f_43_2.jpg`)
 * 《闽都窨韵 · MINDU & BLOOM》
 *
 * - Full-width monumental Didone serif cross-stitch wordmark ("MINDU & BLOOM")
 * - Multi-tone crimson/ruby/garnet tapestry depth shading
 * - Scroll-driven (`setProgress(0..1)`) OR `animateIn()` left-to-right column-by-column stitch reveal
 * - Alternating crimson `+` / olive `v` botanical cross-stitch divider band spanning left ~70%
 * - Razor-thin gleaming silver sewing needle gliding off the bottom-right, pulling a looping crimson thread!
 */

import { WORDMARK_FONT, BORDER_PATTERNS, drawCrossStitch } from '../data/stitchPatterns.js';

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutCubic(t) {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function buildWordmarkLayout(text) {
  const upper = String(text || 'MINDU & BLOOM').toUpperCase();
  const rows = 26;
  const letterGap = 2;
  const cells = [];

  let cursorCol = 0;
  let lastStitchCol = 0;
  let lastStitchRow = rows - 1;

  for (let idx = 0; idx < upper.length; idx++) {
    const ch = upper[idx];
    const glyph = WORDMARK_FONT[ch] || WORDMARK_FONT[' '];
    const gw = glyph[0].length;
    const gh = glyph.length;

    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (glyph[r][c] !== '#') continue;

        const rightEmpty = c + 1 >= gw || glyph[r][c + 1] !== '#';
        const botEmpty = r + 1 >= gh || glyph[r + 1][c] !== '#';
        const topEmpty = r === 0 || glyph[r - 1][c] !== '#';

        let color = '#c81d25';
        if (rightEmpty || botEmpty) {
          color = '#7e1118';
        } else if (topEmpty) {
          color = '#dd2e37';
        } else if ((c * 7 + r * 13) % 5 === 0) {
          color = '#a81820';
        }

        const absCol = cursorCol + c;
        cells.push({
          col: absCol,
          row: r,
          color,
          stagger: Math.sin(r * 1.45 + absCol * 0.12) * 1.5,
        });

        if (absCol >= lastStitchCol && r >= rows - 4) {
          lastStitchCol = absCol;
          lastStitchRow = r;
        }
      }
    }

    cursorCol += gw + (idx < upper.length - 1 ? letterGap : 0);
  }

  return {
    totalCols: Math.max(1, cursorCol),
    rows,
    cells,
    tailOrigin: { col: lastStitchCol, row: lastStitchRow },
  };
}

export class FooterStitch {
  constructor({ canvas, text = 'MINDU & BLOOM', reducedMotion = false, onStitchTick } = {}) {
    if (!canvas) {
      throw new Error('FooterStitch requires a canvas element');
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.text = text;
    this.reducedMotion = Boolean(reducedMotion);
    this.onStitchTick = onStitchTick || null;

    this.layout = buildWordmarkLayout(this.text);
    this.disposed = false;
    this.progress = this.reducedMotion ? 1 : 0;
    this.animating = false;
    this.hasAnimated = this.reducedMotion;
    this.animStartTime = 0;
    this.animDuration = 2200;
    this.rafId = null;
    this._lastTickSoundAt = 0;

    this.width = 1280;
    this.height = 280;
    this.dpr = 1;

    this._resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => this.resize())
        : null;
    if (this._resizeObserver) {
      this._resizeObserver.observe(this.canvas);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this._io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !this.hasAnimated && !this.disposed) {
              this.animateIn();
            }
          }
        },
        { threshold: 0.16 }
      );
      this._io.observe(this.canvas);
    }

    this.resize();
  }

  resize() {
    if (this.disposed) return;
    const rect = this.canvas.getBoundingClientRect();
    const parentW = this.canvas.parentElement ? this.canvas.parentElement.clientWidth : 0;
    const cssW = Math.max(300, Math.round(rect.width || parentW || 1280));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const padX = Math.max(8, Math.round(cssW * 0.012));
    const usableW = cssW - padX * 2;
    const cell = usableW / this.layout.totalCols;
    const wordmarkH = this.layout.rows * cell;

    const padTop = Math.max(8, Math.round(cell * 1.2));
    const gapBelow = Math.max(20, Math.round(wordmarkH * 0.22));
    const dividerCell = Math.max(3.8, Math.min(6.2, cell * 0.88));
    const dividerRows = BORDER_PATTERNS.footer.grid.length;
    const dividerH = dividerRows * dividerCell;
    const padBottom = Math.max(14, Math.round(dividerCell * 2.4));

    const cssH = Math.ceil(padTop + wordmarkH + gapBelow + dividerH + padBottom);

    this.width = cssW;
    this.height = cssH;
    this.dpr = dpr;
    this.metrics = {
      padX,
      padTop,
      cell,
      wordmarkH,
      gapBelow,
      dividerCell,
      dividerY: padTop + wordmarkH + gapBelow,
    };

    this.canvas.style.height = `${cssH}px`;
    if (this.canvas.width !== Math.round(cssW * dpr) || this.canvas.height !== Math.round(cssH * dpr)) {
      this.canvas.width = Math.round(cssW * dpr);
      this.canvas.height = Math.round(cssH * dpr);
    }

    this.render();
  }

  animateIn() {
    if (this.disposed) return;
    if (this.reducedMotion) {
      this.completeImmediately();
      return;
    }
    if (this.progress >= 0.999) {
      this.render();
      return;
    }

    this.hasAnimated = true;
    this.animating = true;
    this.animStartTime = performance.now() - this.progress * this.animDuration;

    if (this.rafId) cancelAnimationFrame(this.rafId);

    const tick = (now) => {
      if (this.disposed || !this.animating) {
        this.rafId = null;
        return;
      }
      const raw = clamp01((now - this.animStartTime) / this.animDuration);
      this.progress = easeOutCubic(raw);

      if (raw < 0.92 && now - this._lastTickSoundAt > 82) {
        this._lastTickSoundAt = now;
        this.onStitchTick?.(this.progress);
      }

      this.render();

      if (raw >= 1) {
        this.progress = 1;
        this.animating = false;
        this.rafId = null;
        this.render();
      } else {
        this.rafId = requestAnimationFrame(tick);
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  setProgress(p) {
    if (this.disposed) return;
    this.animating = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    const next = clamp01(Number.isFinite(p) ? p : 0);
    const now = performance.now();
    if (next > this.progress + 0.015 && next < 0.96 && now - this._lastTickSoundAt > 95) {
      this._lastTickSoundAt = now;
      this.onStitchTick?.(next);
    }
    this.progress = next;
    if (this.progress > 0) this.hasAnimated = true;
    this.render();
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
    if (this.reducedMotion) {
      this.completeImmediately();
    }
  }

  completeImmediately() {
    if (this.disposed) return;
    this.animating = false;
    this.hasAnimated = true;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.progress = 1;
    this.render();
  }

  render() {
    if (this.disposed || !this.metrics) return;
    const ctx = this.ctx;
    const { width: w, height: h, dpr, metrics } = this;
    const { padX, padTop, cell, dividerCell, dividerY } = metrics;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const p = this.progress;
    if (p <= 0.001) return;

    // 1. Monumental "MINDU & BLOOM" Crimson Cross-Stitch Wordmark (progress 0 -> 0.86)
    const wordmarkT = clamp01(p / 0.86);
    const frontierCol = wordmarkT * (this.layout.totalCols + 6);

    for (let i = 0; i < this.layout.cells.length; i++) {
      const st = this.layout.cells[i];
      const delta = frontierCol - (st.col + st.stagger);
      if (delta <= 0) continue;

      const local = wordmarkT >= 0.999 ? 1 : clamp01(delta / 5.5);
      const glint = local < 0.88 ? (1 - local) * 0.9 : 0;
      const scale = local < 1 ? 0.65 + 0.35 * easeOutCubic(local) : 1;

      drawCrossStitch(
        ctx,
        padX + st.col * cell,
        padTop + st.row * cell,
        cell,
        st.color,
        {
          darkGround: true,
          alpha: local,
          scale,
          glint,
        }
      );
    }

    // 2. Alternating crimson '+' & olive 'v' botanical cross-stitch divider band spanning left ~69% (`f_43_2.jpg`!)
    const dividerT = clamp01((p - 0.14) / 0.84);
    const border = BORDER_PATTERNS.footer;
    const tileCols = border.grid[0].length;
    const divSpanRatio = w > 640 ? 0.69 : 0.84;
    const totalDivCols = Math.floor(((w - padX * 2) * divSpanRatio) / dividerCell);
    const divOffsetX = padX;
    const dividerEndX = divOffsetX + totalDivCols * dividerCell;

    if (dividerT > 0.005) {
      const maxDivCol = Math.ceil(totalDivCols * dividerT);

      // Subtle dark-crimson running base thread beneath the botanical crosses
      ctx.save();
      ctx.strokeStyle = 'rgba(138, 20, 28, 0.36)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(divOffsetX, dividerY + dividerCell * 3.1);
      ctx.lineTo(divOffsetX + maxDivCol * dividerCell, dividerY + dividerCell * 3.1);
      ctx.stroke();
      ctx.restore();

      for (let col = 0; col < maxDivCol; col++) {
        const tx = col % tileCols;
        const edgeFade = dividerT < 0.999 ? clamp01((maxDivCol - col) / 6) : 1;
        for (let r = 0; r < border.grid.length; r++) {
          const ch = border.grid[r][tx];
          if (ch === '.' || !border.palette[ch]) continue;
          drawCrossStitch(
            ctx,
            divOffsetX + col * dividerCell,
            dividerY + r * dividerCell,
            dividerCell,
            border.palette[ch],
            {
              darkGround: true,
              alpha: edgeFade,
              scale: 0.72 + 0.28 * edgeFade,
              glint: edgeFade < 0.85 ? (1 - edgeFade) * 0.7 : 0,
            }
          );
        }
      }
    }

    // 3. Looping crimson silk thread + razor-thin gleaming silver sewing needle gliding off bottom-right (`f_43_2.jpg`!)
    if (p > 0.72 && w > 520) {
      const tailT = easeOutCubic(clamp01((p - 0.72) / 0.28));
      const baseLineY = dividerY + dividerCell * 2.8;
      const needleLen = Math.min(132, w * 0.105);
      const needleAngle = -0.34; // angled gracefully up-right like `f_43_2.jpg`!
      const tipX = Math.min(w - padX * 0.8, w * 0.96);
      const tipY = Math.max(padTop + this.metrics.wordmarkH - 8, dividerY - 12);
      const eyeX = tipX - Math.cos(needleAngle) * needleLen;
      const eyeY = tipY - Math.sin(needleAngle) * needleLen;

      // Delicate looping crimson silk thread sweeping from divider end -> graceful loop -> needle eye!
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(208, 30, 40, 0.90)';
      ctx.lineWidth = Math.max(1.15, cell * 0.20);

      const p0 = { x: dividerEndX + 2, y: baseLineY };
      const c1 = { x: dividerEndX + (eyeX - dividerEndX) * 0.28, y: baseLineY + 26 };
      const midLoop = { x: dividerEndX + (eyeX - dividerEndX) * 0.42, y: baseLineY - 2 };
      const c2 = { x: dividerEndX + (eyeX - dividerEndX) * 0.62, y: baseLineY + 22 };
      const pEnd = { x: eyeX, y: eyeY };

      // Sample combined 2-segment organic thread curve up to tailT
      const pts = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        if (u <= 0.48) {
          const t = u / 0.48;
          const inv = 1 - t;
          pts.push({
            x: inv * inv * p0.x + 2 * inv * t * c1.x + t * t * midLoop.x,
            y: inv * inv * p0.y + 2 * inv * t * c1.y + t * t * midLoop.y,
          });
        } else {
          const t = (u - 0.48) / 0.52;
          const inv = 1 - t;
          pts.push({
            x: inv * inv * midLoop.x + 2 * inv * t * c2.x + t * t * pEnd.x,
            y: inv * inv * midLoop.y + 2 * inv * t * c2.y + t * t * pEnd.y,
          });
        }
      }

      const maxIdx = Math.max(1, Math.floor(pts.length * tailT));
      ctx.beginPath();
      for (let i = 0; i < maxIdx; i++) {
        if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
        else ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();

      // Razor-thin gleaming metallic silver sewing needle gliding cleanly into place
      ctx.globalAlpha = tailT;
      ctx.translate(tipX, tipY);
      ctx.rotate(needleAngle);

      const shaftGrad = ctx.createLinearGradient(0, -1.3, 0, 1.3);
      shaftGrad.addColorStop(0, '#ffffff');
      shaftGrad.addColorStop(0.45, '#e8ecf2');
      shaftGrad.addColorStop(1, '#78808c');
      ctx.fillStyle = shaftGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-needleLen * 0.24, -0.8);
      ctx.lineTo(-needleLen * 0.94, -1.25);
      ctx.lineTo(-needleLen, 0);
      ctx.lineTo(-needleLen * 0.94, 1.25);
      ctx.lineTo(-needleLen * 0.24, 0.8);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.moveTo(-2, -0.15);
      ctx.lineTo(-needleLen * 0.9, -0.7);
      ctx.stroke();

      ctx.restore();
    }
  }

  dispose() {
    this.disposed = true;
    this.animating = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this._io) {
      this._io.disconnect();
      this._io = null;
    }
  }
}

export default FooterStitch;
