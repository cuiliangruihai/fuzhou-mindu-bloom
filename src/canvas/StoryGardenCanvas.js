/**
 * StoryGardenCanvas.js (V2 Cinema & Melodic Growth Edition)
 * Full-screen interactive Section 2B cross-stitch growth studio for
 * 《闽都窨韵 · MINDU & BLOOM》.
 *
 * Faithful to reference frames f_08_5.jpg, f_16_8.jpg, f_19_6.jpg, and f_22_0.jpg:
 *  - Starts CLEAN & airy on live entry (`setStory(idx)`): only 2–3 gentle anchor
 *    sprouts emerge over ~1.5s, inviting organic discovery.
 *  - Subtle pointer-glide hover-trail planting (~220px of glide) + click planting
 *    with dramatic 3-tier organic scale variety (`small ~48px`, `medium ~96px`,
 *    `hero ~165px`) — zero repetitive uniform clones.
 *  - Delicate crimson circular `PLANT` cursor emitting graceful expanding hairline
 *    sound-wave arcs `( ( [PLANT] ) )` on every bloom, firing
 *    `onPlant(storyIndex, clientX, clientY, sizeTier)` for melodic felt-piano notes.
 *  - Art-directed, airy `instantPopulate(storyIndex)` for `?screenshot=1` &
 *    `?reducedMotion=1`, keeping the left editorial column (`x < 44.8%` desktop)
 *    calm and WCAG-spotless.
 */

import {
  STORY_THEMES,
  createBackdropBuffer,
  createSeededRandom,
  drawCrossStitch,
  drawHalfStitch,
  fbm1D,
} from './CrossStitchEngine.js';

// ---------------------------------------------------------------------------
// Curated Fuzhou Embroidery Silk Floss Palettes (V2 High-Saturation Couture)
// ---------------------------------------------------------------------------
const PALETTE_HIBISCUS = {
  stemDark: '#19351d',
  stemMid: '#2b592e',
  stemLight: '#447a40',
  leafHighlight: '#629654',
  petalDeep: '#5b070e',
  petalShadow: '#871019',
  petalMid: '#c21b24',
  petalBright: '#e32b2f',
  petalHighlight: '#f74d42',
  throat: '#3d0409',
  centerDark: '#120305',
  centerMid: '#29080c',
  stamenGold: '#f0bd4f',
  stamenBright: '#ffe18a',
  spiralBright: 'rgba(228, 52, 58, 0.72)',
  spiralSoft: 'rgba(170, 28, 36, 0.40)',
};

const PALETTE_JASMINE = {
  vineDark: '#233d29',
  vineMid: '#375c3e',
  vineLight: '#527a56',
  leafDark: '#295033',
  leafMid: '#44704c',
  leafLight: '#669469',
  leafBright: '#85b085',
  petalWhite: '#faf7f0',
  petalWarm: '#ede7d9',
  petalSage: '#ced8c7',
  petalShadow: '#a6b8a2',
  heartGold: '#e3bb59',
  heartAmber: '#bd9038',
  mossDeep: '#102919',
  mossDark: '#1d4029',
  mossMid: '#305c3b',
  mossLight: '#4b7e50',
  mossBright: '#6ea16c',
  reedOchre: '#8e7849',
  reedGold: '#b39558',
  reedWarm: '#c97236',    // warm burnt-amber tips matching f_19_6.jpg!
  reedEmber: '#d9843b',   // vibrant amber-orange wildflower specks!
  reedUmber: '#6e4e34',
  mossRust: '#995238',
};

const PALETTE_NIGHT = {
  stemDark: '#1c3540',
  stemMid: '#2f535c',
  stemLight: '#487373',
  leafMoss: '#3d6b47',
  leafMossBright: '#5c8c5e',
  violetDeep: '#331f66',
  violetShadow: '#4d3391',
  amethystMid: '#6e50c2',
  lavenderBright: '#977ff2',
  lilacSoft: '#b8a8ff',
  periwinkle: '#8091e8',
  ivoryLight: '#eeeafc',
  ivorySoft: '#d7d1f2',
  starCool: '#cfd8ff',
  starViolet: '#9e94e8',
  lanternGold: '#f2c162',
  lanternAmber: '#e69840',
  lanternWarm: '#ffe099',
};

// ---------------------------------------------------------------------------
// 3-Tier Organic Scale Specifications (`small ~48px`, `medium ~96px`, `hero ~165px`)
// ---------------------------------------------------------------------------
function getTierRadius(storyIndex, sizeTier, cellSize, rand) {
  const scale = 7 / Math.max(5, cellSize);
  if (storyIndex === 0) {
    // Hibiscus radii in grid cells -> diameter = 2 * r * cellSize
    if (sizeTier === 'small') return (3.3 + rand() * 0.9) * scale;  // ~46–58px
    if (sizeTier === 'hero') return (10.4 + rand() * 1.9) * scale;  // ~146–172px
    return (6.2 + rand() * 1.4) * scale;                            // ~87–106px
  }
  if (storyIndex === 1) {
    // Jasmine blossom radii
    if (sizeTier === 'small') return (2.6 + rand() * 0.7) * scale;
    if (sizeTier === 'hero') return (5.6 + rand() * 1.2) * scale;
    return (3.8 + rand() * 0.9) * scale;
  }
  // Story 2: Night stalk heights in grid cells
  if (sizeTier === 'small') return Math.round((15 + rand() * 9) * scale);
  if (sizeTier === 'hero') return Math.round((44 + rand() * 16) * scale);
  return Math.round((26 + rand() * 12) * scale);
}

// ---------------------------------------------------------------------------
// Botanical Cross-Stitch Builders
// ---------------------------------------------------------------------------

/**
 * Story 0: Sculptural 5-lobed ruffled Fuzhou hibiscus with organic scale variety
 * (from delicate 48px accent blossoms up to 165px velvety museum hero blooms!).
 */
function buildHibiscusSpecimen({
  headGx,
  headGy,
  baseRow,
  radius = 7,
  rand,
  withStem = true,
  isBud = false,
  startDelay = 0,
}) {
  const stitches = [];
  const occupied = new Set();
  const pushCell = (gx, gy, color, delay, allowOverwrite = false) => {
    const ix = Math.round(gx);
    const iy = Math.round(gy);
    const key = `${ix},${iy}`;
    if (!allowOverwrite && occupied.has(key)) return;
    occupied.add(key);
    stitches.push({ gx: ix, gy: iy, color, delay });
  };

  let curDelay = startDelay;

  // 1. Slender organic rising stem + crisp cross-stitch foliage
  if (withStem && baseRow > headGy + 2) {
    const stemHeight = baseRow - headGy;
    const bendAmp = (rand() - 0.5) * Math.min(6, stemHeight * 0.12);
    const bendFreq = 0.55 + rand() * 0.85;
    const stemStepDelay = Math.min(0.013, 0.36 / Math.max(1, stemHeight));

    const stemXAt = (t) => headGx + Math.sin(t * Math.PI * bendFreq) * bendAmp;
    let nextLeafStep = 4 + Math.floor(rand() * 4);
    let leafDir = rand() > 0.5 ? 1 : -1;

    for (let step = 0; step <= stemHeight; step++) {
      const t = step / Math.max(1, stemHeight);
      const gy = Math.round(baseRow - step);
      const gx = Math.round(stemXAt(1 - t));
      const c =
        step % 5 === 0
          ? PALETTE_HIBISCUS.stemLight
          : step % 2 === 0
          ? PALETTE_HIBISCUS.stemMid
          : PALETTE_HIBISCUS.stemDark;
      pushCell(gx, gy, c, curDelay + step * stemStepDelay);

      if (radius > 8.5 && t < 0.45 && rand() > 0.4) {
        pushCell(
          gx + (rand() > 0.5 ? 1 : -1),
          gy,
          PALETTE_HIBISCUS.stemDark,
          curDelay + step * stemStepDelay + 0.015
        );
      }

      if (step === nextLeafStep && step < stemHeight - Math.max(3, Math.round(radius * 0.5))) {
        const dir = leafDir;
        leafDir = -leafDir;
        nextLeafStep += 7 + Math.floor(rand() * 6);
        const leafLen = Math.round(2.5 + rand() * 3.2);
        const leafDelay = curDelay + step * stemStepDelay + 0.03;
        for (let l = 1; l <= leafLen; l++) {
          const lx = gx + dir * l;
          const ly = gy - Math.floor(l * 0.52);
          const lc =
            l === leafLen
              ? PALETTE_HIBISCUS.leafHighlight
              : l % 2 === 0
              ? PALETTE_HIBISCUS.stemLight
              : PALETTE_HIBISCUS.stemMid;
          pushCell(lx, ly, lc, leafDelay + l * 0.018);
          if (l >= 2 && l < leafLen) {
            pushCell(lx, ly + 1, PALETTE_HIBISCUS.stemDark, leafDelay + l * 0.02);
          }
        }
      }
    }
    curDelay += stemHeight * stemStepDelay;
  }

  // 2. Closed crimson bud variant
  if (isBud) {
    const budCells = [
      [0, 2, PALETTE_HIBISCUS.stemMid],
      [-1, 1, PALETTE_HIBISCUS.stemLight],
      [0, 1, PALETTE_HIBISCUS.stemMid],
      [1, 1, PALETTE_HIBISCUS.stemDark],
      [-1, 0, PALETTE_HIBISCUS.petalShadow],
      [0, 0, PALETTE_HIBISCUS.petalMid],
      [1, 0, PALETTE_HIBISCUS.petalDeep],
      [-1, -1, PALETTE_HIBISCUS.petalBright],
      [0, -1, PALETTE_HIBISCUS.petalHighlight],
      [1, -1, PALETTE_HIBISCUS.petalMid],
      [0, -2, PALETTE_HIBISCUS.petalBright],
      [0, -3, PALETTE_HIBISCUS.petalDeep],
    ];
    budCells.forEach(([dx, dy, color], idx) => {
      pushCell(headGx + dx, headGy + dy, color, curDelay + idx * 0.02, true);
    });
    return stitches;
  }

  // 3. Full lush sculpted Fuzhou hibiscus blossom (rich velvety shading like f_08_5.jpg!)
  const petalCount = radius > 9 ? 6 : 5;
  const phase = rand() * Math.PI * 2;
  const phase2 = rand() * Math.PI * 2;
  const aspectX = 0.94 + rand() * 0.16;
  const aspectY = 0.90 + rand() * 0.16;
  const maxR = Math.ceil(radius * 1.24);
  const coreR = Math.max(1.0, radius * 0.24);
  const stamenRingMin = coreR * 0.42;
  const stamenRingMax = coreR * 1.05;

  const flowerCells = [];
  for (let dy = -maxR; dy <= maxR; dy++) {
    for (let dx = -maxR; dx <= maxR; dx++) {
      const nx = dx / aspectX;
      const ny = dy / aspectY;
      const dist = Math.hypot(nx, ny);
      const angle = Math.atan2(ny, nx);

      // Soft scalloped multi-petal botanical silhouette (round & plush, zero spiky stars!)
      const lobe =
        0.88 +
        0.105 * Math.sin(petalCount * angle + phase) +
        0.048 * Math.cos(3 * angle + phase2) +
        0.03 * Math.sin(petalCount * 2 * angle + phase2);
      const edgeR = radius * lobe;

      if (dist <= edgeR) {
        const normDist = dist / Math.max(0.01, edgeR);
        const light = -(nx * 0.52 + ny * 0.62) / Math.max(1, radius);
        const crease = Math.sin(petalCount * angle + phase);

        let color;
        if (dist < coreR) {
          // Deep velvet charcoal heart + golden-ochre pollen cross-stitches (f_08_5.jpg!)
          const isStamen =
            dist >= stamenRingMin &&
            dist <= stamenRingMax &&
            ((Math.abs(dx * 3 + dy * 5)) % 3 === 0) &&
            rand() > 0.36;
          if (isStamen) {
            color = rand() > 0.45 ? PALETTE_HIBISCUS.stamenBright : PALETTE_HIBISCUS.stamenGold;
          } else {
            color = dist < coreR * 0.62 ? PALETTE_HIBISCUS.centerDark : PALETTE_HIBISCUS.centerMid;
          }
        } else if (dist < radius * 0.37) {
          color = rand() > 0.32 ? PALETTE_HIBISCUS.throat : PALETTE_HIBISCUS.petalDeep;
        } else if (normDist > 0.87) {
          color =
            light > 0.14
              ? PALETTE_HIBISCUS.petalBright
              : light > -0.14
              ? PALETTE_HIBISCUS.petalMid
              : PALETTE_HIBISCUS.petalDeep;
        } else {
          // Layered satin/cross-stitch silk shading with petal fold depth
          const foldShadow = Math.pow(Math.max(0, -crease), 1.5) * 0.38;
          const shade = light * 0.52 + crease * 0.24 - foldShadow + (rand() - 0.5) * 0.20;
          if (shade > 0.34) color = PALETTE_HIBISCUS.petalHighlight;
          else if (shade > 0.08) color = PALETTE_HIBISCUS.petalBright;
          else if (shade > -0.18) color = PALETTE_HIBISCUS.petalMid;
          else if (shade > -0.38) color = PALETTE_HIBISCUS.petalShadow;
          else color = PALETTE_HIBISCUS.petalDeep;
        }

        const orderKey = normDist + ((angle + Math.PI) / (Math.PI * 2)) * 0.16;
        flowerCells.push({
          gx: headGx + dx,
          gy: headGy + dy,
          color,
          orderKey,
        });
      }
    }
  }

  flowerCells.sort((a, b) => a.orderKey - b.orderKey);
  const perStitchDelay = Math.min(0.006, 0.55 / Math.max(1, flowerCells.length));
  flowerCells.forEach((cell, idx) => {
    pushCell(cell.gx, cell.gy, cell.color, curDelay + idx * perStitchDelay, true);
  });

  // Subtle green cross-stitch leaf / calyx accent tucked beside lower rim
  const calyxY = headGy + Math.round(radius * 0.78);
  pushCell(headGx - 1, calyxY, PALETTE_HIBISCUS.stemMid, curDelay + 0.03);
  pushCell(headGx, calyxY + 1, PALETTE_HIBISCUS.stemLight, curDelay + 0.05);
  pushCell(headGx + 1, calyxY, PALETTE_HIBISCUS.stemDark, curDelay + 0.06);

  return stitches;
}

/**
 * Story 1: Crisp 5-petal single-petal white Fuzhou jasmine cluster (`单瓣茉莉`).
 */
function buildJasmineFlowerCluster({ cx, cy, size = 3.8, rand, startDelay = 0, withLeaves = true }) {
  const stitches = [];
  const occupied = new Set();
  const pushCell = (gx, gy, color, delay, allowOverwrite = false) => {
    const ix = Math.round(gx);
    const iy = Math.round(gy);
    const key = `${ix},${iy}`;
    if (!allowOverwrite && occupied.has(key)) return;
    occupied.add(key);
    stitches.push({ gx: ix, gy: iy, color, delay });
  };

  if (withLeaves) {
    const leafCount = size > 4.6 ? 4 : 3;
    const baseAng = rand() * Math.PI * 2;
    for (let li = 0; li < leafCount; li++) {
      const ang = baseAng + (li * Math.PI * 2) / leafCount + (rand() - 0.5) * 0.45;
      const len = Math.round(size * 0.9 + rand() * 2.1);
      for (let t = 1; t <= len; t++) {
        const lx = cx + Math.cos(ang) * (size * 0.62 + t * 0.85);
        const ly = cy + Math.sin(ang) * (size * 0.62 + t * 0.85);
        const perpX = -Math.sin(ang);
        const perpY = Math.cos(ang);
        const lc =
          t === len
            ? PALETTE_JASMINE.leafBright
            : t % 2 === 0
            ? PALETTE_JASMINE.leafLight
            : PALETTE_JASMINE.leafMid;
        pushCell(lx, ly, lc, startDelay + li * 0.03 + t * 0.015);
        if (t >= 2 && t < len) {
          pushCell(lx + perpX * 0.9, ly + perpY * 0.9, PALETTE_JASMINE.leafDark, startDelay + li * 0.03 + t * 0.018);
          pushCell(lx - perpX * 0.9, ly - perpY * 0.9, PALETTE_JASMINE.leafMid, startDelay + li * 0.03 + t * 0.02);
        }
      }
    }
  }

  const phase = rand() * Math.PI * 2;
  const maxR = Math.ceil(size * 1.24);
  const petals = [];

  for (let dy = -maxR; dy <= maxR; dy++) {
    for (let dx = -maxR; dx <= maxR; dx++) {
      const dist = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      // Distinct 5-petal white Fuzhou single-petal jasmine (`f_19_6.jpg`)
      const petalWave = Math.abs(Math.cos(2.5 * (ang + phase)));
      const star = Math.pow(petalWave, 1.35);
      const edgeR = size * (0.42 + 0.72 * star);

      if (dist <= edgeR) {
        let color;
        if (dist <= Math.max(0.95, size * 0.24)) {
          color = dist < size * 0.14 ? PALETTE_JASMINE.heartGold : PALETTE_JASMINE.heartAmber;
        } else if (dist <= size * 0.44) {
          color = rand() > 0.35 ? PALETTE_JASMINE.petalWarm : PALETTE_JASMINE.petalSage;
        } else {
          const light = -(dx * 0.45 + dy * 0.55) / Math.max(1, size);
          if (light > 0.10) color = PALETTE_JASMINE.petalWhite;
          else if (light > -0.20) color = PALETTE_JASMINE.petalWarm;
          else color = rand() > 0.42 ? PALETTE_JASMINE.petalSage : PALETTE_JASMINE.petalShadow;
        }
        petals.push({ gx: cx + dx, gy: cy + dy, color, dist });
      }
    }
  }

  petals.sort((a, b) => a.dist - b.dist);
  petals.forEach((p, idx) => {
    pushCell(p.gx, p.gy, p.color, startDelay + 0.04 + idx * 0.009, true);
  });

  return stitches;
}

/**
 * Story 1: Graceful curved jasmine vine garland + fine organic hairline tendrils (`f_16_8.jpg` & `f_19_6.jpg`).
 */
function buildJasmineVine({ points, rand, startDelay = 0, flowerEvery = 14 }) {
  const stitches = [];
  const vineCoords = [];
  for (let seg = 0; seg < points.length - 1; seg++) {
    const p0 = points[seg];
    const p1 = points[seg + 1];
    const steps = Math.max(10, Math.ceil(Math.hypot(p1.x - p0.x, p1.y - p0.y) * 1.4));
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const sag = Math.sin(u * Math.PI) * (p0.sag ?? 4.0);
      const gx = Math.round(p0.x + (p1.x - p0.x) * u);
      const gy = Math.round(p0.y + (p1.y - p0.y) * u + sag);
      if (
        vineCoords.length === 0 ||
        vineCoords[vineCoords.length - 1].gx !== gx ||
        vineCoords[vineCoords.length - 1].gy !== gy
      ) {
        vineCoords.push({ gx, gy });
      }
    }
  }

  vineCoords.forEach((pt, idx) => {
    const d = startDelay + idx * 0.01;
    // Sparse delicate stitched vine runner (matching airy elegance of f_16_8.jpg)
    if (idx % 2 === 0) {
      const c =
        idx % 6 === 0
          ? PALETTE_JASMINE.vineLight
          : idx % 4 === 0
          ? PALETTE_JASMINE.vineMid
          : PALETTE_JASMINE.vineDark;
      stitches.push({ gx: pt.gx, gy: pt.gy, color: c, delay: d });
    }

    if (idx > 3 && idx % 7 === 0) {
      const side = idx % 14 === 0 ? 1 : -1;
      stitches.push(
        { gx: pt.gx, gy: pt.gy + side, color: PALETTE_JASMINE.leafDark, delay: d + 0.03 },
        { gx: pt.gx + 1, gy: pt.gy + side * 2, color: PALETTE_JASMINE.leafMid, delay: d + 0.05 },
        { gx: pt.gx + 2, gy: pt.gy + side * 2, color: PALETTE_JASMINE.leafLight, delay: d + 0.07 }
      );
    }

    if (idx > 4 && idx < vineCoords.length - 3 && idx % flowerEvery === Math.floor(flowerEvery / 2)) {
      // Varied 3-tier scale blossoms along the vine (small buds, medium blooms, large clusters!)
      const tierRoll = rand();
      const jSize =
        tierRoll > 0.72
          ? 5.2 + rand() * 1.1
          : tierRoll > 0.35
          ? 3.7 + rand() * 0.9
          : 2.5 + rand() * 0.7;
      const cluster = buildJasmineFlowerCluster({
        cx: pt.gx + (rand() - 0.5) * 3.0,
        cy: pt.gy + (rand() - 0.5) * 3.0,
        size: jSize,
        rand,
        startDelay: d + 0.04,
        withLeaves: rand() > 0.25,
      });
      stitches.push(...cluster);
    }
  });

  return stitches;
}

/**
 * Story 1: Painterly bottom moss & grass meadow with burnt-amber wildflower tips (`f_19_6.jpg`).
 */
function buildMossBed({ cols, rows, startCol, rand, startDelay = 0.2, heightScale = 1 }) {
  const stitches = [];
  const totalSpan = Math.max(1, cols - startCol);

  for (let gx = startCol; gx <= cols; gx++) {
    const progress = (gx - startCol) / totalSpan;
    const taper = Math.pow(Math.min(1, progress * 1.5), 0.68);
    const wave =
      0.56 +
      0.26 * Math.sin(gx * 0.14 + 0.6) +
      0.18 * Math.cos(gx * 0.35 - 1.1) +
      rand() * 0.36;
    const maxHeight = Math.round((6 + wave * 20) * taper * heightScale);

    const colDelay = startDelay + progress * 0.42 + rand() * 0.1;
    const isAmberTip = rand() > 0.68;
    const isReedCol = !isAmberTip && rand() > 0.55;

    for (let h = 0; h < maxHeight; h++) {
      const gy = rows - h;
      const heightRatio = h / Math.max(1, maxHeight);

      if (heightRatio > 0.58 && rand() > 0.62) continue;
      if (heightRatio > 0.80 && rand() > 0.44) continue;

      let color;
      if (heightRatio < 0.28) {
        color = rand() > 0.45 ? PALETTE_JASMINE.mossDeep : PALETTE_JASMINE.mossDark;
      } else if (heightRatio < 0.58) {
        const r = rand();
        if (r < 0.42) color = PALETTE_JASMINE.mossMid;
        else if (r < 0.72) color = PALETTE_JASMINE.mossDark;
        else if (r < 0.88) color = PALETTE_JASMINE.mossLight;
        else color = PALETTE_JASMINE.reedUmber;
      } else if (heightRatio < 0.82) {
        if (isAmberTip) {
          color = rand() > 0.45 ? PALETTE_JASMINE.mossRust : PALETTE_JASMINE.reedOchre;
        } else if (isReedCol) {
          color = rand() > 0.45 ? PALETTE_JASMINE.reedOchre : PALETTE_JASMINE.reedGold;
        } else {
          color = rand() > 0.4 ? PALETTE_JASMINE.mossLight : PALETTE_JASMINE.mossBright;
        }
      } else {
        // Vibrant burnt-amber & ochre botanical tips over emerald moss (exact f_19_6.jpg look!)
        if (isAmberTip) {
          color = rand() > 0.42 ? PALETTE_JASMINE.reedEmber : PALETTE_JASMINE.reedWarm;
        } else if (isReedCol) {
          color = rand() > 0.45 ? PALETTE_JASMINE.reedGold : PALETTE_JASMINE.reedOchre;
        } else {
          color = PALETTE_JASMINE.mossBright;
        }
      }

      stitches.push({ gx, gy, color, delay: colDelay + h * 0.014 });
    }
  }

  return stitches;
}

/**
 * Story 2: Tall graceful violet, amethyst & ivory night blossom spire (`f_22_0.jpg`).
 */
function buildNightStalk({ baseGx, baseRow, height = 34, rand, startDelay = 0 }) {
  const stitches = [];
  const occupied = new Set();
  const pushCell = (gx, gy, color, delay, overwrite = false) => {
    const ix = Math.round(gx);
    const iy = Math.round(gy);
    const key = `${ix},${iy}`;
    if (!overwrite && occupied.has(key)) return;
    occupied.add(key);
    stitches.push({ gx: ix, gy: iy, color, delay });
  };

  const lean = (rand() - 0.5) * 4.2;
  const swayPhase = rand() * Math.PI * 2;
  const stepDelay = Math.min(0.014, 0.46 / Math.max(1, height));
  const xAt = (t) => baseGx + lean * t * t + Math.sin(t * Math.PI * 1.15 + swayPhase) * 1.25;

  // Slender sage-moss basal leaves
  const basalLeafCount = 2 + Math.floor(rand() * 2);
  for (let b = 0; b < basalLeafCount; b++) {
    const dir = b % 2 === 0 ? -1 : 1;
    const len = Math.round(4 + rand() * 5.5);
    for (let l = 1; l <= len; l++) {
      const lx = baseGx + dir * Math.round(l * 0.42 + (l > 3 ? 1 : 0));
      const ly = baseRow - l;
      const lc = l > len * 0.65 ? PALETTE_NIGHT.leafMossBright : PALETTE_NIGHT.leafMoss;
      pushCell(lx, ly, lc, startDelay + l * 0.015);
    }
  }

  // Slender upright stem + tiered nocturnal lavender/amethyst florets
  const bloomStart = Math.round(height * 0.36);
  for (let h = 0; h <= height; h++) {
    const t = h / Math.max(1, height);
    const gx = Math.round(xAt(t));
    const gy = baseRow - h;
    const d = startDelay + h * stepDelay;

    const stemC =
      h % 4 === 0
        ? PALETTE_NIGHT.stemLight
        : h % 2 === 0
        ? PALETTE_NIGHT.stemMid
        : PALETTE_NIGHT.stemDark;
    pushCell(gx, gy, stemC, d);

    if (h >= bloomStart) {
      const bt = (h - bloomStart) / Math.max(1, height - bloomStart);
      const widthEnvelope = Math.sin(Math.pow(bt, 0.76) * Math.PI) * 2.8 + (1 - bt) * 0.9;
      const halfW = Math.max(0, Math.round(widthEnvelope));

      if (bt < 0.92 && h % 4 === 0 && rand() > 0.72) continue;

      for (let dx = -halfW; dx <= halfW; dx++) {
        if (Math.abs(dx) === halfW && rand() > 0.6) continue;
        const edgeDist = Math.abs(dx) / Math.max(1, halfW + 0.5);
        const r = rand();

        let color;
        if (bt > 0.86) {
          color = r > 0.48 ? PALETTE_NIGHT.ivorySoft : PALETTE_NIGHT.lilacSoft;
        } else if (dx < 0 && edgeDist > 0.45 && r > 0.38) {
          color = r > 0.72 ? PALETTE_NIGHT.ivoryLight : PALETTE_NIGHT.lilacSoft;
        } else if (r < 0.22) {
          color = PALETTE_NIGHT.violetDeep;
        } else if (r < 0.44) {
          color = PALETTE_NIGHT.violetShadow;
        } else if (r < 0.68) {
          color = PALETTE_NIGHT.amethystMid;
        } else if (r < 0.85) {
          color = PALETTE_NIGHT.lavenderBright;
        } else if (r < 0.94) {
          color = PALETTE_NIGHT.periwinkle;
        } else {
          color = PALETTE_NIGHT.ivoryLight;
        }

        pushCell(gx + dx, gy, color, d + Math.abs(dx) * 0.016 + 0.015, true);
      }
    }
  }

  return stitches;
}

// ---------------------------------------------------------------------------
// StoryGardenCanvas Controller Class (V2)
// ---------------------------------------------------------------------------
export class StoryGardenCanvas {
  /**
   * @param {HTMLCanvasElement|HTMLElement|object} targetOrOpts
   * @param {object} [maybeOpts]
   */
  constructor(targetOrOpts, maybeOpts = {}) {
    let opts = maybeOpts;
    let target = targetOrOpts;

    if (
      targetOrOpts &&
      !(targetOrOpts instanceof HTMLElement) &&
      typeof targetOrOpts === 'object'
    ) {
      opts = targetOrOpts;
      target = opts.canvas || opts.container || null;
    }

    this.options = opts;
    this.stories = Array.isArray(opts.stories) ? opts.stories : null;
    this.onPlant = typeof opts.onPlant === 'function' ? opts.onPlant : null;
    this.storyIndex = this._normalizeStoryIndex(opts.storyIndex ?? 0);
    this.reducedMotion = Boolean(opts.reducedMotion);
    this.screenshotMode = Boolean(opts.screenshotMode);
    this.customCellSize = opts.cellSize || null;

    // Mount canvas
    if (target instanceof HTMLCanvasElement) {
      this.canvas = target;
      this.ownsCanvas = false;
      this.container = target.parentElement || document.body;
    } else {
      this.container = target || document.body;
      this.canvas = document.createElement('canvas');
      this.canvas.className = 'story-garden-canvas';
      this.canvas.style.cssText =
        'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:auto;';
      this.container.appendChild(this.canvas);
      this.ownsCanvas = true;
    }

    this.ctx = this.canvas.getContext('2d', { alpha: false });

    // Persistent offscreen caches
    this.backdropBuffer = null;
    this.settledCanvas = document.createElement('canvas');
    this.settledCtx = this.settledCanvas.getContext('2d');

    // Viewport & Grid state
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.cellSize = 7;
    this.cols = 0;
    this.rows = 0;

    // Botanical & atmospheric simulation state
    this.elapsed = 0;
    this.activeStitches = [];
    this.plantedRecords = [];
    this.spirals = [];
    this.soundArcs = [];     // V2 delicate concentric hairline sound-wave arcs (f_08_5.jpg!)
    this.rainDrops = [];
    this.waterRipples = [];
    this.smokeTendrils = [];
    this.nightStars = [];
    this.lanternSparks = [];
    this.vineLines = [];     // Delicate hairline organic curved vine connectors (f_16_8.jpg)
    this.ambientTimer = 0;

    // Subtle pointer-glide hover-trail planting tracker (~220px of smooth glide)
    this._glide = {
      lastX: null,
      lastY: null,
      accumDist: 0,
      lastPlantTime: 0,
      tierCursor: 0,
    };

    // Smooth circular red `PLANT` cursor state (f_08_5.jpg)
    this.cursor = {
      visible: false,
      suppressed: false,
      x: -200,
      y: -200,
      tx: -200,
      ty: -200,
      pulse: 0,
      angle: 0,
    };

    this._externalPointer = false;
    this._lastPlantStamp = { time: 0, x: -999, y: -999 };
    this._pointerDownPos = null;
    this._rafId = null;
    this._lastFrameTime = 0;
    this._active = false;
    this._disposed = false;
    this._hasInitialized = false;
    this._populatedInstant = false;

    this._onResize = this.resize.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
    this._onPointerLeave = this._handlePointerLeave.bind(this);
    this._tick = this._tick.bind(this);

    this.resize();
    this._attachListeners();
    this._hasInitialized = true;

    if (this.screenshotMode || this.reducedMotion) {
      this.instantPopulate(this.storyIndex);
    } else {
      this._initStoryScene(this.storyIndex, false);
    }
  }

  _normalizeStoryIndex(idx) {
    if (idx === 'crimson' || idx === 'red-silence') return 0;
    if (idx === 'forest' || idx === 'after-rain') return 1;
    if (idx === 'indigo' || idx === 'night-thread') return 2;
    const n = Number(idx);
    if (Number.isFinite(n)) return ((Math.round(n) % 3) + 3) % 3;
    return 0;
  }

  _getCopyZone() {
    if (this.width >= 820) {
      return {
        minX: 0,
        maxX: this.width * 0.448,
        minY: 0,
        maxY: this.height * 0.88,
      };
    }
    return {
      minX: 0,
      maxX: this.width,
      minY: 0,
      maxY: this.height * 0.48,
    };
  }

  _inCopyZone(px, py) {
    const z = this._getCopyZone();
    return px >= z.minX && px <= z.maxX && py >= z.minY && py <= z.maxY;
  }

  resize() {
    if (this._disposed) return;
    const canvasRect = this.canvas.getBoundingClientRect();
    const contRect = this.container.getBoundingClientRect();
    const measuredW = canvasRect.width > 10 ? canvasRect.width : contRect.width;
    const measuredH = canvasRect.height > 10 ? canvasRect.height : contRect.height;
    const w = Math.max(320, Math.round(measuredW || window.innerWidth));
    const h = Math.max(320, Math.round(measuredH || window.innerHeight));
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const cellSize = this.customCellSize || (w < 680 ? 6 : w >= 1680 ? 8 : 7);

    const sizeChanged =
      w !== this.width || h !== this.height || dpr !== this.dpr || cellSize !== this.cellSize;

    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.cellSize = cellSize;
    this.cols = Math.ceil(w / cellSize);
    this.rows = Math.ceil(h / cellSize);

    if (sizeChanged) {
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      this.settledCanvas.width = Math.round(w * dpr);
      this.settledCanvas.height = Math.round(h * dpr);
      this.settledCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      this._rebuildBackdrop();
      if (this._hasInitialized) {
        if (this._populatedInstant || this.screenshotMode || this.reducedMotion) {
          this.instantPopulate(this.storyIndex, { preserveUserPlants: true });
        } else {
          this._rehydrateLiveGarden();
        }
      }
    }
  }

  _rehydrateLiveGarden() {
    const saved = [...this.plantedRecords];
    this._initStoryScene(this.storyIndex, false);
    if (saved.length > 0) {
      this.plantedRecords = saved;
      const rand = createSeededRandom(9001 + this.storyIndex * 313);
      for (const rec of saved) {
        const gx = Math.round(rec.nx * this.cols);
        const gy = Math.round(rec.ny * this.rows);
        const cells = this._generatePlantCells(gx, gy, rand, 0, rec.tier || 'medium');
        this._bakeStitchesImmediately(cells);
      }
    }
    this.render();
  }

  _rebuildBackdrop() {
    this.backdropBuffer = createBackdropBuffer(
      this.width,
      this.height,
      this.storyIndex,
      this.cellSize,
      this.dpr,
      { glowX: 0.72, glowY: 0.50 }
    );
  }

  _clearSettledLayer() {
    this.settledCtx.clearRect(0, 0, this.width, this.height);
  }

  /**
   * Switch story ecosystem cleanly (`0 = 坊巷红焙`, `1 = 烟山雨窨`, `2 = 双杭夜炭`).
   * In live mode (`instant: false`), starts CLEAN with only 2–3 airy anchor sprouts
   * so the visitor organically paints the garden via pointer glide & clicks!
   */
  setStory(storyIndex, { instant = false } = {}) {
    const next = this._normalizeStoryIndex(storyIndex);
    this.storyIndex = next;
    this.plantedRecords = [];
    this._resetGlideState();

    const rect = this.canvas.getBoundingClientRect();
    if (
      rect.width > 10 &&
      (Math.round(rect.width) !== this.width || Math.round(rect.height) !== this.height)
    ) {
      const prevInit = this._hasInitialized;
      this._hasInitialized = false;
      this.resize();
      this._hasInitialized = prevInit;
    }
    this._rebuildBackdrop();

    if (instant || this.screenshotMode || this.reducedMotion) {
      this.instantPopulate(next);
    } else {
      this._populatedInstant = false;
      this._initStoryScene(next, false);
    }
    this.render();
  }

  _resetGlideState() {
    this._glide.lastX = null;
    this._glide.lastY = null;
    this._glide.accumDist = 0;
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
    if (this.reducedMotion) {
      if (this._rafId != null) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      this.instantPopulate(this.storyIndex, { preserveUserPlants: true });
    } else if (this._active && !this.screenshotMode && this._rafId == null) {
      this._lastFrameTime = performance.now();
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  setScreenshotMode(flag) {
    this.screenshotMode = Boolean(flag);
    if (this.screenshotMode) {
      this.cursor.visible = false;
      this.instantPopulate(this.storyIndex, { preserveUserPlants: true });
    }
  }

  setActive(active) {
    const next = Boolean(active);
    if (next) {
      this.resize();
      this._resetGlideState();
      if (!this._active) this.start();
    } else {
      this.cursor.visible = false;
      this._resetGlideState();
      if (this._active) this.stop();
    }
  }

  start() {
    if (this._disposed || this._active) return;
    this._active = true;
    this._lastFrameTime = performance.now();
    this.render();
    if (!this.reducedMotion && !this.screenshotMode) {
      this._rafId = requestAnimationFrame(this._tick);
    }
  }

  stop() {
    this._active = false;
    if (this._rafId != null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  pause() {
    this.stop();
  }

  resume() {
    this.start();
  }

  /**
   * Art-directed, airy, gallery-balanced composition for `?screenshot=1` & `?reducedMotion=1`
   * matching exact visual density of f_08_5.jpg, f_19_6.jpg, and f_22_0.jpg while
   * keeping the left editorial pocket 100% calm!
   */
  instantPopulate(storyIndex = this.storyIndex, { preserveUserPlants = false } = {}) {
    this.storyIndex = this._normalizeStoryIndex(storyIndex);
    this._populatedInstant = true;
    const savedUserPlants = preserveUserPlants ? [...this.plantedRecords] : [];
    this._rebuildBackdrop();
    this._initStoryScene(this.storyIndex, true);

    if (savedUserPlants.length > 0) {
      this.plantedRecords = savedUserPlants;
      const rand = createSeededRandom(9001 + this.storyIndex * 313);
      for (const rec of savedUserPlants) {
        const gx = Math.round(rec.nx * this.cols);
        const gy = Math.round(rec.ny * this.rows);
        const cells = this._generatePlantCells(gx, gy, rand, 0, rec.tier || 'medium');
        this._bakeStitchesImmediately(cells);
      }
    }

    this.render();
  }

  /**
   * Populate either:
   *  - `instant === false` (V2 Live Discovery): Clean serene dyed linen + ONLY 2–3 airy anchor
   *    stems growing softly over the first ~1.5s, inviting user glide & click planting!
   *  - `instant === true` (QA / Screenshot): Airy, art-directed 3-tier scale gallery composition
   *    matching f_08_5.jpg, f_19_6.jpg, and f_22_0.jpg.
   */
  _initStoryScene(storyIndex, instant = false) {
    this.elapsed = 0;
    this.ambientTimer = 0;
    this.activeStitches = [];
    this.spirals = [];
    this.soundArcs = [];
    this.rainDrops = [];
    this.waterRipples = [];
    this.smokeTendrils = [];
    this.nightStars = [];
    this.lanternSparks = [];
    this.vineLines = [];
    this._clearSettledLayer();

    const rand = createSeededRandom(20262 + storyIndex * 7919);
    const isDesktop = this.width >= 820;
    const safeMinCol = isDesktop ? Math.ceil(this.cols * 0.455) : Math.ceil(this.cols * 0.04);
    const safeSpan = Math.max(12, this.cols - safeMinCol);

    if (storyIndex === 0) {
      // -----------------------------------------------------------------------
      // STORY 0: 坊巷红焙 · RED SILENCE (matching f_08_5.jpg!)
      // -----------------------------------------------------------------------
      const specs = instant
        ? isDesktop
          ? [
              // Airy 3-tier scale composition: delicate small (~48px), lush medium (~96px),
              // and monumental velvety HERO hibiscus blooms (~160px) framing bottom-right!
              { fx: 0.460, fy: 0.72, tier: 'small', delay: 0 },
              { fx: 0.495, fy: 0.78, tier: 'small', delay: 0 },
              { fx: 0.480, fy: 0.88, tier: 'medium', delay: 0 },
              { fx: 0.562, fy: 0.90, tier: 'hero', delay: 0 },
              { fx: 0.618, fy: 0.85, tier: 'medium', delay: 0 },
              { fx: 0.588, fy: 0.73, tier: 'small', delay: 0 },
              { fx: 0.802, fy: 0.82, tier: 'medium', delay: 0 },
              { fx: 0.892, fy: 0.88, tier: 'hero', delay: 0 },
              { fx: 0.962, fy: 0.91, tier: 'medium', delay: 0 },
            ]
          : [
              { fx: 0.16, fy: 0.88, tier: 'medium', delay: 0 },
              { fx: 0.44, fy: 0.90, tier: 'hero', delay: 0 },
              { fx: 0.76, fy: 0.86, tier: 'medium', delay: 0 },
              { fx: 0.88, fy: 0.74, tier: 'small', delay: 0 },
            ]
        : // Live mode: CLEAN crimson linen with ONLY 3 gentle anchor blooms rising over 1.5s!
          isDesktop
          ? [
              { fx: 0.545, fy: 0.89, tier: 'hero', delay: 0.22 },
              { fx: 0.482, fy: 0.81, tier: 'small', delay: 0.72 },
              { fx: 0.888, fy: 0.88, tier: 'medium', delay: 1.05 },
            ]
          : [
              { fx: 0.24, fy: 0.89, tier: 'medium', delay: 0.25 },
              { fx: 0.78, fy: 0.87, tier: 'small', delay: 0.80 },
            ];

      for (const s of specs) {
        const r = getTierRadius(0, s.tier, this.cellSize, rand);
        const cells = buildHibiscusSpecimen({
          headGx: Math.round(s.fx * this.cols),
          headGy: Math.round(s.fy * this.rows),
          baseRow: this.rows + 1,
          radius: r,
          rand,
          withStem: true,
          isBud: false,
          startDelay: instant ? 0 : s.delay,
        });
        if (instant) this._bakeStitchesImmediately(cells);
        else this._enqueueStitches(cells);
      }

      if (instant) {
        // Subtle gallery acoustic arcs echoing f_08_5.jpg in upper-mid open space
        this.soundArcs.push({
          x: this.width * (isDesktop ? 0.545 : 0.5),
          y: this.height * (isDesktop ? 0.47 : 0.65),
          radius: 56,
          maxRadius: 112,
          alpha: 0.42,
          age: 0.6,
          life: 999,
          persistent: true,
        });
        // Delicate subtle crimson stitch spiral in upper right breathing room
        this.spirals.push({
          x: this.width * (isDesktop ? 0.865 : 0.80),
          y: this.height * (isDesktop ? 0.23 : 0.60),
          maxRadius: isDesktop ? 48 : 34,
          turns: 3.8,
          progress: 0.88,
          age: 1.5,
          life: 999,
          persistent: true,
          rotation: -0.35,
        });
      }
    } else if (storyIndex === 1) {
      // -----------------------------------------------------------------------
      // STORY 1: 烟山雨窨 · AFTER RAIN (matching f_16_8.jpg & f_19_6.jpg!)
      // -----------------------------------------------------------------------
      const dropCount = isDesktop ? 76 : 40;
      for (let i = 0; i < dropCount; i++) {
        this.rainDrops.push(this._createRainDrop(rand, true));
      }

      if (instant) {
        // Airy arching white jasmine vine garlands + organic hairline curves (f_19_6.jpg)
        const vinePaths = isDesktop
          ? [
              [
                { x: this.cols * 0.45, y: this.rows * 0.14, sag: 3.5 },
                { x: this.cols * 0.61, y: this.rows * 0.11, sag: 4.0 },
                { x: this.cols * 0.78, y: this.rows * 0.16, sag: 4.5 },
                { x: this.cols * 0.94, y: this.rows * 0.34, sag: 3.5 },
              ],
              [
                { x: this.cols * 0.54, y: this.rows * 0.35, sag: 4.5 },
                { x: this.cols * 0.74, y: this.rows * 0.31, sag: 4.0 },
                { x: this.cols * 0.93, y: this.rows * 0.58, sag: 3.0 },
              ],
            ]
          : [
              [
                { x: this.cols * 0.08, y: this.rows * 0.54, sag: 3.5 },
                { x: this.cols * 0.52, y: this.rows * 0.50, sag: 4.0 },
                { x: this.cols * 0.94, y: this.rows * 0.62, sag: 2.5 },
              ],
            ];

        vinePaths.forEach((pts) => {
          this.vineLines.push(pts.map((p) => ({ x: p.x * this.cellSize, y: p.y * this.cellSize })));
          const cells = buildJasmineVine({ points: pts, rand, startDelay: 0, flowerEvery: 15 });
          this._bakeStitchesImmediately(cells);
        });

        // Painterly bottom moss bed with burnt-amber tips (f_19_6.jpg)
        const mossStartCol = isDesktop ? Math.floor(this.cols * 0.36) : 0;
        const mossStitches = buildMossBed({
          cols: this.cols,
          rows: this.rows,
          startCol: mossStartCol,
          rand,
          startDelay: 0,
          heightScale: 1,
        });
        this._bakeStitchesImmediately(mossStitches);

        const initialRipples = isDesktop
          ? [
              { fx: 0.48, fy: 0.74, r: 30, alpha: 0.60 },
              { fx: 0.64, fy: 0.80, r: 44, alpha: 0.58 },
              { fx: 0.86, fy: 0.76, r: 34, alpha: 0.56 },
            ]
          : [
              { fx: 0.32, fy: 0.82, r: 28, alpha: 0.56 },
              { fx: 0.72, fy: 0.80, r: 34, alpha: 0.54 },
            ];
        for (const rp of initialRipples) {
          this.waterRipples.push({
            x: this.width * rp.fx,
            y: this.height * rp.fy,
            radius: rp.r,
            maxRadius: 58,
            rings: 3,
            alpha: rp.alpha,
            speed: 18,
            persistent: true,
          });
        }
      } else {
        // Live mode: CLEAN misty forest linen + rain + 2 delicate anchor jasmine blooms & gentle low moss!
        const anchorBlooms = isDesktop
          ? [
              { fx: 0.86, fy: 0.24, tier: 'medium', d: 0.35 },
              { fx: 0.92, fy: 0.52, tier: 'hero', d: 0.85 },
              { fx: 0.56, fy: 0.22, tier: 'small', d: 1.25 },
            ]
          : [
              { fx: 0.78, fy: 0.58, tier: 'medium', d: 0.35 },
              { fx: 0.24, fy: 0.62, tier: 'small', d: 0.90 },
            ];
        for (const b of anchorBlooms) {
          const cells = buildJasmineFlowerCluster({
            cx: Math.round(b.fx * this.cols),
            cy: Math.round(b.fy * this.rows),
            size: getTierRadius(1, b.tier, this.cellSize, rand),
            rand,
            startDelay: b.d,
            withLeaves: true,
          });
          this._enqueueStitches(cells);
        }

        // Subtle awakening moss along the very bottom right edge (grows fuller as user plants!)
        const mossStartCol = isDesktop ? Math.floor(this.cols * 0.46) : 0;
        const lowMoss = buildMossBed({
          cols: this.cols,
          rows: this.rows,
          startCol: mossStartCol,
          rand,
          startDelay: 0.55,
          heightScale: 0.58,
        });
        this._enqueueStitches(lowMoss);
      }
    } else {
      // -----------------------------------------------------------------------
      // STORY 2: 双杭夜炭 · NIGHT THREAD (matching f_22_0.jpg!)
      // -----------------------------------------------------------------------
      const rowScale = Math.max(0.7, Math.min(1.15, this.rows / 128));
      const stalkSpecs = instant
        ? isDesktop
          ? [
              // Airy sculptural lavender/amethyst clusters matching f_22_0.jpg
              { fx: 0.442, h: 24, delay: 0 },
              { fx: 0.482, h: 36, delay: 0 },
              { fx: 0.522, h: 28, delay: 0 },
              { fx: 0.564, h: 46, delay: 0 },
              { fx: 0.608, h: 52, delay: 0 },
              { fx: 0.715, h: 26, delay: 0 },
              { fx: 0.836, h: 48, delay: 0 },
              { fx: 0.892, h: 34, delay: 0 },
              { fx: 0.946, h: 44, delay: 0 },
            ]
          : [
              { fx: 0.14, h: 28, delay: 0 },
              { fx: 0.42, h: 36, delay: 0 },
              { fx: 0.76, h: 42, delay: 0 },
              { fx: 0.90, h: 30, delay: 0 },
            ]
        : // Live mode: CLEAN midnight indigo + ONLY 3 gentle anchor spires!
          isDesktop
          ? [
              { fx: 0.575, h: 44, delay: 0.25 },
              { fx: 0.848, h: 48, delay: 0.75 },
              { fx: 0.924, h: 30, delay: 1.15 },
            ]
          : [
              { fx: 0.26, h: 30, delay: 0.30 },
              { fx: 0.82, h: 38, delay: 0.85 },
            ];

      for (const st of stalkSpecs) {
        const cells = buildNightStalk({
          baseGx: Math.round(st.fx * this.cols),
          baseRow: this.rows + 1,
          height: Math.round(st.h * rowScale),
          rand,
          startDelay: instant ? 0 : st.delay,
        });
        if (instant) this._bakeStitchesImmediately(cells);
        else this._enqueueStitches(cells);
      }

      // Sparse twinkling sky cross-stitches outside copy pocket
      const starCount = isDesktop ? 36 : 20;
      for (let i = 0; i < starCount; i++) {
        const gx = safeMinCol + Math.floor(rand() * safeSpan);
        const gy = Math.floor((0.05 + rand() * 0.56) * this.rows);
        this.nightStars.push({
          gx,
          gy,
          color:
            i % 4 === 0
              ? PALETTE_NIGHT.ivoryLight
              : i % 2 === 0
              ? PALETTE_NIGHT.starCool
              : PALETTE_NIGHT.starViolet,
          phase: rand() * Math.PI * 2,
          speed: 1.1 + rand() * 1.9,
          baseAlpha: 0.22 + rand() * 0.44,
        });
      }

      // Warm golden Shuanghang lantern sparks drifting softly upward
      const sparkCount = isDesktop ? 16 : 9;
      for (let i = 0; i < sparkCount; i++) {
        const sx =
          (isDesktop ? 0.48 : 0.08) * this.width +
          rand() * (isDesktop ? 0.48 : 0.84) * this.width;
        const sy = (0.30 + rand() * 0.65) * this.height;
        this.lanternSparks.push({
          x: sx,
          y: sy,
          vy: -(6 + rand() * 9),
          driftAmp: 6 + rand() * 11,
          driftFreq: 0.45 + rand() * 0.6,
          phase: rand() * Math.PI * 2,
          color:
            i % 3 === 0
              ? PALETTE_NIGHT.lanternWarm
              : i % 2 === 0
              ? PALETTE_NIGHT.lanternGold
              : PALETTE_NIGHT.lanternAmber,
          alpha: 0.40 + rand() * 0.42,
        });
      }

      // Delicate rising charcoal-roast smoke curls (`双杭夜炭`)
      const smokeSeeds = isDesktop
        ? [
            { fx: 0.865, fy: 0.36, h: 145, amp: 10, strands: 3, phase: 0.2 },
            { fx: 0.555, fy: 0.48, h: 120, amp: 8, strands: 3, phase: 2.1 },
          ]
        : [{ fx: 0.80, fy: 0.66, h: 100, amp: 8, strands: 3, phase: 0.5 }];

      for (const sm of smokeSeeds) {
        this.smokeTendrils.push({
          x: this.width * sm.fx,
          y: this.height * sm.fy,
          height: sm.h,
          amp: sm.amp,
          strands: sm.strands,
          phase: sm.phase,
          age: instant ? 2.2 : 0,
          life: 999,
          persistent: true,
          alpha: 0.34,
        });
      }
    }
  }

  _createRainDrop(rand, scatterY = false) {
    const x = rand() * (this.width * 1.15);
    const y = scatterY ? rand() * this.height : -40 - rand() * 120;
    const depth = 0.45 + rand() * 0.55;
    return {
      x,
      y,
      length: 16 + depth * 32,
      speed: 250 + depth * 270,
      slant: -0.23 - rand() * 0.05,
      alpha: 0.22 + depth * 0.46,
      splashY: this.height * (0.74 + rand() * 0.19),
      color: depth > 0.8 ? '#d6ebe0' : depth > 0.6 ? '#9ec0b0' : '#688c7b',
    };
  }

  _enqueueStitches(cells) {
    const baseTime = this.elapsed;
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      this.activeStitches.push({
        gx: c.gx,
        gy: c.gy,
        color: c.color,
        startTime: baseTime + (c.delay || 0),
        duration: 0.22,
      });
    }
  }

  _bakeStitchesImmediately(cells) {
    const opts = { dpr: this.dpr };
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      if (c.gx < -2 || c.gx > this.cols + 2 || c.gy < -2 || c.gy > this.rows + 2) continue;
      drawCrossStitch(this.settledCtx, c.gx, c.gy, this.cellSize, c.color, 1, opts);
    }
  }

  _pickNextSizeTier(source = 'click') {
    // Organic rhythmic 3-tier variety: glides prefer airy small/medium, clicks cycle medium/hero/small!
    const clickCycle = ['medium', 'hero', 'small', 'medium', 'hero'];
    const glideCycle = ['small', 'medium', 'small', 'medium', 'hero'];
    const arr = source === 'glide' ? glideCycle : clickCycle;
    const tier = arr[this._glide.tierCursor % arr.length];
    this._glide.tierCursor += 1;
    return tier;
  }

  _generatePlantCells(gx, gy, rand, startDelay = 0, sizeTier = 'medium') {
    const param = getTierRadius(this.storyIndex, sizeTier, this.cellSize, rand);

    if (this.storyIndex === 0) {
      const withStem = gy > this.rows * 0.34;
      const stemDrop =
        sizeTier === 'hero'
          ? Math.round(18 + rand() * 20)
          : sizeTier === 'small'
          ? Math.round(12 + rand() * 14)
          : Math.round(15 + rand() * 18);
      return buildHibiscusSpecimen({
        headGx: gx,
        headGy: gy,
        baseRow: Math.min(this.rows + 1, gy + stemDrop),
        radius: param,
        rand,
        withStem,
        isBud: sizeTier === 'small' && rand() > 0.72,
        startDelay,
      });
    }

    if (this.storyIndex === 1) {
      const cells = buildJasmineFlowerCluster({
        cx: gx,
        cy: gy,
        size: param,
        rand,
        startDelay,
        withLeaves: true,
      });
      if (sizeTier !== 'small') {
        const angle = rand() * Math.PI * 2;
        const companion = buildJasmineFlowerCluster({
          cx: gx + Math.round(Math.cos(angle) * (param * 1.35)),
          cy: gy + Math.round(Math.sin(angle) * (param * 1.15)),
          size: Math.max(2.3, param * 0.64),
          rand,
          startDelay: startDelay + 0.12,
          withLeaves: false,
        });
        return cells.concat(companion);
      }
      return cells;
    }

    // Story 2: Varied-height violet/amethyst night spire
    return buildNightStalk({
      baseGx: gx,
      baseRow: Math.min(this.rows + 1, gy + Math.round(param * 0.52)),
      height: param,
      rand,
      startDelay,
    });
  }

  /**
   * Update custom circular crimson `PLANT` cursor from external coordinator (`main.js`)
   * AND organically trigger subtle pointer-glide hover-trail blooms every ~220px!
   */
  setPointer(clientX, clientY, visible = true) {
    if (this._disposed) return;
    this._externalPointer = true;
    if (!visible || this.screenshotMode) {
      this.cursor.visible = false;
      this._resetGlideState();
      if (this.reducedMotion && this._active) this.render();
      return;
    }

    const rect = this.canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;

    if (!this.cursor.visible) {
      this.cursor.x = lx;
      this.cursor.y = ly;
    }
    this.cursor.tx = lx;
    this.cursor.ty = ly;
    this.cursor.visible = true;

    this._processGlideTrail(lx, ly, clientX, clientY);

    if (this.reducedMotion && this._active) {
      this.cursor.x = lx;
      this.cursor.y = ly;
      this.render();
    }
  }

  /**
   * Subtle hover-trail planting: gliding ~220px across the open garden organically sprouts
   * a small/medium embroidered bloom + gentle acoustic hairline wave arcs + melodic note!
   */
  _processGlideTrail(lx, ly, clientX, clientY) {
    if (this.reducedMotion || this.screenshotMode || !this._active) return;
    if (this._glide.lastX === null || this._glide.lastY === null) {
      this._glide.lastX = lx;
      this._glide.lastY = ly;
      return;
    }

    const stepDist = Math.hypot(lx - this._glide.lastX, ly - this._glide.lastY);
    this._glide.lastX = lx;
    this._glide.lastY = ly;

    // Ignore huge jumps (pointer re-entry) or micro jitter
    if (stepDist < 1 || stepDist > 180) return;

    // Protect left editorial text zone from unsolicited hover-trail clutter
    if (this._inCopyZone(lx, ly)) return;

    // Keep clear of top-right CLOSE & bottom-right SOUND toggle
    if (lx > this.width - 140 && ly < 84) return;
    if (lx > this.width - 170 && ly > this.height - 68) return;

    this._glide.accumDist += stepDist;
    const now = performance.now();
    if (this._glide.accumDist >= 220 && now - this._glide.lastPlantTime >= 420) {
      this._glide.accumDist = 0;
      this._glide.lastPlantTime = now;
      // Gently offset bloom slightly behind cursor trail for natural hand-planted grace
      const jitterX = (Math.random() - 0.5) * 26;
      const jitterY = (Math.random() - 0.5) * 22;
      this.plantAtLocal(
        Math.max(this.width * 0.46, Math.min(this.width - 28, lx + jitterX)),
        Math.max(44, Math.min(this.height - 28, ly + jitterY)),
        clientX,
        clientY,
        { source: 'glide' }
      );
    }
  }

  /**
   * Plant a new embroidered flower + sound-wave arcs + signature accent at viewport coords.
   * Emits `onPlant(storyIndex, clientX, clientY, sizeTier)`.
   */
  plantAt(clientX, clientY, opts = null) {
    const rect = this.canvas.getBoundingClientRect();
    return this.plantAtLocal(clientX - rect.left, clientY - rect.top, clientX, clientY, opts);
  }

  plantAtLocal(x, y, clientX = null, clientY = null, opts = null) {
    if (this._disposed) return false;

    const now = performance.now();
    if (
      now - this._lastPlantStamp.time < 65 &&
      Math.hypot(x - this._lastPlantStamp.x, y - this._lastPlantStamp.y) < 5
    ) {
      return false;
    }
    this._lastPlantStamp = { time: now, x, y };

    const rect = this.canvas.getBoundingClientRect();
    const vx = clientX ?? rect.left + x;
    const vy = clientY ?? rect.top + y;
    const source = opts?.source || 'click';
    const sizeTier = opts?.sizeTier || this._pickNextSizeTier(source);

    const gx = Math.round(x / this.cellSize);
    const gy = Math.round(y / this.cellSize);
    const rand = createSeededRandom(
      Math.floor(x * 73 + y * 139 + this.elapsed * 1000 + this.plantedRecords.length * 997)
    );

    this.plantedRecords.push({
      nx: x / Math.max(1, this.width),
      ny: y / Math.max(1, this.height),
      tier: sizeTier,
    });

    const cells = this._generatePlantCells(gx, gy, rand, 0, sizeTier);
    if (this.reducedMotion || this.screenshotMode) {
      this._bakeStitchesImmediately(cells);
    } else {
      this._enqueueStitches(cells);
    }

    // V2 signature acoustic sound-wave arcs `( ( ) )` radiating from cursor/bloom (f_08_5.jpg!)
    const arcOriginX = this.cursor.visible ? this.cursor.x : x;
    const arcOriginY = this.cursor.visible ? this.cursor.y : y;
    this.soundArcs.push({
      x: arcOriginX,
      y: arcOriginY,
      radius: 26,
      maxRadius: sizeTier === 'hero' ? 142 : sizeTier === 'medium' ? 112 : 84,
      alpha: source === 'glide' ? 0.54 : 0.78,
      age: 0,
      life: 1.45,
      persistent: false,
    });

    // Story-specific signature atmospheric accent
    if (this.storyIndex === 0) {
      if (source === 'click' || rand() > 0.55) {
        this.spirals.push({
          x,
          y,
          maxRadius: sizeTier === 'hero' ? 68 : 44 + rand() * 18,
          turns: 3.4 + rand() * 1.1,
          progress: this.reducedMotion ? 0.9 : 0.01,
          age: 0,
          life: 4.8,
          persistent: false,
          rotation: rand() * Math.PI * 2,
        });
      }
    } else if (this.storyIndex === 1) {
      this.waterRipples.push({
        x,
        y,
        radius: 6,
        maxRadius: sizeTier === 'hero' ? 84 : 58 + rand() * 20,
        rings: 3,
        alpha: 0.82,
        speed: 35,
        persistent: false,
      });
    } else {
      this.smokeTendrils.push({
        x,
        y,
        height: 105 + rand() * 55,
        amp: 9 + rand() * 5,
        strands: 3,
        phase: rand() * Math.PI * 2,
        age: 0,
        life: 5.8,
        persistent: false,
        alpha: 0.46,
      });
      const sparkBurst = sizeTier === 'hero' ? 7 : 4;
      for (let i = 0; i < sparkBurst; i++) {
        this.lanternSparks.push({
          x: x + (rand() - 0.5) * 34,
          y: y + (rand() - 0.5) * 20,
          vy: -(14 + rand() * 18),
          driftAmp: 8 + rand() * 12,
          driftFreq: 0.8 + rand() * 0.8,
          phase: rand() * Math.PI * 2,
          color: i % 2 === 0 ? PALETTE_NIGHT.lanternWarm : PALETTE_NIGHT.lanternGold,
          alpha: 0.85,
          ephemeral: true,
          age: 0,
          life: 3.2 + rand() * 1.4,
        });
      }
    }

    this.cursor.pulse = source === 'glide' ? 0.65 : 1;

    // Emit melodic callback: onPlant(storyIndex, clientX, clientY, sizeTier)
    if (this.onPlant) {
      try {
        this.onPlant(this.storyIndex, vx, vy, sizeTier);
      } catch {
        // Keep rendering resilient
      }
    }

    if (this.reducedMotion || this.screenshotMode || !this._active) {
      this.render();
    }
    return true;
  }

  // -------------------------------------------------------------------------
  // Direct Pointer Fallback (when used standalone without external coordinator)
  // -------------------------------------------------------------------------
  _isInteractiveUiTarget(el) {
    if (!el || !(el instanceof Element)) return false;
    return Boolean(
      el.closest(
        'button, a, input, textarea, select, dialog, [role="button"], [data-no-plant], .no-plant'
      )
    );
  }

  _handlePointerMove(e) {
    if (this._externalPointer) return;
    if (this.screenshotMode || e.pointerType === 'touch') {
      this.cursor.visible = false;
      return;
    }
    const rect = this.canvas.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    const inside = lx >= 0 && ly >= 0 && lx <= rect.width && ly <= rect.height;
    if (!inside) {
      this.cursor.visible = false;
      this._resetGlideState();
      return;
    }

    if (!this.cursor.visible) {
      this.cursor.x = lx;
      this.cursor.y = ly;
    }
    this.cursor.tx = lx;
    this.cursor.ty = ly;
    this.cursor.suppressed = this._isInteractiveUiTarget(e.target);
    this.cursor.visible = !this.cursor.suppressed;

    if (this.cursor.visible) {
      this._processGlideTrail(lx, ly, e.clientX, e.clientY);
    }
  }

  _handlePointerDown(e) {
    if (e.button !== 0 && e.pointerType !== 'touch') return;
    if (this._isInteractiveUiTarget(e.target)) {
      this._pointerDownPos = null;
      return;
    }
    this._pointerDownPos = { x: e.clientX, y: e.clientY, time: performance.now() };
  }

  _handlePointerUp(e) {
    if (!this._pointerDownPos) return;
    const dx = e.clientX - this._pointerDownPos.x;
    const dy = e.clientY - this._pointerDownPos.y;
    const dist = Math.hypot(dx, dy);
    const dt = performance.now() - this._pointerDownPos.time;
    this._pointerDownPos = null;

    if (dist < 7 && dt < 480 && !this._isInteractiveUiTarget(e.target)) {
      const rect = this.canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && ly >= 0 && lx <= rect.width && ly <= rect.height) {
        this.plantAtLocal(lx, ly, e.clientX, e.clientY, { source: 'click' });
      }
    }
  }

  _handlePointerLeave() {
    this.cursor.visible = false;
    this._resetGlideState();
  }

  _attachListeners() {
    window.addEventListener('resize', this._onResize, { passive: true });
    this._eventTarget = this.canvas;
    this.canvas.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.canvas.addEventListener('pointerdown', this._onPointerDown, { passive: true });
    this.canvas.addEventListener('pointerup', this._onPointerUp, { passive: true });
    this.canvas.addEventListener('pointerleave', this._onPointerLeave, { passive: true });
  }

  _detachListeners() {
    window.removeEventListener('resize', this._onResize);
    if (this._eventTarget) {
      this._eventTarget.removeEventListener('pointermove', this._onPointerMove);
      this._eventTarget.removeEventListener('pointerdown', this._onPointerDown);
      this._eventTarget.removeEventListener('pointerup', this._onPointerUp);
      this._eventTarget.removeEventListener('pointerleave', this._onPointerLeave);
    }
  }

  // -------------------------------------------------------------------------
  // Animation Loop (60fps)
  // -------------------------------------------------------------------------
  _tick(now) {
    if (!this._active || this._disposed) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - this._lastFrameTime) / 1000));
    this._lastFrameTime = now;

    this._update(dt);
    this.render();

    this._rafId = requestAnimationFrame(this._tick);
  }

  _update(dt) {
    this.elapsed += dt;
    this.ambientTimer += dt;

    // 1. Settle completed stitches onto offscreen canvas for O(1) steady-state cost
    if (this.activeStitches.length > 0) {
      const remaining = [];
      const opts = { dpr: this.dpr };
      for (let i = 0; i < this.activeStitches.length; i++) {
        const st = this.activeStitches[i];
        const age = this.elapsed - st.startTime;
        if (age >= st.duration) {
          if (st.gx >= -2 && st.gx <= this.cols + 2 && st.gy >= -2 && st.gy <= this.rows + 2) {
            drawCrossStitch(this.settledCtx, st.gx, st.gy, this.cellSize, st.color, 1, opts);
          }
        } else {
          remaining.push(st);
        }
      }
      this.activeStitches = remaining;
    }

    // 2. Update expanding acoustic hairline sound-wave arcs `( ( ) )`
    for (let i = this.soundArcs.length - 1; i >= 0; i--) {
      const arc = this.soundArcs[i];
      if (arc.persistent) continue;
      arc.age += dt;
      const p = Math.min(1, arc.age / arc.life);
      const ease = 1 - Math.pow(1 - p, 2.4);
      arc.radius = 26 + ease * (arc.maxRadius - 26);
      if (arc.age >= arc.life) {
        this.soundArcs.splice(i, 1);
      }
    }

    // 3. Story-specific ambient dynamics
    if (this.storyIndex === 0) {
      for (let i = this.spirals.length - 1; i >= 0; i--) {
        const sp = this.spirals[i];
        sp.age += dt;
        sp.progress = Math.min(1, sp.progress + dt * 0.44);
        sp.rotation += dt * 0.08;
        if (!sp.persistent && sp.age > sp.life) {
          this.spirals.splice(i, 1);
        }
      }
    } else if (this.storyIndex === 1) {
      for (let i = 0; i < this.rainDrops.length; i++) {
        const d = this.rainDrops[i];
        d.x += d.slant * d.speed * dt;
        d.y += d.speed * dt;

        if (d.y >= d.splashY) {
          if (
            d.x >= this.width * 0.44 &&
            d.x <= this.width * 0.98 &&
            this.waterRipples.length < 10
          ) {
            this.waterRipples.push({
              x: d.x,
              y: d.y,
              radius: 4,
              maxRadius: 34 + Math.random() * 28,
              rings: Math.random() > 0.4 ? 3 : 2,
              alpha: 0.52 + Math.random() * 0.22,
              speed: 19 + Math.random() * 11,
              persistent: false,
            });
          }
          d.x = Math.random() * (this.width * 1.18);
          d.y = -20 - Math.random() * 90;
          d.splashY = this.height * (0.74 + Math.random() * 0.21);
        }
      }

      for (let i = this.waterRipples.length - 1; i >= 0; i--) {
        const rp = this.waterRipples[i];
        if (rp.persistent) continue;
        rp.radius += rp.speed * dt;
        if (rp.radius >= rp.maxRadius) {
          this.waterRipples.splice(i, 1);
        }
      }
    } else {
      for (let i = this.smokeTendrils.length - 1; i >= 0; i--) {
        const sm = this.smokeTendrils[i];
        sm.age += dt;
        if (!sm.persistent && sm.age >= sm.life) {
          this.smokeTendrils.splice(i, 1);
        }
      }

      for (let i = this.lanternSparks.length - 1; i >= 0; i--) {
        const sp = this.lanternSparks[i];
        sp.y += sp.vy * dt;
        if (sp.ephemeral) {
          sp.age += dt;
          if (sp.age >= sp.life) {
            this.lanternSparks.splice(i, 1);
            continue;
          }
        } else if (sp.y < this.height * 0.08) {
          sp.y = this.height * (0.88 + Math.random() * 0.14);
          sp.x = this.width * (0.48 + Math.random() * 0.48);
        }
      }
    }

    // 4. Smooth spring lerp for circular crimson `PLANT` cursor
    const lerp = 1 - Math.pow(0.001, dt);
    this.cursor.x += (this.cursor.tx - this.cursor.x) * Math.min(1, lerp * 0.35 + 0.18);
    this.cursor.y += (this.cursor.ty - this.cursor.y) * Math.min(1, lerp * 0.35 + 0.18);
    this.cursor.angle += dt * 0.28;
    if (this.cursor.pulse > 0) {
      this.cursor.pulse = Math.max(0, this.cursor.pulse - dt * 2.8);
    }
  }

  // -------------------------------------------------------------------------
  // Render Pipeline
  // -------------------------------------------------------------------------
  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // 1. Cached hand-loomed woven ramie-linen Aida backdrop
    if (this.backdropBuffer) {
      ctx.drawImage(this.backdropBuffer, 0, 0, w, h);
    } else {
      ctx.fillStyle = STORY_THEMES[this.storyIndex].base;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Story background atmosphere
    if (this.storyIndex === 1) {
      this._renderRainThreads(ctx);
      this._renderDelicateVineHairlines(ctx);
    } else if (this.storyIndex === 2) {
      this._renderNightStars(ctx);
      this._renderSmokeTendrils(ctx);
    }

    // 3. Settled cross-stitch embroidery layer
    ctx.drawImage(this.settledCanvas, 0, 0, w, h);

    // 4. Actively sewing stitches
    if (this.activeStitches.length > 0) {
      const opts = { dpr: this.dpr };
      for (let i = 0; i < this.activeStitches.length; i++) {
        const st = this.activeStitches[i];
        const age = this.elapsed - st.startTime;
        if (age <= 0) continue;
        const t = Math.min(1, age / st.duration);
        if (t < 0.45) {
          drawHalfStitch(ctx, st.gx, st.gy, this.cellSize, st.color, 1, t / 0.45);
        } else {
          const p = (t - 0.45) / 0.55;
          const ease = 1 - Math.pow(1 - p, 3);
          drawCrossStitch(ctx, st.gx, st.gy, this.cellSize, st.color, 0.35 + 0.65 * ease, {
            ...opts,
            scale: 0.86 + 0.14 * ease,
          });
        }
      }
    }

    // 5. Foreground poetic accents
    if (this.storyIndex === 0) {
      this._renderCrimsonSpirals(ctx);
    } else if (this.storyIndex === 1) {
      this._renderWaterRipples(ctx);
    } else {
      this._renderLanternSparks(ctx);
    }

    // 6. Delicate expanding concentric acoustic hairline arcs `( ( ) )` (f_08_5.jpg!)
    this._renderSoundArcs(ctx);

    // 7. Crisp red circular `PLANT` cursor
    if (this.cursor.visible && !this.screenshotMode) {
      this._renderPlantCursor(ctx);
    }
  }

  _renderDelicateVineHairlines(ctx) {
    if (this.vineLines.length === 0) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(116, 152, 114, 0.32)';
    ctx.lineWidth = 1.0;
    for (let i = 0; i < this.vineLines.length; i++) {
      const pts = this.vineLines[i];
      if (pts.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) {
        const prev = pts[k - 1];
        const cur = pts[k];
        const mx = (prev.x + cur.x) * 0.5;
        const my = (prev.y + cur.y) * 0.5 + 16;
        ctx.quadraticCurveTo(mx, my, cur.x, cur.y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  _renderSoundArcs(ctx) {
    if (this.soundArcs.length === 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < this.soundArcs.length; i++) {
      const arc = this.soundArcs[i];
      const lifeRatio = arc.persistent ? 0.35 : Math.min(1, arc.age / arc.life);
      const fade = arc.persistent ? arc.alpha : arc.alpha * Math.pow(1 - lifeRatio, 1.35);
      if (fade <= 0.01) continue;

      // Render 2–3 nested delicate curved parentheses arcs `(` ... `)` matching f_08_5.jpg
      const rings = arc.persistent ? [0, 32, 66] : [0, 26];
      for (let k = 0; k < rings.length; k++) {
        const r = arc.radius + rings[k];
        const ringAlpha = fade * (1 - k * 0.28);
        if (ringAlpha <= 0.01) continue;

        ctx.globalAlpha = ringAlpha;
        ctx.strokeStyle = 'rgba(244, 236, 228, 0.78)';
        ctx.lineWidth = k === 0 ? 1.05 : 0.85;

        const span = 0.42 + k * 0.06; // delicate ~±25° vertical parenthesis curve
        // Right parenthesis `)`
        ctx.beginPath();
        ctx.arc(arc.x, arc.y, r, -span, span);
        ctx.stroke();

        // Left parenthesis `(`
        ctx.beginPath();
        ctx.arc(arc.x, arc.y, r, Math.PI - span, Math.PI + span);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  _renderCrimsonSpirals(ctx) {
    if (this.spirals.length === 0) return;
    ctx.save();
    for (let i = 0; i < this.spirals.length; i++) {
      const sp = this.spirals[i];
      const fadeOut = sp.persistent
        ? 1
        : sp.age > sp.life * 0.65
        ? Math.max(0, 1 - (sp.age - sp.life * 0.65) / (sp.life * 0.35))
        : 1;
      const alpha = fadeOut * 0.76;
      if (alpha <= 0.01) continue;

      const maxTheta = sp.turns * Math.PI * 2 * sp.progress;
      const b = sp.maxRadius / (sp.turns * Math.PI * 2);

      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.rotate(sp.rotation);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = PALETTE_HIBISCUS.spiralBright;
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      ctx.setLineDash([5, 3]);

      ctx.beginPath();
      for (let theta = 0; theta <= maxTheta; theta += 0.14) {
        const r = b * theta;
        const px = Math.cos(theta) * r;
        const py = Math.sin(theta) * r;
        if (theta === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.globalAlpha = alpha * 0.28;
      ctx.strokeStyle = PALETTE_HIBISCUS.spiralSoft;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  _renderRainThreads(ctx) {
    if (this.rainDrops.length === 0) return;
    const copyZone = this._getCopyZone();

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.1;

    for (let i = 0; i < this.rainDrops.length; i++) {
      const d = this.rainDrops[i];
      const inLeftCopy =
        d.x >= copyZone.minX &&
        d.x <= copyZone.maxX &&
        d.y >= copyZone.minY &&
        d.y <= copyZone.maxY;

      const alpha = inLeftCopy ? d.alpha * 0.15 : d.alpha;
      if (alpha <= 0.02) continue;

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = d.color;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.slant * d.length, d.y + d.length);
      ctx.stroke();
    }
    ctx.restore();
  }

  _renderWaterRipples(ctx) {
    if (this.waterRipples.length === 0) return;
    ctx.save();
    for (let i = 0; i < this.waterRipples.length; i++) {
      const rp = this.waterRipples[i];
      const progress = rp.radius / Math.max(1, rp.maxRadius);
      const fade = rp.persistent ? rp.alpha : rp.alpha * Math.pow(Math.max(0, 1 - progress), 1.35);
      if (fade <= 0.01) continue;

      for (let k = 0; k < rp.rings; k++) {
        const ringR = rp.radius - k * 9.5;
        if (ringR <= 2) continue;
        const ringAlpha = fade * (1 - k * 0.28);
        ctx.globalAlpha = ringAlpha;
        ctx.strokeStyle = k === 0 ? '#deefe6' : '#a8c7b8';
        ctx.lineWidth = k === 0 ? 1.2 : 0.85;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, ringR, ringR * 0.30, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  _renderNightStars(ctx) {
    if (this.nightStars.length === 0) return;
    const opts = { dpr: this.dpr };
    for (let i = 0; i < this.nightStars.length; i++) {
      const s = this.nightStars[i];
      const twinkle = this.reducedMotion
        ? 0.85
        : 0.55 + 0.45 * Math.sin(this.elapsed * s.speed + s.phase);
      drawCrossStitch(ctx, s.gx, s.gy, this.cellSize, s.color, s.baseAlpha * twinkle, opts);
    }
  }

  _renderSmokeTendrils(ctx) {
    if (this.smokeTendrils.length === 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < this.smokeTendrils.length; i++) {
      const sm = this.smokeTendrils[i];
      const fade = sm.persistent ? 1 : Math.sin(Math.min(1, sm.age / sm.life) * Math.PI);
      const baseAlpha = sm.alpha * fade;
      if (baseAlpha <= 0.01) continue;

      const tShift = this.reducedMotion ? 0 : this.elapsed * 1.1;

      for (let s = 0; s < sm.strands; s++) {
        const strandOffsetX = (s - (sm.strands - 1) * 0.5) * 6.5;
        const strandAlpha = baseAlpha * (1 - Math.abs(s - 1) * 0.24);
        ctx.lineWidth = s === 1 ? 1.3 : 0.9;

        const segs = 28;
        ctx.beginPath();
        for (let k = 0; k <= segs; k++) {
          const u = k / segs;
          const py = sm.y - u * sm.height;
          const sway =
            Math.sin(u * Math.PI * 2.6 - tShift + sm.phase + s * 0.55) *
              sm.amp *
              (0.35 + u * 0.9) +
            fbm1D(u * 2.4 + sm.phase, 2, 71) * 7 * u;
          const px = sm.x + strandOffsetX + sway;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const grad = ctx.createLinearGradient(sm.x, sm.y, sm.x, sm.y - sm.height);
        grad.addColorStop(0, 'rgba(182, 188, 236, 0)');
        grad.addColorStop(0.22, `rgba(206, 210, 246, ${strandAlpha.toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(176, 182, 232, ${(strandAlpha * 0.65).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(164, 170, 224, 0)');
        ctx.strokeStyle = grad;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  _renderLanternSparks(ctx) {
    if (this.lanternSparks.length === 0) return;
    const opts = { dpr: this.dpr };
    for (let i = 0; i < this.lanternSparks.length; i++) {
      const sp = this.lanternSparks[i];
      const driftX = this.reducedMotion
        ? 0
        : Math.sin(this.elapsed * sp.driftFreq + sp.phase) * sp.driftAmp;
      const px = sp.x + driftX;
      const py = sp.y;
      if (this._inCopyZone(px, py)) continue;

      const gx = Math.round(px / this.cellSize);
      const gy = Math.round(py / this.cellSize);
      const lifeFade = sp.ephemeral
        ? Math.max(0, 1 - sp.age / sp.life)
        : 0.65 + 0.35 * Math.sin(this.elapsed * 2.2 + sp.phase);
      const alpha = sp.alpha * lifeFade;
      if (alpha <= 0.03) continue;

      ctx.save();
      const cx = (gx + 0.5) * this.cellSize;
      const cy = (gy + 0.5) * this.cellSize;
      const glow = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, this.cellSize * 2.1);
      glow.addColorStop(0, `rgba(246, 198, 102, ${(alpha * 0.42).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(246, 198, 102, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, this.cellSize * 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawCrossStitch(ctx, gx, gy, this.cellSize, sp.color, alpha, opts);
    }
  }

  _renderPlantCursor(ctx) {
    const theme = STORY_THEMES[this.storyIndex];
    const x = this.cursor.x;
    const y = this.cursor.y;
    const pulse = this.cursor.pulse;
    const baseRadius = 21 + pulse * 5;
    // Signature crisp red `PLANT` ring across all 3 stories matching f_08_5 / f_16_8 / f_22_0!
    const redRing = 'rgba(224, 46, 52, 0.90)';

    ctx.save();
    ctx.translate(x, y);

    if (pulse > 0.02) {
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius + (1 - pulse) * 16, 0, Math.PI * 2);
      ctx.strokeStyle = redRing;
      ctx.globalAlpha = pulse * 0.52;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.globalAlpha = 0.24;
    ctx.fillStyle = theme.base;
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius, 0, Math.PI * 2);
    ctx.fill();

    // Crisp signature red circular ring
    ctx.globalAlpha = 0.94;
    ctx.strokeStyle = redRing;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp centered micro `PLANT` label
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#e84348';
    ctx.font = '600 8px "Inter", "SF Mono", ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = 'PLANT';
    const spacing = 1.4;
    const totalW = ctx.measureText(label).width + spacing * (label.length - 1);
    let penX = -totalW * 0.5;
    for (let i = 0; i < label.length; i++) {
      const ch = label[i];
      const cw = ctx.measureText(ch).width;
      ctx.fillText(ch, penX + cw * 0.5, 0.4);
      penX += cw + spacing;
    }

    ctx.restore();
  }

  destroy() {
    if (this._disposed) return;
    this._disposed = true;
    this.stop();
    this._detachListeners();
    if (this.ownsCanvas && this.canvas.parentElement) {
      this.canvas.parentElement.removeChild(this.canvas);
    }
    this.backdropBuffer = null;
    this.activeStitches = [];
    this.spirals = [];
    this.soundArcs = [];
    this.rainDrops = [];
    this.waterRipples = [];
    this.smokeTendrils = [];
    this.nightStars = [];
    this.lanternSparks = [];
    this.vineLines = [];
  }

  dispose() {
    this.destroy();
  }
}

export default StoryGardenCanvas;
