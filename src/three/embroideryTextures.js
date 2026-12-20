import * as THREE from 'three';

/**
 * V3 Museum-Grade Procedural PBR Textures for 《闽都三宝 · MINDU & BLOOM》
 * Authentic Fuzhou Intangible Heritage Sculptures:
 * - NO. 01: 脱胎葫芦漆瓶 (Double-Gourd Bodiless Lacquer Vase) — chalky matte obsidian urushi, carved collar petals,
 *           crimson Fuzhou hibiscus cross-stitch cuff, antique gold N°01 / 壹 on lower back belly
 * - NO. 02: 半展福州油纸伞 (Half-Open Fuzhou Oil-Paper Umbrella) — matte charcoal-obsidian oiled mulberry paper
 *           with 24 rib creases, gold hem hairline, direct-stitched ivory Fuzhou jasmine & sage moss, antique gold N°02 / 贰
 * - NO. 03: 寿山石博古钮方印 (Carved Shoushan Stone Seal on Ebony Plinth) — velvety black-ink Shoushan stone with
 *           subtle cinnabar seal-paste bottom sheen, royal-violet night-bloom cross-stitch panel, antique gold N°03 / 叁
 */

function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbStr(r, g, b, a = 1) {
  const rr = clamp(Math.round(r), 0, 255);
  const gg = clamp(Math.round(g), 0, 255);
  const bb = clamp(Math.round(b), 0, 255);
  return a < 1 ? `rgba(${rr},${gg},${bb},${a})` : `rgb(${rr},${gg},${bb})`;
}

function shadeRgb(rgb, factor) {
  return [
    clamp(Math.round(rgb[0] * factor), 0, 255),
    clamp(Math.round(rgb[1] * factor), 0, 255),
    clamp(Math.round(rgb[2] * factor), 0, 255),
  ];
}

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function heightBufferToNormalCanvas(heightBuf, width, height, strength = 2.6, wrapX = false) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const img = ctx.createImageData(width, height);
  const data = img.data;

  const sample = (x, y) => {
    const xx = wrapX ? ((x % width) + width) % width : clamp(x, 0, width - 1);
    const yy = clamp(y, 0, height - 1);
    return heightBuf[yy * width + xx];
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dX = tr + 2 * r + br - (tl + 2 * l + bl);
      const dY = bl + 2 * b + br - (tl + 2 * t + tr);

      let nx = -dX * strength;
      let ny = dY * strength;
      let nz = 1.0;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const idx = (y * width + x) * 4;
      data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

function heightBufferToNormalTexture(heightBuf, width, height, strength = 2.6, wrapX = false) {
  const canvas = heightBufferToNormalCanvas(heightBuf, width, height, strength, wrapX);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = wrapX ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Ultra-matte chalky obsidian lacquer / stoneware micro-grain textures (roughness 0.89..0.95).
 * Produces velvety powdery charcoal light falloff with ZERO glossy plastic glare.
 */
export function createLacquerMicroTextures() {
  const size = 256;
  const rng = createRng(40119);
  const heightBuf = new Float32Array(size * size);

  const roughCanvas = createCanvas(size, size);
  const rCtx = roughCanvas.getContext('2d', { willReadFrequently: true });
  const rImg = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const fine = (rng() - 0.5) * 0.05;
      heightBuf[y * size + x] = clamp(0.5 + fine, 0, 1);

      // Chalky ultra-matte roughness centered at 0.92 (234/255)
      const rv = clamp(Math.round((0.92 + (rng() - 0.5) * 0.05) * 255), 222, 246);
      const idx = (y * size + x) * 4;
      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }
  rCtx.putImageData(rImg, 0, 0);

  const normalMap = heightBufferToNormalTexture(heightBuf, size, size, 0.16, true);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(5, 5);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(5, 5);

  return { normalMap, roughnessMap };
}

/**
 * Woven diagonal antique-gold silk-thread texture (waist band, umbrella crown/runner wrap, hairline trim):
 * Cross-hatched braided warm antique gold threads — tactile textile warmth, NEVER shiny yellow chrome.
 */
export function createGoldCollarTextures() {
  const w = 256;
  const h = 128;
  const rng = createRng(7723);
  const heightBuf = new Float32Array(w * h);

  const colorCanvas = createCanvas(w, h);
  const cCtx = colorCanvas.getContext('2d', { willReadFrequently: true });
  const cImg = cCtx.createImageData(w, h);

  const roughCanvas = createCanvas(w, h);
  const rCtx = roughCanvas.getContext('2d', { willReadFrequently: true });
  const rImg = rCtx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    const v = y / (h - 1);
    const rimShade = v < 0.08 || v > 0.92 ? 0.66 : 1.0;

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const diagA = Math.sin((u * 36 + v * 7.5) * Math.PI * 2);
      const diagB = Math.sin((u * 36 - v * 7.5) * Math.PI * 2);
      const cordRow = Math.sin(v * 9.0 * Math.PI * 2);
      const weave = 0.5 + 0.28 * diagA + 0.18 * diagB + 0.12 * cordRow;
      const micro = (rng() - 0.5) * 0.05;
      const hh = clamp(weave * rimShade + micro, 0.08, 1);
      heightBuf[y * w + x] = hh;

      // Muted warm antique woven gold thread (#7a622a shadows .. #d4b460 crests)
      const lum = (0.56 + hh * 0.50) * rimShade;
      const idx = (y * w + x) * 4;
      cImg.data[idx] = clamp(Math.round(202 * lum), 0, 255);
      cImg.data[idx + 1] = clamp(Math.round(170 * lum), 0, 255);
      cImg.data[idx + 2] = clamp(Math.round(94 * lum), 0, 255);
      cImg.data[idx + 3] = 255;

      // Brushed woven silk-gold roughness (~0.44..0.66)
      const rv = clamp(Math.round((0.44 + (1 - hh) * 0.28) * 255), 104, 194);
      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }
  cCtx.putImageData(cImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;

  const normalMap = heightBufferToNormalTexture(heightBuf, w, h, 3.2, true);
  return { map, roughnessMap, normalMap };
}

/**
 * Twisted rustic twine / woody bark / braided silk cord normal texture.
 */
export function createBraidedCordTextures() {
  const w = 256;
  const h = 64;
  const rng = createRng(8841);
  const heightBuf = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const twistA = Math.sin((u * 34 + v * 3) * Math.PI * 2);
      const bark = Math.sin(u * Math.PI * 16 + Math.sin(v * Math.PI * 4)) * 0.25;
      heightBuf[y * w + x] = clamp(0.5 + twistA * 0.34 + bark * 0.16 + (rng() - 0.5) * 0.08, 0, 1);
    }
  }

  const normalMap = heightBufferToNormalTexture(heightBuf, w, h, 3.0, true);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(7, 1);
  return { normalMap };
}

/**
 * Draw crisp antique-gold foil N°01 / N°02 / N°03 + square Chinese seal (壹 / 贰 / 叁)
 * mapped cleanly to each Fuzhou artifact's exact physical UV proportions on the 180° back face.
 */
function drawBackFoilTypography(ctx, W, H, storyIndex, story, fillStyle, strokeStyle) {
  const stampNum = story?.number || String(storyIndex + 1).padStart(2, '0');
  const sealChar = story?.sealCn || ['壹', '贰', '叁'][storyIndex] || '壹';

  const scale = W / 2048;
  const cx = W * 0.5;

  // Exact vertical placement & aspect compensation per Fuzhou sculpture:
  // NO. 01 (Double-Gourd Vase, y = 0..2.50): centered on lower back belly (y ≈ 0.64 -> v ≈ 0.256 -> canvas cy ≈ 0.744)
  // NO. 02 (Half-Open Umbrella Canopy, arclength 0..1.44): centered on lower-mid back gore (v ≈ 0.41 -> canvas cy ≈ 0.59)
  // NO. 03 (Shoushan Stone Seal Prism, y = 0.49..1.94): centered on flat back stone face (v ≈ 0.51 -> canvas cy ≈ 0.49)
  let cyRatio = 0.735;
  let aspectCompX = 1.06;
  let mainSize = 152;
  let sealBox = 44;
  let sealFontPx = 26;
  let sealGap = 56;

  if (storyIndex === 1) {
    cyRatio = 0.57;
    aspectCompX = 0.60;
    mainSize = 204;
    sealBox = 56;
    sealFontPx = 33;
    sealGap = 72;
  } else if (storyIndex === 2) {
    cyRatio = 0.485;
    aspectCompX = 0.73;
    mainSize = 178;
    sealBox = 50;
    sealFontPx = 30;
    sealGap = 64;
  }

  const cy = cyRatio * H;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(aspectCompX * scale, scale);
  ctx.fillStyle = fillStyle;
  ctx.strokeStyle = strokeStyle;
  ctx.textBaseline = 'alphabetic';

  const serifFont = `'Cormorant Garamond', 'Didot', 'Bodoni MT', 'Playfair Display', 'Times New Roman', Georgia, serif`;

  ctx.font = `400 ${mainSize}px ${serifFont}`;
  const nMetrics = ctx.measureText('N');
  const numMetrics = ctx.measureText(stampNum);
  const degGap = mainSize * 0.34;
  const totalW = nMetrics.width + degGap + numMetrics.width;

  const startX = -totalW * 0.5;
  const baseY = mainSize * 0.14;

  ctx.fillText('N', startX, baseY);

  const degX = startX + nMetrics.width + degGap * 0.44;
  const degY = baseY - mainSize * 0.56;
  const degR = mainSize * 0.088;
  ctx.lineWidth = Math.max(4.0, mainSize * 0.028);
  ctx.beginPath();
  ctx.arc(degX, degY, degR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = Math.max(3.4, mainSize * 0.023);
  ctx.beginPath();
  ctx.moveTo(degX - degR * 1.18, degY + degR * 1.65);
  ctx.lineTo(degX + degR * 1.18, degY + degR * 1.65);
  ctx.stroke();

  ctx.fillText(stampNum, startX + nMetrics.width + degGap * 0.92, baseY);

  const sealY = baseY + sealGap;
  ctx.lineWidth = Math.max(2.4, sealBox * 0.056);
  ctx.strokeRect(-sealBox * 0.5, sealY - sealBox * 0.5, sealBox, sealBox);
  ctx.font = `500 ${sealFontPx}px 'Noto Serif SC', 'Songti SC', 'STSong', 'PingFang SC', 'Hiragino Sans GB', serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(sealChar, 0, sealY + 1);
  ctx.restore();
}

/**
 * Artifact-specific chalky ultra-matte obsidian body maps + metallic antique-gold back stamp:
 * - storyIndex 0: Bodiless Double-Gourd Lacquer Vase (subtle carved lip lotus petals + matte urushi depth)
 * - storyIndex 1: 24-Gore Oiled Mulberry-Paper Umbrella Canopy (24 rib fold creases + gold hem hairline + fibrous paper grain)
 * - storyIndex 2: Black-Ink Shoushan Stone Seal Prism (subtle mineral veining + antique cinnabar seal-paste bottom blush)
 */
export function createLacquerBodyMaps(storyIndex, story, maxAnisotropy = 8) {
  const W = 1536;
  const H = 768;
  const rng = createRng(9123 + storyIndex * 313);

  const colorCanvas = createCanvas(W, H);
  const cCtx = colorCanvas.getContext('2d');

  // Roughness map: 0.91..0.94 chalky ultra-matte obsidian base; 0.28..0.32 brushed antique gold on foil stamp
  const roughCanvas = createCanvas(W, H);
  const rCtx = roughCanvas.getContext('2d');
  rCtx.fillStyle = storyIndex === 1 ? 'rgb(230,230,230)' : 'rgb(235,235,235)';
  rCtx.fillRect(0, 0, W, H);

  // Metalness map: 0.02 dielectric matte body; 0.88 metallic antique gold foil
  const metalCanvas = createCanvas(W, H);
  const mCtx = metalCanvas.getContext('2d');
  mCtx.fillStyle = 'rgb(6,6,6)';
  mCtx.fillRect(0, 0, W, H);

  // Normal/height mask for embossing
  const nW = 768;
  const nH = 384;
  const maskCanvas = createCanvas(nW, nH);
  const sCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
  sCtx.fillStyle = '#000000';
  sCtx.fillRect(0, 0, nW, nH);

  if (storyIndex === 0) {
    // -------------------------------------------------------------------------
    // NO. 01 · Double-Gourd Bodiless Lacquer Vase (脱胎葫芦漆瓶)
    // -------------------------------------------------------------------------
    const bgGrad = cCtx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0.0, '#28292e');
    bgGrad.addColorStop(0.22, '#222327');
    bgGrad.addColorStop(0.50, '#1d1e22');
    bgGrad.addColorStop(0.84, '#18191c');
    bgGrad.addColorStop(1.0, '#131417');
    cCtx.fillStyle = bgGrad;
    cCtx.fillRect(0, 0, W, H);

    // Subtle carved Qing-style lotus-petal relief band just below the flared trumpet lip (01-lacquerware.webp!)
    const petalCount = 32;
    const petalTop = H * 0.038;
    const petalBot = H * 0.095;
    cCtx.strokeStyle = 'rgba(10, 10, 12, 0.55)';
    cCtx.lineWidth = 2.4;
    sCtx.strokeStyle = '#999999';
    sCtx.lineWidth = 2.2;
    for (let i = 0; i < petalCount; i++) {
      const x0 = (i / petalCount) * W;
      const xMid = ((i + 0.5) / petalCount) * W;
      const x1 = ((i + 1) / petalCount) * W;
      cCtx.beginPath();
      cCtx.moveTo(x0, petalTop);
      cCtx.quadraticCurveTo(xMid, petalBot, x1, petalTop);
      cCtx.stroke();

      const sx0 = (i / petalCount) * nW;
      const sxMid = ((i + 0.5) / petalCount) * nW;
      const sx1 = ((i + 1) / petalCount) * nW;
      sCtx.beginPath();
      sCtx.moveTo(sx0, nH * 0.038);
      sCtx.quadraticCurveTo(sxMid, nH * 0.095, sx1, nH * 0.038);
      sCtx.stroke();
    }

    // Delicate brushed antique-gold leaf kiss along the rolled top trumpet lip (visible even at eye level!)
    const rimGoldH = Math.round(H * 0.015);
    cCtx.fillStyle = '#dbb862';
    cCtx.fillRect(0, 0, W, rimGoldH);
    mCtx.fillStyle = 'rgb(218,218,218)';
    mCtx.fillRect(0, 0, W, rimGoldH);
    rCtx.fillStyle = 'rgb(88,88,88)';
    rCtx.fillRect(0, 0, W, rimGoldH);

    // Subtle inlaid antique-gold hairline collar right above the foot ring (v ≈ 0.042)
    const footGoldY = H * 0.955;
    cCtx.fillStyle = 'rgba(182, 148, 76, 0.72)';
    cCtx.fillRect(0, footGoldY, W, 3.5);
    mCtx.fillStyle = 'rgb(185,185,185)';
    mCtx.fillRect(0, footGoldY, W, 3.5);
    rCtx.fillStyle = 'rgb(108,108,108)';
    rCtx.fillRect(0, footGoldY, W, 3.5);
  } else if (storyIndex === 1) {
    // -------------------------------------------------------------------------
    // NO. 02 · Half-Open Fuzhou 24-Rib Oil-Paper Umbrella Canopy (半展油纸伞)
    // v = 0 -> canvas bottom (H) = scalloped outer hem; v = 1 -> canvas top (0) = crown
    // -------------------------------------------------------------------------
    const bgGrad = cCtx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0.0, '#141518'); // Tight crown shadow under ferrule
    bgGrad.addColorStop(0.16, '#232528'); // Lit domed upper shoulder
    bgGrad.addColorStop(0.54, '#1d1f22'); // Mid oiled mulberry-paper canopy
    bgGrad.addColorStop(0.88, '#17191c'); // Lower gore depth
    bgGrad.addColorStop(1.0, '#121316'); // Scalloped hem edge
    cCtx.fillStyle = bgGrad;
    cCtx.fillRect(0, 0, W, H);

    // Subtle organic mulberry-paper fiber flecks (cotton paper grain!)
    cCtx.fillStyle = 'rgba(255, 248, 232, 0.018)';
    for (let i = 0; i < 650; i++) {
      const fx = rng() * W;
      const fy = rng() * H;
      const fl = 4 + rng() * 16;
      const fa = (rng() - 0.5) * 0.9;
      cCtx.save();
      cCtx.translate(fx, fy);
      cCtx.rotate(fa);
      cCtx.fillRect(-fl * 0.5, 0, fl, 1.1);
      cCtx.restore();
    }

    // 24 radial rib creases & subtle scalloped gore shading (aligned 1:1 with 24 3D ribs!)
    const ribs = 24;
    for (let i = 0; i < ribs; i++) {
      const xRib = (i / ribs) * W;
      const goreW = W / ribs;

      // Subtle paper fold shading across each gore (slight concave trough center, crisp ridge at ribs!)
      const gGrad = cCtx.createLinearGradient(xRib, 0, xRib + goreW, 0);
      gGrad.addColorStop(0.0, 'rgba(255, 250, 240, 0.075)');
      gGrad.addColorStop(0.10, 'rgba(6, 7, 9, 0.36)');
      gGrad.addColorStop(0.50, 'rgba(255, 252, 246, 0.035)');
      gGrad.addColorStop(0.90, 'rgba(6, 7, 9, 0.36)');
      gGrad.addColorStop(1.0, 'rgba(255, 250, 240, 0.075)');
      cCtx.fillStyle = gGrad;
      cCtx.fillRect(xRib, 0, goreW, H);

      // Subtle dark-lacquered bamboo rib spine impression right along the ridge
      cCtx.fillStyle = 'rgba(46, 30, 22, 0.55)';
      cCtx.fillRect(xRib - 1.5, 0, 3.0, H);

      // Crisp normal-map rib ridge along each of the 24 bamboo ribs
      const sxRib = (i / ribs) * nW;
      sCtx.fillStyle = '#c8c8c8';
      sCtx.fillRect(sxRib - 1.2, 0, 2.4, nH);
    }

    // Concentric delicate oiled-paper reinforcement ring near hem + antique-gold hem hairline!
    const hemBorderY = H * 0.945;
    cCtx.fillStyle = 'rgba(196, 162, 86, 0.85)';
    cCtx.fillRect(0, hemBorderY, W, 4.5);
    cCtx.fillStyle = 'rgba(176, 142, 70, 0.42)';
    cCtx.fillRect(0, hemBorderY - 11, W, 2.0);
    mCtx.fillStyle = 'rgb(200,200,200)';
    mCtx.fillRect(0, hemBorderY, W, 4.5);
    rCtx.fillStyle = 'rgb(96,96,96)';
    rCtx.fillRect(0, hemBorderY, W, 4.5);

    // Subtle dark-oil crown reinforcement ring near top apex
    cCtx.fillStyle = 'rgba(18, 16, 15, 0.65)';
    cCtx.fillRect(0, 0, W, H * 0.09);
  } else {
    // -------------------------------------------------------------------------
    // NO. 03 · Carved Shoushan Stone Seal Prism (寿山石方印)
    // Velvety black-ink Shoushan stone + subtle mineral whispers + antique cinnabar seal-paste bottom edge!
    // -------------------------------------------------------------------------
    const bgGrad = cCtx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0.0, '#26272c');
    bgGrad.addColorStop(0.24, '#202126');
    bgGrad.addColorStop(0.74, '#191a1e');
    bgGrad.addColorStop(0.91, '#1d1616');
    bgGrad.addColorStop(0.965, '#3b1514'); // Subtle whisper of antique cinnabar seal paste (朱砂印泥微韵)
    bgGrad.addColorStop(1.0, '#4d1a17');
    cCtx.fillStyle = bgGrad;
    cCtx.fillRect(0, 0, W, H);

    // Delicate matte Shoushan stone mineral wisps (ultra-subtle diagonal stone grain)
    cCtx.strokeStyle = 'rgba(188, 182, 198, 0.025)';
    cCtx.lineWidth = 2.0;
    for (let i = 0; i < 48; i++) {
      const x0 = rng() * W;
      const y0 = rng() * H * 0.88;
      cCtx.beginPath();
      cCtx.moveTo(x0, y0);
      cCtx.bezierCurveTo(
        x0 + 40 + rng() * 80,
        y0 - 20 + rng() * 40,
        x0 + 110 + rng() * 90,
        y0 - 30 + rng() * 60,
        x0 + 180 + rng() * 120,
        y0 + (rng() - 0.5) * 50
      );
      cCtx.stroke();
    }

    // Subtle carved corner edge-frame inlay lines (ultra-fine antique gold framing on the stone faces)
    const topBandY = H * 0.125;
    const botBandY = H * 0.875;
    cCtx.fillStyle = 'rgba(196, 164, 88, 0.72)';
    cCtx.fillRect(0, topBandY, W, 3.0);
    cCtx.fillRect(0, botBandY, W, 3.0);
    mCtx.fillStyle = 'rgb(200,200,200)';
    mCtx.fillRect(0, topBandY, W, 3.0);
    mCtx.fillRect(0, botBandY, W, 3.0);
    rCtx.fillStyle = 'rgb(92,92,92)';
    rCtx.fillRect(0, topBandY, W, 3.0);
    rCtx.fillRect(0, botBandY, W, 3.0);
  }

  // Antique 22k brushed gold leaf gradient for N°01 / N°02 / N°03 + 壹/贰/叁 on 180° back face
  const goldGrad = cCtx.createLinearGradient(W * 0.42, H * 0.36, W * 0.58, H * 0.82);
  goldGrad.addColorStop(0, '#caa650');
  goldGrad.addColorStop(0.38, '#eed488');
  goldGrad.addColorStop(0.68, '#d6b25a');
  goldGrad.addColorStop(1, '#b8903e');
  drawBackFoilTypography(cCtx, W, H, storyIndex, story, goldGrad, goldGrad);
  drawBackFoilTypography(rCtx, W, H, storyIndex, story, 'rgb(74,74,74)', 'rgb(74,74,74)');
  drawBackFoilTypography(mCtx, W, H, storyIndex, story, 'rgb(228,228,228)', 'rgb(228,228,228)');
  drawBackFoilTypography(sCtx, nW, nH, storyIndex, story, '#ffffff', '#ffffff');

  const maskData = sCtx.getImageData(0, 0, nW, nH).data;
  const heightBuf = new Float32Array(nW * nH);
  for (let i = 0; i < nW * nH; i++) {
    heightBuf[i] = 0.5 + (maskData[i * 4] / 255) * 0.24;
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;

  const metalnessMap = new THREE.CanvasTexture(metalCanvas);
  metalnessMap.colorSpace = THREE.NoColorSpace;
  metalnessMap.anisotropy = maxAnisotropy;
  metalnessMap.wrapS = THREE.RepeatWrapping;
  metalnessMap.wrapT = THREE.ClampToEdgeWrapping;

  const normalMap = heightBufferToNormalTexture(heightBuf, nW, nH, 1.35, true);
  normalMap.anisotropy = maxAnisotropy;

  return { map, roughnessMap, metalnessMap, normalMap };
}

/* ============================================================================
 * CHUNKY COUNTED CROSS-STITCH PATTERN GENERATOR (84 × 44 STITCH GRID)
 * Vibrant tactile `×` cross-stitches:
 * - NO. 01: Lush crimson Fuzhou hibiscus & emerald leaves on plush jet-black lower gourd cuff
 * - NO. 02: Luminous ivory Fuzhou single-petal jasmine & sage moss stitched directly onto the umbrella canopy
 * - NO. 03: Royal-violet & amethyst Shuanghang night-bloom spires on plush obsidian stone-seal cuff
 * ========================================================================== */

function createStitchGrid(cols, rows) {
  return {
    cols,
    rows,
    cells: new Array(cols * rows).fill(null),
    set(x, y, color, opts = {}) {
      const gx = Math.round(x);
      const gy = Math.round(y);
      if (gx < 0 || gx >= cols || gy < 0 || gy >= rows) return;
      const idx = gy * cols + gx;
      const existing = this.cells[idx];
      const prio = opts.priority ?? 1;
      if (existing && (existing.priority ?? 1) > prio) return;
      this.cells[idx] = { color, metallic: !!opts.metallic, priority: prio };
    },
    get(x, y) {
      if (x < 0 || x >= cols || y < 0 || y >= rows) return null;
      return this.cells[y * cols + x];
    },
  };
}

function paintHibiscusBloom(grid, cx, cy, radius, palette, rng, { tilt = 0, priority = 10 } = {}) {
  const petalCount = 5;
  const rCeil = Math.ceil(radius + 2);

  for (let dy = -rCeil; dy <= rCeil; dy++) {
    for (let dx = -rCeil; dx <= rCeil; dx++) {
      const dist = Math.hypot(dx, dy * (1 + tilt * 0.18));
      const ang = Math.atan2(dy, dx);
      const lobe =
        0.85 +
        0.17 * Math.cos(ang * petalCount + 0.35) +
        0.06 * Math.sin(ang * 11 - 0.8);
      const maxR = radius * lobe;
      if (dist > maxR) continue;

      const t = dist / maxR;
      let color;
      let metallic = false;

      if (t < 0.25) {
        const isGold =
          (dist > radius * 0.08 && dist < radius * 0.24 && Math.abs(dx + dy * 2) % 3 === 0) ||
          (dx === 0 && dy === 0);
        if (isGold) {
          color = palette.gold;
          metallic = true;
        } else {
          color = t < 0.14 ? palette.coreDeep : palette.coreMid;
        }
      } else {
        const vein = Math.abs(Math.sin((ang + 0.25) * petalCount * 0.5));
        const lightBias = (-dx * 0.4 - dy * 0.6) / radius;
        const shadeVal = t * 0.65 + lightBias * 0.25 + (1 - vein) * 0.22 + (rng() - 0.5) * 0.10;

        if (shadeVal < 0.32) color = palette.deep;
        else if (shadeVal < 0.52) color = palette.mid;
        else if (shadeVal < 0.78) color = palette.bright;
        else color = palette.highlight;
      }

      grid.set(cx + dx, cy + dy, color, { metallic, priority });
    }
  }
}

function paintStitchLeaf(grid, x0, y0, angle, length, width, palette, rng, priority = 5) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const steps = Math.ceil(length * 1.8);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const halfW = Math.sin(t * Math.PI) * width * (0.88 + 0.12 * Math.sin(t * Math.PI * 5));
    const wSteps = Math.ceil(halfW + 1);
    for (let w = -wSteps; w <= wSteps; w++) {
      if (Math.abs(w) > halfW + 0.35) continue;
      const lx = t * length;
      const ly = w;
      const gx = x0 + lx * cos - ly * sin;
      const gy = y0 + lx * sin + ly * cos;
      let col;
      if (Math.abs(w) < 0.55 && t > 0.1 && t < 0.85) col = palette.vein;
      else if (w < 0) col = rng() > 0.3 ? palette.light : palette.mid;
      else col = rng() > 0.4 ? palette.dark : palette.mid;
      grid.set(gx, gy, col, { priority });
    }
  }
}

function paintJasmineBloom(grid, cx, cy, radius, palette, rng, priority = 12) {
  const petals = 6;
  const rCeil = Math.ceil(radius + 2);
  for (let dy = -rCeil; dy <= rCeil; dy++) {
    for (let dx = -rCeil; dx <= rCeil; dx++) {
      const dist = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const lobe = 0.58 + 0.44 * Math.pow(0.5 + 0.5 * Math.cos(ang * petals + 0.3), 0.85);
      const maxR = radius * lobe;
      if (dist > maxR) continue;

      const t = dist / maxR;
      let color;
      let metallic = false;
      if (t < 0.22) {
        color = dist < radius * 0.11 ? palette.goldCore : palette.chartreuse;
        metallic = dist < radius * 0.11;
      } else {
        const shade = t * 0.62 + (-dx - dy) / (radius * 2.5) + (rng() - 0.5) * 0.08;
        if (shade < 0.32) color = palette.petalShadow;
        else if (shade < 0.62) color = palette.petalCream;
        else color = palette.petalPure;
      }
      grid.set(cx + dx, cy + dy, color, { metallic, priority });
    }
  }
}

function buildStoryStitchPattern(storyIndex) {
  const cols = 84;
  const rows = 44;
  const grid = createStitchGrid(cols, rows);
  const rng = createRng(5521 + storyIndex * 997);

  if (storyIndex === 0) {
    // =========================================================================
    // NO. 01 脱胎葫芦漆瓶 · RED LACQUER — Vivid crimson Fuzhou hibiscus & emerald leaves
    // wrapping the plush black lower gourd belly cuff!
    // =========================================================================
    const hibiscusPal = {
      coreDeep: '#100406',
      coreMid: '#2a090d',
      gold: '#f5cc4c',
      deep: '#8a0812',
      mid: '#c9101c',
      bright: '#ec1e26',
      highlight: '#ff4234',
    };
    const leafPal = {
      dark: '#183c17',
      mid: '#2d6826',
      light: '#4f9638',
      vein: '#7fc250',
    };

    const leaves = [
      [18, 35, -2.5, 11, 3.2],
      [25, 39, -2.0, 10, 2.8],
      [38, 38, -0.5, 12, 3.4],
      [48, 39, -0.9, 11, 3.0],
      [54, 34, -0.25, 12, 3.2],
      [62, 35, -0.6, 11, 2.9],
      [67, 25, -0.2, 10, 2.6],
      [44, 15, -0.8, 9, 2.5],
      [14, 20, -2.4, 9, 2.5],
    ];
    for (const [lx, ly, ang, len, wid] of leaves) {
      paintStitchLeaf(grid, lx, ly, ang, len, wid, leafPal, rng, 5);
    }

    for (let x = 14; x <= 70; x++) {
      const env = Math.sin(((x - 14) / 56) * Math.PI);
      const h = Math.floor(env * 7 + rng() * 3);
      for (let k = 0; k < h; k++) {
        const y = 41 - k;
        const c = k < 2 ? leafPal.dark : k < 5 ? leafPal.mid : leafPal.light;
        if (rng() > 0.14) grid.set(x, y, c, { priority: 2 });
      }
    }

    paintHibiscusBloom(grid, 33, 22, 13.5, hibiscusPal, rng, { tilt: 0.06, priority: 14 });
    paintHibiscusBloom(grid, 58, 25, 8.8, hibiscusPal, rng, { tilt: 0.14, priority: 12 });
    paintHibiscusBloom(grid, 13, 24, 5.2, hibiscusPal, rng, { tilt: 0.2, priority: 10 });
    paintHibiscusBloom(grid, 71, 20, 4.6, hibiscusPal, rng, { tilt: 0.2, priority: 10 });
  } else if (storyIndex === 1) {
    // =========================================================================
    // NO. 02 半展油纸伞 · AFTER RAIN — Lush ivory-white Fuzhou single-petal jasmine
    // blossoms & sage-moss cross-stitch sweeping organically across the front half
    // of the matte charcoal 24-gore umbrella canopy!
    // (gy = 0 is top near crown, gy = 43 is bottom near scalloped hem)
    // =========================================================================
    const jasminePal = {
      goldCore: '#f4d45e',
      chartreuse: '#b4cc58',
      petalShadow: '#cfd9c6',
      petalCream: '#f2f5eb',
      petalPure: '#ffffff',
    };
    const mossPal = {
      deep: '#1b3e22',
      dark: '#2e6132',
      mid: '#4d8a45',
      sage: '#78b262',
      silver: '#b0d696',
    };
    const leafPal = {
      dark: '#1e4425',
      mid: '#38723a',
      light: '#62a652',
      vein: '#9ad280',
    };

    // Asymmetric sweeping Fuzhou rain-moss & jasmine-vine branch curving across the front gores
    for (let gy = 10; gy <= 40; gy++) {
      for (let gx = 14; gx <= 70; gx++) {
        // Gentle rising crescent sweep from lower-left (22, 34) through center (42, 26) to right-mid (62, 22)
        const arcY = 27 + Math.sin(((gx - 14) / 56) * Math.PI - 0.5) * -5 + (gx - 42) * -0.14;
        const dx = (gx - 42) / 24;
        const dy = (gy - arcY) / 11.5;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        const organic =
          0.92 +
          0.22 * Math.sin(angle * 3 + 0.4) +
          0.14 * Math.cos(angle * 5 - 1.1) +
          (rng() - 0.5) * 0.24;
        if (dist < organic) {
          const edge = dist / organic;
          let col;
          if (edge > 0.80) col = rng() > 0.4 ? mossPal.deep : mossPal.dark;
          else if (edge > 0.52) col = rng() > 0.4 ? mossPal.dark : mossPal.mid;
          else if (edge > 0.26) col = rng() > 0.45 ? mossPal.mid : mossPal.sage;
          else col = rng() > 0.5 ? mossPal.sage : mossPal.silver;
          if (edge < 0.78 || rng() > 0.30) grid.set(gx, gy, col, { priority: 2 });
        }
      }
    }

    // Crisp emerald-sage jasmine leaves radiating around the blossoms
    const leaves = [
      [30, 26, -2.65, 11, 2.8],
      [34, 34, 2.45, 10, 2.7],
      [45, 22, -0.75, 12, 3.0],
      [48, 33, 0.58, 11, 2.8],
      [56, 20, -0.35, 10, 2.6],
      [60, 29, 0.42, 9, 2.5],
      [22, 31, -2.25, 9, 2.4],
      [40, 16, -1.55, 9, 2.5],
    ];
    for (const [lx, ly, ang, len, wid] of leaves) {
      paintStitchLeaf(grid, lx, ly, ang, len, wid, leafPal, rng, 6);
    }

    // Hero luminous ivory single-petal Fuzhou jasmine blossoms across the canopy front
    paintJasmineBloom(grid, 39, 27, 10.6, jasminePal, rng, 15);
    paintJasmineBloom(grid, 55, 23, 7.2, jasminePal, rng, 13);
    paintJasmineBloom(grid, 24, 31, 6.4, jasminePal, rng, 12);
    paintJasmineBloom(grid, 48, 34, 4.8, jasminePal, rng, 11);
    paintJasmineBloom(grid, 65, 28, 4.5, jasminePal, rng, 11);
    paintJasmineBloom(grid, 33, 17, 4.4, jasminePal, rng, 11);

    // Subtle antique-gold dew accents scattered near buds
    const goldAccents = [
      [29, 21],
      [46, 19],
      [59, 32],
      [20, 27],
      [52, 28],
    ];
    for (const [ax, ay] of goldAccents) {
      grid.set(ax, ay, '#f0d068', { metallic: true, priority: 16 });
    }
  } else {
    // =========================================================================
    // NO. 03 寿山石博古钮方印 · NIGHT SEAL — Vivid royal-violet & amethyst Shuanghang
    // night-bloom spires wrapping the front & flank faces of the chamfered stone seal!
    // =========================================================================
    const violetPal = ['#3b1b85', '#5d32c2', '#8252eb', '#a67dff', '#cbb0ff', '#efe8ff'];
    const tealPal = {
      dark: '#143b38',
      mid: '#23635a',
      light: '#3e917e',
      vein: '#75c7ad',
    };

    const baseLeaves = [
      [18, 39, -2.1, 12, 2.5],
      [28, 40, -1.8, 13, 2.7],
      [39, 41, -1.5, 13, 2.8],
      [49, 41, -1.6, 13, 2.8],
      [59, 40, -1.2, 12, 2.6],
      [67, 38, -0.9, 11, 2.4],
    ];
    for (const [lx, ly, ang, len, wid] of baseLeaves) {
      paintStitchLeaf(grid, lx, ly, ang, len, wid, tealPal, rng, 5);
    }

    const stalks = [
      { x: 17, topY: 14, botY: 39, spread: 3.6, bend: -1.4 },
      { x: 27, topY: 10, botY: 40, spread: 4.4, bend: -1.0 },
      { x: 37, topY: 7, botY: 41, spread: 5.0, bend: 0.7 },
      { x: 47, topY: 9, botY: 41, spread: 4.8, bend: -0.6 },
      { x: 57, topY: 12, botY: 40, spread: 4.4, bend: 1.1 },
      { x: 66, topY: 16, botY: 39, spread: 3.6, bend: 1.4 },
    ];

    for (const st of stalks) {
      for (let y = st.topY + 3; y <= st.botY; y++) {
        const t = (y - st.topY) / (st.botY - st.topY);
        const sx = st.x + Math.sin(t * Math.PI) * st.bend;
        grid.set(sx, y, '#1e4a42', { priority: 4 });
      }
      const bloomEnd = st.topY + Math.floor((st.botY - st.topY) * 0.78);
      for (let y = st.topY; y <= bloomEnd; y++) {
        const t = (y - st.topY) / Math.max(1, bloomEnd - st.topY);
        const halfW = st.spread * Math.sin(Math.pow(t, 0.7) * Math.PI * 0.92) + 1.1;
        const sx = st.x + Math.sin(t * Math.PI) * st.bend;

        for (let dx = -Math.ceil(halfW); dx <= Math.ceil(halfW); dx++) {
          const distRatio = Math.abs(dx) / Math.max(1, halfW);
          if (distRatio > 1.05) continue;
          const floretWave = Math.sin(y * 1.4 + dx * 0.9) + (rng() - 0.5) * 0.7;
          if (distRatio > 0.74 && floretWave < -0.1) continue;

          const shade =
            (1 - t) * 0.35 +
            (1 - distRatio) * 0.36 +
            (-dx / Math.max(1, halfW)) * 0.24 +
            rng() * 0.24;
          const idx = clamp(Math.floor(shade * violetPal.length), 0, violetPal.length - 1);
          grid.set(sx + dx, y, violetPal[idx], { priority: 10 });
        }
      }
    }

    for (let i = 0; i < 22; i++) {
      const gx = 16 + Math.floor(rng() * 52);
      const gy = 12 + Math.floor(rng() * 24);
      if (grid.get(gx, gy) && rng() > 0.45) {
        grid.set(gx, gy, rng() > 0.35 ? '#ebd068' : '#f5f0ff', {
          metallic: true,
          priority: 12,
        });
      }
    }
  }

  return grid;
}

/**
 * Shared pre-baked 16×16 tactile chunky cross-stitch sprite cache.
 */
let _sharedStitchTiles = null;

function getSharedStitchTiles(cell) {
  if (_sharedStitchTiles && _sharedStitchTiles.cell === cell) return _sharedStitchTiles;

  const hBuf = new Float32Array(cell * cell);
  for (let sy = 0; sy < cell; sy++) {
    const ny = (sy + 0.5) / cell;
    for (let sx = 0; sx < cell; sx++) {
      const nx = (sx + 0.5) / cell;
      const dBack = Math.abs(nx - ny) * 0.7071;
      const dFwd = Math.abs(nx + ny - 1) * 0.7071;
      const endTaper =
        Math.sin(clamp(nx, 0.05, 0.95) * Math.PI) * Math.sin(clamp(ny, 0.05, 0.95) * Math.PI);
      const arch = 0.48 + 0.52 * Math.sqrt(Math.max(0, endTaper));
      const hBack = Math.max(0, 1 - dBack / 0.28) * 0.72 * arch;
      const hFwd = Math.max(0, 1 - dFwd / 0.29) * 1.0 * arch;
      hBuf[sy * cell + sx] = Math.max(0.14, hBack, hFwd);
    }
  }
  const normalTile = heightBufferToNormalCanvas(hBuf, cell, cell, 3.8, false);

  const cuffBaseTile = createCanvas(cell, cell);
  const bCtx = cuffBaseTile.getContext('2d');
  bCtx.fillStyle = '#09090b';
  bCtx.fillRect(0, 0, cell, cell);
  bCtx.fillStyle = '#121216';
  bCtx.fillRect(0, 0, cell, 1);
  bCtx.fillRect(0, 0, 1, cell);
  bCtx.fillStyle = '#050507';
  bCtx.fillRect(cell - 1, cell - 1, 1, 1);

  const colorCache = new Map();
  const getColorSprite = (hex, metallic, variant) => {
    const key = `${hex}_${metallic ? 1 : 0}_${variant}`;
    if (colorCache.has(key)) return colorCache.get(key);

    const tile = createCanvas(cell, cell);
    const ctx = tile.getContext('2d');
    const factor = variant === 0 ? 0.95 : 1.06;
    const rgb = shadeRgb(hexToRgb(hex), factor);

    const pocket = shadeRgb(rgb, 0.22);
    ctx.fillStyle = rgbStr(pocket[0], pocket[1], pocket[2]);
    ctx.fillRect(1, 1, cell - 2, cell - 2);

    const drawArm = (x0, y0, x1, y1, isTop) => {
      const w = cell * 0.35;
      const base = isTop ? shadeRgb(rgb, 1.08) : shadeRgb(rgb, 0.80);
      const edge = shadeRgb(rgb, isTop ? 0.52 : 0.40);
      const crest = metallic ? shadeRgb(rgb, 1.40) : shadeRgb(rgb, isTop ? 1.24 : 0.96);
      ctx.lineCap = 'round';

      if (isTop) {
        ctx.strokeStyle = 'rgba(4, 3, 5, 0.48)';
        ctx.lineWidth = w + 1.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0 + 0.8);
        ctx.lineTo(x1, y1 + 0.8);
        ctx.stroke();
      }

      ctx.strokeStyle = rgbStr(edge[0], edge[1], edge[2]);
      ctx.lineWidth = w + 0.6;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      ctx.strokeStyle = rgbStr(base[0], base[1], base[2]);
      ctx.lineWidth = w * 0.80;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      ctx.strokeStyle = rgbStr(crest[0], crest[1], crest[2], 0.78);
      ctx.lineWidth = w * 0.30;
      ctx.beginPath();
      ctx.moveTo(x0 - 0.4, y0 - 0.5);
      ctx.lineTo(x1 - 0.4, y1 - 0.5);
      ctx.stroke();
    };

    const p = cell * 0.15;
    drawArm(p, p, cell - p, cell - p, false);
    drawArm(p, cell - p, cell - p, p, true);

    colorCache.set(key, tile);
    return tile;
  };

  _sharedStitchTiles = { cell, normalTile, cuffBaseTile, getColorSprite };
  return _sharedStitchTiles;
}

/**
 * Render the 84 × 44 chunky stitch grid into crisp 1344 × 704 PBR maps.
 * - For NO. 01 (Double-Gourd Vase) & NO. 03 (Shoushan Stone Seal): plush jet-black woven linen cuff ground + vivid `×` blooms.
 * - For NO. 02 (Oil-Paper Umbrella Canopy): transparent unstitched cells so the 24-rib matte charcoal umbrella canopy shows cleanly right around the hand-stitched ivory jasmine blossoms!
 */
export function createEmbroiderySleeveMaps(storyIndex, maxAnisotropy = 8) {
  const cols = 84;
  const rows = 44;
  const cell = 16;
  const W = cols * cell; // 1344
  const H = rows * cell; // 704

  const isDirectOnSurface = storyIndex === 1;
  const grid = buildStoryStitchPattern(storyIndex);
  const tiles = getSharedStitchTiles(cell);

  const colorCanvas = createCanvas(W, H);
  const cCtx = colorCanvas.getContext('2d');
  if (isDirectOnSurface) {
    cCtx.fillStyle = '#111214';
    cCtx.fillRect(0, 0, W, H);
  }

  const emissiveCanvas = createCanvas(W, H);
  const eCtx = emissiveCanvas.getContext('2d');
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, W, H);

  const alphaCanvas = createCanvas(W, H);
  const aCtx = alphaCanvas.getContext('2d');
  if (isDirectOnSurface) {
    aCtx.fillStyle = '#000000';
    aCtx.fillRect(0, 0, W, H);
  } else {
    aCtx.fillStyle = '#ffffff';
    aCtx.fillRect(0, 0, W, H);
    const leftFade = aCtx.createLinearGradient(0, 0, cell * 4, 0);
    leftFade.addColorStop(0, '#000000');
    leftFade.addColorStop(1, '#ffffff');
    aCtx.fillStyle = leftFade;
    aCtx.fillRect(0, 0, cell * 4, H);
    const rightFade = aCtx.createLinearGradient(W - cell * 4, 0, W, 0);
    rightFade.addColorStop(0, '#ffffff');
    rightFade.addColorStop(1, '#000000');
    aCtx.fillStyle = rightFade;
    aCtx.fillRect(W - cell * 4, 0, cell * 4, H);

    // For NO. 01 curved lower gourd belly, softly feather top & bottom cuff edges so cuff merges organically
    if (storyIndex === 0) {
      aCtx.globalCompositeOperation = 'multiply';
      const topFade = aCtx.createLinearGradient(0, 0, 0, cell * 3.5);
      topFade.addColorStop(0, '#000000');
      topFade.addColorStop(1, '#ffffff');
      aCtx.fillStyle = topFade;
      aCtx.fillRect(0, 0, W, cell * 3.5);
      const botFade = aCtx.createLinearGradient(0, H - cell * 2.5, 0, H);
      botFade.addColorStop(0, '#ffffff');
      botFade.addColorStop(1, '#000000');
      aCtx.fillStyle = botFade;
      aCtx.fillRect(0, H - cell * 2.5, W, cell * 2.5);
      aCtx.globalCompositeOperation = 'source-over';
    }
  }

  const normalCanvas = createCanvas(W, H);
  const nCtx = normalCanvas.getContext('2d');
  nCtx.fillStyle = 'rgb(128,128,255)';
  nCtx.fillRect(0, 0, W, H);

  const roughCanvas = createCanvas(W, H);
  const rCtx = roughCanvas.getContext('2d');
  rCtx.fillStyle = 'rgb(244,244,244)';
  rCtx.fillRect(0, 0, W, H);

  const metalCanvas = createCanvas(W, H);
  const mCtx = metalCanvas.getContext('2d');
  mCtx.fillStyle = 'rgb(4,4,4)';
  mCtx.fillRect(0, 0, W, H);

  for (let gy = 0; gy < rows; gy++) {
    const py = gy * cell;
    for (let gx = 0; gx < cols; gx++) {
      const px = gx * cell;
      const st = grid.get(gx, gy);
      if (!st) {
        if (!isDirectOnSurface) {
          cCtx.drawImage(tiles.cuffBaseTile, px, py);
        }
        continue;
      }

      const variant = (gx * 7 + gy * 13) & 1;
      const sprite = tiles.getColorSprite(st.color, st.metallic, variant);

      cCtx.drawImage(sprite, px, py);
      eCtx.drawImage(sprite, px, py);
      nCtx.drawImage(tiles.normalTile, px, py);

      if (isDirectOnSurface) {
        aCtx.fillStyle = '#ffffff';
        aCtx.fillRect(px, py, cell, cell);
      }

      if (st.metallic) {
        rCtx.fillStyle = 'rgb(96,96,96)';
        rCtx.fillRect(px, py, cell, cell);
        mCtx.fillStyle = 'rgb(212,212,212)';
        mCtx.fillRect(px, py, cell, cell);
      } else {
        rCtx.fillStyle = 'rgb(216,216,216)';
        rCtx.fillRect(px, py, cell, cell);
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.wrapS = THREE.ClampToEdgeWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = maxAnisotropy;
  emissiveMap.wrapS = THREE.ClampToEdgeWrapping;
  emissiveMap.wrapT = THREE.ClampToEdgeWrapping;

  const alphaMap = new THREE.CanvasTexture(alphaCanvas);
  alphaMap.colorSpace = THREE.NoColorSpace;
  alphaMap.anisotropy = maxAnisotropy;
  alphaMap.wrapS = THREE.ClampToEdgeWrapping;
  alphaMap.wrapT = THREE.ClampToEdgeWrapping;

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.anisotropy = maxAnisotropy;
  normalMap.wrapS = THREE.ClampToEdgeWrapping;
  normalMap.wrapT = THREE.ClampToEdgeWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAnisotropy;

  const metalnessMap = new THREE.CanvasTexture(metalCanvas);
  metalnessMap.colorSpace = THREE.NoColorSpace;
  metalnessMap.anisotropy = maxAnisotropy;

  return { map, emissiveMap, alphaMap, normalMap, roughnessMap, metalnessMap, isDirectOnSurface };
}

/**
 * Soft matte-friendly Studio Softbox Environment Texture for PMREMGenerator.
 */
export function createStudioEnvTexture(renderer) {
  const W = 512;
  const H = 256;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0.0, '#3a3835');
  bg.addColorStop(0.45, '#262523');
  bg.addColorStop(0.65, '#423b32');
  bg.addColorStop(1.0, '#6a5d4e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const drawSoftbox = (x, y, rw, rh, innerColor, midColor) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, rh / rw);
    const g = ctx.createRadialGradient(0, 0, rw * 0.12, 0, 0, rw);
    g.addColorStop(0, innerColor);
    g.addColorStop(0.6, midColor);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rw, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawSoftbox(W * 0.26, H * 0.28, 128, 72, 'rgba(255, 248, 236, 0.82)', 'rgba(235, 224, 206, 0.34)');
  drawSoftbox(W * 0.78, H * 0.42, 72, 92, 'rgba(230, 226, 220, 0.65)', 'rgba(180, 174, 168, 0.20)');
  drawSoftbox(W * 0.92, H * 0.32, 74, 64, 'rgba(255, 240, 212, 0.74)', 'rgba(218, 194, 152, 0.24)');

  const equirect = new THREE.CanvasTexture(canvas);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);

  equirect.dispose();
  pmrem.dispose();

  return envRT;
}

/**
 * Directional warm-brown studio cast shadow texture on sunlit travertine shelf.
 */
export function createContactShadowTexture() {
  const W = 512;
  const H = 256;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  ctx.save();
  ctx.translate(W * 0.56, H * 0.52);
  ctx.scale(1.0, 0.44);
  const cast = ctx.createRadialGradient(0, 0, 14, 0, 0, W * 0.42);
  cast.addColorStop(0.0, 'rgba(58, 48, 38, 0.52)');
  cast.addColorStop(0.58, 'rgba(66, 56, 44, 0.36)');
  cast.addColorStop(0.84, 'rgba(78, 66, 52, 0.14)');
  cast.addColorStop(1.0, 'rgba(78, 66, 52, 0.0)');
  ctx.fillStyle = cast;
  ctx.beginPath();
  ctx.arc(0, 0, W * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(W * 0.33, H * 0.52);
  ctx.scale(1.0, 0.52);
  const ao = ctx.createRadialGradient(0, 0, 6, 0, 0, W * 0.24);
  ao.addColorStop(0.0, 'rgba(20, 16, 12, 0.72)');
  ao.addColorStop(0.55, 'rgba(32, 26, 20, 0.42)');
  ao.addColorStop(1.0, 'rgba(32, 26, 20, 0.0)');
  ctx.fillStyle = ao;
  ctx.beginPath();
  ctx.arc(0, 0, W * 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
