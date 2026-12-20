/**
 * Section 4 — "一城九绣 · A GARDEN, KEPT IN THREAD." (V2 — Exact Homage to `f_35_8.jpg`)
 * 《闽都窨韵 · MINDU & BLOOM》
 *
 * - Consumes real web-sourced `public/assets/objects/stitch-grids.json` (with `stitchPatterns.js` sync fallback)
 * - Ultra-minimal Parisian couture framing: full-width hollow-diamond & crimson-wave cross-stitch top/bottom borders
 * - Generous airy 9-specimen horizontal track gliding cleanly under pinned cinema scroll (`setScrollProgress(0..1)`)
 * - Interactive museum vignette reveal of the REAL enhanced Fuzhou cultural photograph on hover/focus
 * - Ultra-minimal 2-line editorial captions cleanly below the bottom cross-stitch border (zero UI clutter!)
 */

import {
  SPECIMEN_PATTERNS,
  getSpecimenPattern,
  drawCrossStitch,
  renderCrossStitchBorder,
} from '../data/stitchPatterns.js';

const STYLE_ID = 'mindu-botanicals-gallery-styles';
const BASE36_CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

const SHORT_CN_TITLES = {
  '01-lacquerware': '脱胎漆器',
  '02-oil-umbrella': '油纸伞',
  '03-hibiscus': '佛桑花',
  '04-fuzhou-jasmine': '单瓣茉莉',
  '05-shoushan-stone': '寿山石印',
  '06-old-banyan': '百年古榕',
  '07-shangxiahang': '上下杭桥',
  '08-luoxing-pagoda': '罗星塔',
  '09-minjiang-olive': '闽江青榄',
};

function getDisplayTitleCn(spec, fallbackPattern) {
  const id = spec?.id || fallbackPattern?.id || '';
  if (SHORT_CN_TITLES[id]) return SHORT_CN_TITLES[id];
  return spec?.nameCn || spec?.nameZh || fallbackPattern?.nameZh || spec?.nameEn || '';
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function resolveAssetUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  if (/^(https?:|data:|blob:)/i.test(rawUrl)) return rawUrl;
  try {
    const cleaned = rawUrl.startsWith('/') ? `.${rawUrl}` : rawUrl;
    return new URL(cleaned, document.baseURI).href;
  } catch {
    return rawUrl;
  }
}

/**
 * Normalize a JSON specimen entry from `public/assets/objects/stitch-grids.json`
 * into the uniform `{ width, height, palette, grid }` format expected by `renderSpecimenCanvas`.
 * Handles palette objects `{ a: '#hex' }`, palette arrays `['#hex', ...]`, and string or numeric rows.
 */
function normalizeExternalPattern(entry, fallbackPattern) {
  if (!entry || typeof entry !== 'object') return fallbackPattern;
  const rawRows = Array.isArray(entry.rows)
    ? entry.rows
    : Array.isArray(entry.grid)
      ? entry.grid
      : null;
  const rawPalette = entry.palette;
  if (!rawRows || !rawRows.length || !rawPalette) return fallbackPattern;

  // Case 1: palette is an Object map { char: '#hex' } and rows is string[]
  if (!Array.isArray(rawPalette) && typeof rawPalette === 'object' && typeof rawRows[0] === 'string') {
    return {
      width: rawRows[0].length,
      height: rawRows.length,
      palette: rawPalette,
      grid: rawRows,
    };
  }

  // Case 2: palette is an Array of hex colors
  if (Array.isArray(rawPalette)) {
    const paletteObj = {};
    const zeroIsEmpty =
      rawPalette[0] == null ||
      rawPalette[0] === '' ||
      String(rawPalette[0]).toLowerCase() === 'transparent';

    for (let i = 0; i < rawPalette.length; i++) {
      const col = rawPalette[i];
      if (!col || String(col).toLowerCase() === 'transparent') continue;
      const key = BASE36_CHARS[i];
      if (key) paletteObj[key] = col;
    }

    const grid = rawRows.map((row) => {
      if (Array.isArray(row)) {
        return row
          .map((val) => {
            if (val == null || val < 0 || (zeroIsEmpty && val === 0)) return '.';
            const k = BASE36_CHARS[val];
            return k && paletteObj[k] ? k : '.';
          })
          .join('');
      }
      if (typeof row === 'string') {
        let out = '';
        for (let i = 0; i < row.length; i++) {
          const ch = row[i];
          if (ch === '.' || ch === ' ' || ch === '_' || (zeroIsEmpty && ch === '0')) {
            out += '.';
          } else if (paletteObj[ch]) {
            out += ch;
          } else {
            // Check 1-based char indexing fallback if palette[0] is a valid color and '0' wasn't used
            const idx = BASE36_CHARS.indexOf(ch);
            if (idx > 0 && idx - 1 < rawPalette.length && paletteObj[BASE36_CHARS[idx - 1]]) {
              out += BASE36_CHARS[idx - 1];
            } else {
              out += '.';
            }
          }
        }
        return out;
      }
      return '';
    });

    const width = grid[0]?.length || 0;
    const height = grid.length;
    if (width >= 12 && height >= 12 && Object.keys(paletteObj).length > 0) {
      return { width, height, palette: paletteObj, grid };
    }
  }

  return fallbackPattern;
}

function injectGalleryStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    .bgal-root {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      user-select: none;
      -webkit-user-select: none;
      --bgal-canvas-size: clamp(228px, 21vw, 276px);
      --bgal-border-gap: 64px;
    }
    .bgal-border-wrap {
      width: 100%;
      overflow: hidden;
      line-height: 0;
      pointer-events: none;
      z-index: 2;
    }
    .bgal-border-wrap--bottom {
      position: absolute;
      left: 0;
      right: 0;
      /* Positioned cleanly across the corridor between specimen canvases and 2-line captions (homage to f_35_8.jpg!) */
      top: calc(var(--bgal-top-border-h, 52px) + var(--bgal-stage-pad-top, 30px) + var(--bgal-canvas-size) + 12px);
      pointer-events: none;
      z-index: 2;
    }
    .bgal-border-canvas {
      display: block;
      width: 100%;
      height: 50px;
    }
    .bgal-viewport {
      position: relative;
      width: 100%;
      overflow: hidden;
      padding: var(--bgal-stage-pad-top, 30px) 0 12px;
      cursor: grab;
      touch-action: pan-y;
      z-index: 1;
    }
    .bgal-viewport.is-dragging {
      cursor: grabbing;
    }
    .bgal-track {
      display: flex;
      align-items: flex-start;
      gap: clamp(68px, 9.2vw, 152px);
      padding-left: clamp(44px, 11vw, 168px);
      padding-right: clamp(44px, 11vw, 168px);
      will-change: transform;
      transform: translate3d(0, 0, 0);
    }
    .bgal-card {
      position: relative;
      flex: 0 0 auto;
      width: clamp(268px, 24vw, 330px);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      background: transparent;
      border: 0;
      padding: 0 6px 8px;
      margin: 0;
      cursor: pointer;
      color: inherit;
      font: inherit;
      outline: none;
    }
    .bgal-card:focus-visible {
      box-shadow: 0 0 0 2px rgba(180, 29, 38, 0.65);
      border-radius: 4px;
    }
    .bgal-canvas-frame {
      position: relative;
      width: var(--bgal-canvas-size);
      height: var(--bgal-canvas-size);
      display: grid;
      place-items: center;
      margin-bottom: var(--bgal-border-gap);
      transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .bgal-card:hover .bgal-canvas-frame,
    .bgal-card:focus-visible .bgal-canvas-frame {
      transform: translateY(-4px);
    }
    .bgal-specimen-canvas {
      display: block;
      width: 100%;
      height: 100%;
      image-rendering: auto;
    }
    /* Museum real-photograph vignette revealed gently on hover/focus */
    .bgal-photo-vignette {
      position: absolute;
      right: -28px;
      top: -6px;
      width: 112px;
      padding: 5px;
      background: rgba(246, 241, 232, 0.96);
      border: 1px solid rgba(58, 50, 44, 0.22);
      box-shadow: 0 14px 30px rgba(24, 18, 14, 0.16);
      opacity: 0;
      transform: translate3d(10px, 8px, 0) scale(0.92);
      transition: opacity 0.32s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
      pointer-events: none;
      z-index: 4;
    }
    .bgal-card:hover .bgal-photo-vignette,
    .bgal-card:focus-visible .bgal-photo-vignette,
    .bgal-card.is-photo-open .bgal-photo-vignette {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
    .bgal-photo-vignette[hidden] {
      display: none;
    }
    .bgal-photo-img {
      display: block;
      width: 100%;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      background: #e6dfd2;
    }
    /* Ultra-minimal 2-line couture caption resting cleanly beneath the bottom border */
    .bgal-caption {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0;
      max-width: 300px;
      padding-top: 12px;
    }
    .bgal-title {
      font-family: var(--font-sans, 'Noto Sans SC', system-ui, sans-serif);
      font-size: 13.5px;
      font-weight: 500;
      letter-spacing: 0.22em;
      color: #3a322c;
      line-height: 1.5;
      padding: 6px 14px 2px;
      white-space: nowrap;
    }
    .bgal-latin {
      font-family: var(--font-display, 'Cormorant Garamond', Georgia, serif);
      font-style: italic;
      font-size: 16px;
      font-weight: 500;
      color: #54483e;
      line-height: 1.4;
      padding: 2px 12px 6px;
    }
    @media (max-height: 820px) and (min-width: 721px) {
      .bgal-root {
        --bgal-canvas-size: clamp(192px, 18vw, 224px);
        --bgal-border-gap: 54px;
        --bgal-stage-pad-top: 18px;
      }
      .bgal-caption {
        padding-top: 8px;
      }
      .bgal-title {
        padding: 4px 12px 2px;
      }
      .bgal-latin {
        padding: 2px 12px 4px;
      }
    }
    @media (max-width: 720px) {
      .bgal-root {
        --bgal-canvas-size: 210px;
        --bgal-border-gap: 56px;
        --bgal-stage-pad-top: 22px;
      }
      .bgal-track {
        gap: 44px;
        padding-left: 28px;
        padding-right: 28px;
      }
      .bgal-card {
        width: 262px;
      }
      .bgal-photo-vignette {
        right: -6px;
        top: -4px;
        width: 96px;
      }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Draw one counted cross-stitch matrix (`34×34` or `36×36`) onto a crisp HiDPI canvas.
 */
function renderSpecimenCanvas(canvas, pattern, rippleState = null) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const cssSize = Math.max(160, Math.round(rect.width || canvas.clientWidth || 256));
  const pixelSize = Math.round(cssSize * dpr);

  if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
    canvas.width = pixelSize;
    canvas.height = pixelSize;
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssSize, cssSize);

  const rows = pattern.grid.length;
  const cols = pattern.grid[0].length;
  const pad = Math.max(4, cssSize * 0.022);
  const cell = (cssSize - pad * 2) / Math.max(rows, cols);
  const offsetX = (cssSize - cols * cell) * 0.5;
  const offsetY = (cssSize - rows * cell) * 0.5;

  const hasRipple = rippleState && rippleState.active;

  for (let r = 0; r < rows; r++) {
    const rowStr = pattern.grid[r];
    for (let c = 0; c < cols; c++) {
      const ch = rowStr[c];
      if (ch === '.') continue;
      const hex = pattern.palette[ch];
      if (!hex) continue;

      let scale = 1;
      let glint = 0;
      if (hasRipple) {
        const dist = Math.hypot(c - rippleState.cx, r - rippleState.cy);
        const waveDelta = Math.abs(dist - rippleState.radius);
        if (waveDelta < 4.5) {
          const factor = (1 - waveDelta / 4.5) * rippleState.strength;
          scale = 1 + factor * 0.14;
          glint = factor * 0.85;
        }
      }

      drawCrossStitch(ctx, offsetX + c * cell, offsetY + r * cell, cell, hex, {
        darkGround: false,
        scale,
        glint,
      });
    }
  }
}

export class BotanicalsGallery {
  constructor({
    container,
    specimens = SPECIMEN_PATTERNS,
    stitchGridsUrl = './assets/objects/stitch-grids.json',
    reducedMotion = false,
    onSelectSpecimen,
    onHoverTick,
  } = {}) {
    if (!container) {
      throw new Error('BotanicalsGallery requires a container element');
    }
    this.container = container;
    this.specimens = Array.isArray(specimens) && specimens.length ? specimens.slice() : SPECIMEN_PATTERNS.slice();
    this.stitchGridsUrl = stitchGridsUrl;
    this.reducedMotion = Boolean(reducedMotion);
    this.onSelectSpecimen = onSelectSpecimen || null;
    this.onHoverTick = onHoverTick || null;

    this.disposed = false;
    this.currentX = 0;
    this.targetX = 0;
    this.maxPan = 0;
    this.scrollProgress = 0;

    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartOffset = 0;
    this.dragDistance = 0;
    this.lastPointerX = 0;
    this.velocity = 0;

    this.rafId = null;
    this.cards = [];
    this.ripples = new Map();

    injectGalleryStyles();
    this._buildDOM();
    this._bindEvents();

    this._resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => this.resize())
        : null;
    if (this._resizeObserver) {
      this._resizeObserver.observe(this.root);
    }

    this.resize();
    this.ready = this._loadExternalStitchGrids();
  }

  getSpecimens() {
    return this.cards.map((c) => c.specimen);
  }

  async _loadExternalStitchGrids() {
    if (!this.stitchGridsUrl || typeof fetch !== 'function') return false;
    try {
      const url = resolveAssetUrl(this.stitchGridsUrl);
      const res = await fetch(url, { cache: 'default' });
      if (!res.ok) return false;
      const json = await res.json();
      if (this.disposed) return false;

      const list = Array.isArray(json)
        ? json
        : Array.isArray(json?.specimens)
          ? json.specimens
          : Array.isArray(json?.items)
            ? json.items
            : Array.isArray(json?.objects)
              ? json.objects
              : null;
      if (!list || !list.length) return false;

      // Upgrade each card with its real photo-derived cross-stitch matrix & enhanced museum photograph!
      this.cards.forEach((cardRecord, idx) => {
        const match =
          list.find((item) => item?.id && item.id === cardRecord.specimen?.id) ||
          list[idx];
        if (!match) return;

        const nextPattern = normalizeExternalPattern(match, cardRecord.pattern);
        const photoUrl = resolveAssetUrl(match.photoUrl || cardRecord.specimen?.photoUrl || '');
        const mergedSpecimen = {
          ...cardRecord.specimen,
          ...match,
          photoUrl,
        };

        cardRecord.specimen = mergedSpecimen;
        cardRecord.pattern = nextPattern;
        if (typeof match.storyIndex === 'number') {
          cardRecord.storyIndex = match.storyIndex;
          cardRecord.el.dataset.storyIndex = String(match.storyIndex);
        }
        if (match.id) {
          cardRecord.el.dataset.specimenId = match.id;
        }

        // Sync airy 2-line caption (concise Chinese artifact name + quiet italic subtitle)
        const displayTitle = getDisplayTitleCn(mergedSpecimen, cardRecord.pattern);
        const latin = mergedSpecimen.latin || '';

        if (displayTitle) {
          cardRecord.titleEl.textContent = displayTitle;
          cardRecord.el.setAttribute('aria-label', `${displayTitle} — 点击赏鉴风物`);
        }
        if (latin) cardRecord.latinEl.textContent = latin;

        // Wire real enhanced Fuzhou cultural photograph vignette (frameless pure image)
        if (photoUrl) {
          cardRecord.photoImg.src = photoUrl;
          cardRecord.photoImg.alt = displayTitle ? `${displayTitle} 风物实景` : '福州非遗风物实景';
          cardRecord.photoWrap.hidden = false;
        }

        renderSpecimenCanvas(cardRecord.canvas, cardRecord.pattern, null);
      });

      this.resize();
      return true;
    } catch {
      return false;
    }
  }

  _buildDOM() {
    this.container.innerHTML = '';

    this.root = document.createElement('div');
    this.root.className = 'bgal-root';

    // Top procedural cross-stitch running border (f_35_8.jpg hollow diamonds + crimson wave)
    const topWrap = document.createElement('div');
    topWrap.className = 'bgal-border-wrap bgal-border-wrap--top';
    this.topBorderCanvas = document.createElement('canvas');
    this.topBorderCanvas.className = 'bgal-border-canvas';
    this.topBorderCanvas.setAttribute('aria-hidden', 'true');
    topWrap.appendChild(this.topBorderCanvas);
    this.root.appendChild(topWrap);

    // Horizontal viewport + gliding 9-specimen track
    this.viewport = document.createElement('div');
    this.viewport.className = 'bgal-viewport';
    this.viewport.setAttribute('role', 'region');
    this.viewport.setAttribute('aria-label', '一城九绣 福州非遗风物十字绣长卷');

    this.track = document.createElement('div');
    this.track.className = 'bgal-track';

    this.cards = this.specimens.map((spec, idx) => {
      const pattern = getSpecimenPattern(spec.legacyKey ?? spec.id ?? idx);
      const storyIndex = typeof spec.storyIndex === 'number' ? spec.storyIndex : pattern.storyIndex;
      const displayTitle = getDisplayTitleCn(spec, pattern);
      const latin = spec.latin || pattern.latin;
      const photoUrl = resolveAssetUrl(spec.photoUrl || '');

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'bgal-card';
      card.dataset.specimenId = spec.id || pattern.id;
      card.dataset.storyIndex = String(storyIndex);
      card.setAttribute('aria-label', `${displayTitle} — 点击赏鉴风物`);

      const frame = document.createElement('div');
      frame.className = 'bgal-canvas-frame';

      const canvas = document.createElement('canvas');
      canvas.className = 'bgal-specimen-canvas';
      frame.appendChild(canvas);

      // Interactive real-photo museum vignette (clean framed photograph only, shown on hover/focus)
      const photoWrap = document.createElement('div');
      photoWrap.className = 'bgal-photo-vignette';
      photoWrap.setAttribute('aria-hidden', 'true');
      photoWrap.hidden = !photoUrl;

      const photoImg = document.createElement('img');
      photoImg.className = 'bgal-photo-img';
      photoImg.loading = 'lazy';
      photoImg.decoding = 'async';
      photoImg.onerror = () => {
        photoWrap.hidden = true;
      };
      if (photoUrl) {
        photoImg.src = photoUrl;
        photoImg.alt = `${displayTitle} 风物实景`;
      }

      photoWrap.appendChild(photoImg);
      frame.appendChild(photoWrap);

      // Ultra-minimal 2-line couture caption resting cleanly beneath the bottom cross-stitch border
      const caption = document.createElement('div');
      caption.className = 'bgal-caption';

      const titleEl = document.createElement('div');
      titleEl.className = 'bgal-title';
      titleEl.textContent = displayTitle;
      caption.appendChild(titleEl);

      const latinEl = document.createElement('div');
      latinEl.className = 'bgal-latin';
      latinEl.textContent = latin;
      caption.appendChild(latinEl);

      card.appendChild(frame);
      card.appendChild(caption);
      this.track.appendChild(card);

      const cardRecord = {
        index: idx,
        specimen: { ...spec, photoUrl },
        pattern,
        storyIndex,
        el: card,
        canvas,
        titleEl,
        latinEl,
        photoWrap,
        photoImg,
      };

      card.addEventListener('pointerenter', (e) => {
        this.onHoverTick?.(idx, cardRecord.specimen);
        if (!this.reducedMotion) {
          this._triggerRipple(cardRecord, e);
        }
      });

      card.addEventListener('click', (e) => {
        if (this.dragDistance > 6) {
          e.preventDefault();
          return;
        }
        this.onSelectSpecimen?.(
          cardRecord.storyIndex,
          cardRecord.specimen.id || cardRecord.pattern.id,
          cardRecord.specimen
        );
      });

      return cardRecord;
    });

    this.viewport.appendChild(this.track);
    this.root.appendChild(this.viewport);

    // Bottom mirror cross-stitch border running full-width right above the 3-line captions (`f_35_8.jpg`)
    const botWrap = document.createElement('div');
    botWrap.className = 'bgal-border-wrap bgal-border-wrap--bottom';
    this.bottomBorderCanvas = document.createElement('canvas');
    this.bottomBorderCanvas.className = 'bgal-border-canvas';
    this.bottomBorderCanvas.setAttribute('aria-hidden', 'true');
    botWrap.appendChild(this.bottomBorderCanvas);
    this.root.appendChild(botWrap);

    this.container.appendChild(this.root);
  }

  _bindEvents() {
    this._onPointerDown = (e) => {
      if (e.button !== 0) return;
      this.isDragging = true;
      this.dragStartX = e.clientX;
      this.lastPointerX = e.clientX;
      this.dragStartOffset = this.targetX;
      this.dragDistance = 0;
      this.velocity = 0;
      this.viewport.classList.add('is-dragging');
    };

    this._onPointerMove = (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.dragStartX;
      const stepDx = e.clientX - this.lastPointerX;
      this.lastPointerX = e.clientX;
      this.dragDistance = Math.max(this.dragDistance, Math.abs(dx));
      this.velocity = -stepDx * 1.15;
      this.targetX = clamp(this.dragStartOffset - dx, 0, this.maxPan);
      this._ensureLoop();
    };

    this._onPointerUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.viewport.classList.remove('is-dragging');
      if (!this.reducedMotion && Math.abs(this.velocity) > 1.5) {
        this.targetX = clamp(this.targetX + this.velocity * 8, 0, this.maxPan);
        this._ensureLoop();
      }
      setTimeout(() => {
        this.dragDistance = 0;
      }, 40);
    };

    this._onWheel = (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(horiz) > 0.5 && this.maxPan > 0) {
        const next = clamp(this.targetX + horiz, 0, this.maxPan);
        if (Math.abs(next - this.targetX) > 0.25) {
          e.preventDefault();
          this.targetX = next;
          this._ensureLoop();
        }
      }
    };

    this.viewport.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    window.addEventListener('pointerup', this._onPointerUp, { passive: true });
    window.addEventListener('pointercancel', this._onPointerUp, { passive: true });
    this.viewport.addEventListener('wheel', this._onWheel, { passive: false });
  }

  _triggerRipple(cardRecord, pointerEvent) {
    const rect = cardRecord.canvas.getBoundingClientRect();
    let cx = cardRecord.pattern.width * 0.5;
    let cy = cardRecord.pattern.height * 0.5;
    if (pointerEvent && rect.width > 0 && rect.height > 0) {
      cx = clamp(((pointerEvent.clientX - rect.left) / rect.width) * cardRecord.pattern.width, 0, cardRecord.pattern.width);
      cy = clamp(((pointerEvent.clientY - rect.top) / rect.height) * cardRecord.pattern.height, 0, cardRecord.pattern.height);
    }
    this.ripples.set(cardRecord.index, {
      cardRecord,
      cx,
      cy,
      radius: 0,
      maxRadius: Math.max(cardRecord.pattern.width, cardRecord.pattern.height) * 1.15,
      strength: 1,
      active: true,
    });
    this._ensureLoop();
  }

  setScrollProgress(p, { immediate = false } = {}) {
    const clamped = clamp(Number.isFinite(p) ? p : 0, 0, 1);
    this.scrollProgress = clamped;
    if (this.isDragging) return;
    this.targetX = clamped * this.maxPan;
    const isScreenshot =
      typeof window !== 'undefined' &&
      (window.location.search.includes('screenshot=1') ||
        document.documentElement.classList.contains('is-screenshot'));
    if (immediate || this.reducedMotion || isScreenshot) {
      this.currentX = this.targetX;
      this._applyTransform();
    } else {
      this._ensureLoop();
    }
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
    if (this.reducedMotion) {
      this.ripples.clear();
      this.currentX = this.targetX;
      this._applyTransform();
      this.cards.forEach((c) => renderSpecimenCanvas(c.canvas, c.pattern, null));
    }
  }

  resize() {
    if (this.disposed) return;

    renderCrossStitchBorder(this.topBorderCanvas, 'top', {
      darkGround: false,
      cellSize: 6.0,
      padY: 4,
    });
    renderCrossStitchBorder(this.bottomBorderCanvas, 'bottom', {
      darkGround: false,
      cellSize: 6.0,
      padY: 4,
    });

    const topBorderH = this.topBorderCanvas.getBoundingClientRect().height || 50;
    this.root.style.setProperty('--bgal-top-border-h', `${Math.round(topBorderH)}px`);

    for (const card of this.cards) {
      renderSpecimenCanvas(card.canvas, card.pattern, null);
    }

    const viewW = this.viewport.clientWidth || window.innerWidth;
    const trackW = this.track.scrollWidth;
    this.maxPan = Math.max(0, trackW - viewW);
    this.targetX = clamp(this.scrollProgress * this.maxPan, 0, this.maxPan);
    this.currentX = clamp(this.isDragging ? this.currentX : this.targetX, 0, this.maxPan);
    this._applyTransform();
  }

  _applyTransform() {
    this.track.style.transform = `translate3d(${-this.currentX.toFixed(2)}px, 0, 0)`;
  }

  _ensureLoop() {
    if (this.rafId || this.disposed) return;
    let lastNow = performance.now();
    const tick = (now) => {
      if (this.disposed) {
        this.rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;

      let needsMore = false;

      const diff = this.targetX - this.currentX;
      if (Math.abs(diff) > 0.35) {
        this.currentX += diff * (this.isDragging ? 0.42 : 0.16);
        this._applyTransform();
        needsMore = true;
      } else if (Math.abs(diff) > 0) {
        this.currentX = this.targetX;
        this._applyTransform();
      }

      if (this.ripples.size > 0) {
        for (const [key, rip] of this.ripples.entries()) {
          rip.radius += dt * 48;
          rip.strength = clamp(1 - rip.radius / rip.maxRadius, 0, 1);
          if (rip.radius >= rip.maxRadius) {
            rip.active = false;
            renderSpecimenCanvas(rip.cardRecord.canvas, rip.cardRecord.pattern, null);
            this.ripples.delete(key);
          } else {
            renderSpecimenCanvas(rip.cardRecord.canvas, rip.cardRecord.pattern, rip);
            needsMore = true;
          }
        }
      }

      if (needsMore) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  dispose() {
    this.disposed = true;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.viewport?.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
    this.viewport?.removeEventListener('wheel', this._onWheel);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    this.ripples.clear();
  }
}

export default BotanicalsGallery;
