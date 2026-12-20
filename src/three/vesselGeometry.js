import * as THREE from 'three';
import {
  createEmbroiderySleeveMaps,
  createLacquerBodyMaps,
} from './embroideryTextures.js';

/**
 * V3 Sculptural 3D Fuzhou Intangible Heritage Treasures (福州非遗三宝雕塑)
 * Unified museum-couture sculpture language: chalky velvety ultra-matte obsidian (~0.92 roughness,
 * zero plastic glare), woven antique 22k gold highlights, chunky vibrant counted cross-stitch,
 * embossed antique-gold reverse stamps (N°01/壹, N°02/贰, N°03/叁), and directional stone cast shadows.
 *
 * 1. NO. 01 · 脱胎葫芦漆瓶 (Double-Gourd Bodiless Lacquer Vase — modeled on 01-lacquerware.webp)
 * 2. NO. 02 · 半展福州油纸伞 (Half-Open 24-Rib Fuzhou Oil-Paper Umbrella — modeled on 02-oil-umbrella.webp)
 * 3. NO. 03 · 寿山石博古钮方印 (Carved Shoushan Stone Seal on 4-Footed Ebony Plinth — modeled on 05-shoushan-stone.webp)
 */

function sampleProfile(controlPoints, subdivisions = 48) {
  const vecs = controlPoints.map(([r, y]) => new THREE.Vector2(r, y));
  const curve = new THREE.SplineCurve(vecs);
  const pts = curve.getPoints(subdivisions);
  return pts.map((p) => [Math.max(0.0001, p.x), p.y]);
}

/**
 * True architectural chamfered-square polar radius for the carved Shoushan Stone Seal & Ebony Plinth.
 * Produces crisp flat stone faces with authentic 45° beveled corner edges (ZERO soft perfume curvature!).
 */
function chamferedSquareRadius(theta, halfW, chamferFrac = 0.13) {
  const s = Math.abs(Math.sin(theta));
  const c = Math.abs(Math.cos(theta));
  const rAxis = halfW / Math.max(s, c, 1e-5);
  const chamfer = halfW * chamferFrac;
  const rDiag = (2 * halfW - chamfer) / Math.max(s + c, 1e-5);
  // Subtle smooth-min keeps corner chamfers razor-clean without faceted pinching
  const k = halfW * 0.016;
  const h = Math.max(k - Math.abs(rAxis - rDiag), 0) / k;
  return Math.min(rAxis, rDiag) - h * h * k * 0.25;
}

function createLoftedGeometry({
  profile,
  radialFn,
  yOffsetFn = null,
  segmentsU = 96,
  phiStart = 0,
  phiLength = Math.PI * 2,
  closedLoop = true,
  uvMode = 'height',
  capBottom = false,
  capTop = false,
}) {
  const rows = profile.length;
  const cols = segmentsU + 1;
  const vertexCount = rows * cols;

  const positions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices = [];

  const yMin = profile[0][1];
  const yMax = profile[rows - 1][1];
  const ySpan = Math.max(1e-5, yMax - yMin);

  const vCoords = new Float32Array(rows);
  if (uvMode === 'arclength') {
    let acc = 0;
    vCoords[0] = 0;
    for (let j = 1; j < rows; j++) {
      const dr = profile[j][0] - profile[j - 1][0];
      const dy = profile[j][1] - profile[j - 1][1];
      acc += Math.hypot(dr, dy);
      vCoords[j] = acc;
    }
    const totalLen = Math.max(1e-5, acc);
    for (let j = 0; j < rows; j++) vCoords[j] /= totalLen;
  } else {
    for (let j = 0; j < rows; j++) {
      vCoords[j] = (profile[j][1] - yMin) / ySpan;
    }
  }

  const midRow = profile[Math.floor(rows * 0.45)];
  const uArc = new Float32Array(cols);
  {
    let prevX = 0;
    let prevZ = 0;
    let acc = 0;
    for (let i = 0; i < cols; i++) {
      const t = i / segmentsU;
      const theta = phiStart + t * phiLength;
      const r = radialFn(theta, midRow[0], midRow[1], 0.45);
      const x = r * Math.sin(theta);
      const z = r * Math.cos(theta);
      if (i > 0) acc += Math.hypot(x - prevX, z - prevZ);
      uArc[i] = acc;
      prevX = x;
      prevZ = z;
    }
    const totalU = Math.max(1e-5, acc);
    for (let i = 0; i < cols; i++) uArc[i] /= totalU;
  }

  for (let j = 0; j < rows; j++) {
    const [rBase, yBase] = profile[j];
    const vNorm = j / Math.max(1, rows - 1);
    const vUv = vCoords[j];

    for (let i = 0; i < cols; i++) {
      const t = i / segmentsU;
      const theta = phiStart + t * phiLength;
      const r = radialFn(theta, rBase, yBase, vNorm);
      const dy = yOffsetFn ? yOffsetFn(theta, rBase, yBase, vNorm) : 0;
      const x = r * Math.sin(theta);
      const z = r * Math.cos(theta);

      const idx = j * cols + i;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = yBase + dy;
      positions[idx * 3 + 2] = z;

      uvs[idx * 2] = uArc[i];
      uvs[idx * 2 + 1] = vUv;
    }
  }

  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < segmentsU; i++) {
      const a = j * cols + i;
      const b = a + 1;
      const c = (j + 1) * cols + i + 1;
      const d = (j + 1) * cols + i;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const extraPos = [];
  const extraUv = [];
  let nextVert = vertexCount;

  if (capBottom && closedLoop) {
    const centerIdx = nextVert++;
    extraPos.push(0, yMin, 0);
    extraUv.push(0.5, 0);
    for (let i = 0; i < segmentsU; i++) indices.push(centerIdx, i + 1, i);
  }

  if (capTop && closedLoop) {
    const centerIdx = nextVert++;
    extraPos.push(0, yMax, 0);
    extraUv.push(0.5, 1);
    const topStart = (rows - 1) * cols;
    for (let i = 0; i < segmentsU; i++) indices.push(centerIdx, topStart + i, topStart + i + 1);
  }

  const finalPos = new Float32Array(positions.length + extraPos.length);
  finalPos.set(positions);
  if (extraPos.length) finalPos.set(extraPos, positions.length);

  const finalUv = new Float32Array(uvs.length + extraUv.length);
  finalUv.set(uvs);
  if (extraUv.length) finalUv.set(extraUv, uvs.length);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(finalPos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(finalUv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  if (closedLoop) {
    const normAttr = geo.attributes.normal;
    for (let j = 0; j < rows; j++) {
      const i0 = j * cols;
      const i1 = j * cols + segmentsU;
      const nx = normAttr.getX(i0) + normAttr.getX(i1);
      const ny = normAttr.getY(i0) + normAttr.getY(i1);
      const nz = normAttr.getZ(i0) + normAttr.getZ(i1);
      const inv = 1 / Math.max(1e-5, Math.hypot(nx, ny, nz));
      normAttr.setXYZ(i0, nx * inv, ny * inv, nz * inv);
      normAttr.setXYZ(i1, nx * inv, ny * inv, nz * inv);
    }
    normAttr.needsUpdate = true;
  }

  return geo;
}

function evalProfileRadius(profile, y) {
  if (y <= profile[0][1]) return profile[0][0];
  if (y >= profile[profile.length - 1][1]) return profile[profile.length - 1][0];
  for (let i = 0; i < profile.length - 1; i++) {
    const [r0, y0] = profile[i];
    const [r1, y1] = profile[i + 1];
    if (y >= y0 && y <= y1) {
      const t = (y - y0) / Math.max(1e-5, y1 - y0);
      return r0 + (r1 - r0) * t;
    }
  }
  return profile[0][0];
}

/**
 * Create a smoothly tapered 3D tube along an arbitrary list of Vector3 points.
 */
function createTaperedCurveTube(
  points,
  radiusStart,
  radiusEnd = radiusStart,
  tubularSegments = 96,
  radialSegments = 8,
  knobbiness = 0.0
) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.45);
  const frames = curve.computeFrenetFrames(tubularSegments, false);

  const vertCount = (tubularSegments + 1) * (radialSegments + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);

    const knot = knobbiness > 0 ? 1 + knobbiness * Math.sin(u * 29.0) * Math.cos(u * 13.0) : 1;
    const rad = THREE.MathUtils.lerp(radiusStart, radiusEnd, u) * knot;

    for (let j = 0; j <= radialSegments; j++) {
      const vFrac = j / radialSegments;
      const ang = vFrac * Math.PI * 2;
      const sin = Math.sin(ang);
      const cos = -Math.cos(ang);

      v.x = P.x + rad * (cos * N.x + sin * B.x);
      v.y = P.y + rad * (cos * N.y + sin * B.y);
      v.z = P.z + rad * (cos * N.z + sin * B.z);

      const idx = i * (radialSegments + 1) + j;
      positions[idx * 3] = v.x;
      positions[idx * 3 + 1] = v.y;
      positions[idx * 3 + 2] = v.z;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = vFrac;
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geometry: geo, curve };
}

function createTaperedWrappedTube(
  profile,
  radialFn,
  waypoints,
  radiusStart,
  radiusEnd = radiusStart,
  tubularSegments = 128,
  radialSegments = 9,
  knobbiness = 0.0
) {
  const pts = waypoints.map(({ theta, y, lift = 0.022 }) => {
    const rBase = evalProfileRadius(profile, y);
    const r = radialFn(theta, rBase, y, 0.5) + lift;
    return new THREE.Vector3(r * Math.sin(theta), y, r * Math.cos(theta));
  });
  return createTaperedCurveTube(pts, radiusStart, radiusEnd, tubularSegments, radialSegments, knobbiness);
}

/**
 * Shared organic cell-by-cell cross-stitch bloom material builder (`uReveal` shader uniform).
 */
function createEmbroideryMaterial(sleeveMaps, revealUniform) {
  const isDirect = !!sleeveMaps.isDirectOnSurface;

  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: sleeveMaps.map,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: sleeveMaps.emissiveMap,
    emissiveIntensity: isDirect ? 0.28 : 0.24,
    alphaMap: sleeveMaps.alphaMap,
    normalMap: sleeveMaps.normalMap,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughness: 1.0,
    roughnessMap: sleeveMaps.roughnessMap,
    metalness: 1.0,
    metalnessMap: sleeveMaps.metalnessMap,
    transparent: true,
    alphaTest: isDirect ? 0.12 : 0.06,
    opacity: 1.0,
    depthWrite: true,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    envMapIntensity: 0.18,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uReveal = revealUniform;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uReveal;`
      )
      .replace(
        '#include <map_fragment>',
        isDirect
          ? `#include <map_fragment>
        #ifdef USE_MAP
          vec2 cellUv = floor(vMapUv * vec2(84.0, 44.0)) / vec2(84.0, 44.0);
          float clusterNoise = fract(sin(dot(cellUv, vec2(127.1, 311.7))) * 43758.5453);
          float growField = (1.0 - cellUv.y) * 0.44 + abs(cellUv.x - 0.48) * 0.34 + clusterNoise * 0.34;
          float stitchVis = smoothstep(growField - 0.06, growField + 0.04, clamp((uReveal - 0.05) / 0.95, 0.0, 1.0) * 1.24);
          diffuseColor.a *= stitchVis;
        #endif`
          : `#include <map_fragment>
        #ifdef USE_MAP
          float stitchLuma = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
          float isStitch = smoothstep(0.08, 0.14, stitchLuma);
          vec2 cellUv = floor(vMapUv * vec2(84.0, 44.0)) / vec2(84.0, 44.0);
          float clusterNoise = fract(sin(dot(cellUv, vec2(127.1, 311.7))) * 43758.5453);
          float growField = cellUv.y * 0.56 + abs(cellUv.x - 0.48) * 0.30 + clusterNoise * 0.34;
          float stitchVis = smoothstep(growField - 0.06, growField + 0.04, clamp((uReveal - 0.12) / 0.88, 0.0, 1.0) * 1.24);
          vec3 cuffCol = vec3(0.012, 0.012, 0.015);
          diffuseColor.rgb = mix(cuffCol, diffuseColor.rgb, mix(1.0, stitchVis, isStitch));
        #endif`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        #ifdef USE_EMISSIVEMAP
          vec2 eCellUv = floor(vEmissiveMapUv * vec2(84.0, 44.0)) / vec2(84.0, 44.0);
          float eNoise = fract(sin(dot(eCellUv, vec2(127.1, 311.7))) * 43758.5453);
          float eGrow = ${isDirect ? '(1.0 - eCellUv.y) * 0.44 + abs(eCellUv.x - 0.48) * 0.34' : 'eCellUv.y * 0.56 + abs(eCellUv.x - 0.48) * 0.30'} + eNoise * 0.34;
          float eVis = smoothstep(eGrow - 0.06, eGrow + 0.04, clamp((uReveal - ${isDirect ? '0.05' : '0.12'}) / ${isDirect ? '0.95' : '0.88'}, 0.0, 1.0) * 1.24);
          totalEmissiveRadiance *= eVis;
        #endif`
      );
  };

  return mat;
}

/**
 * Helper: Directional warm-brown studio cast shadow plane resting at y = 0.004.
 */
function createGroundShadowMesh(shadowTex, shadowScale, shadowOffsetX) {
  const shadowGeo = new THREE.PlaneGeometry(shadowScale[0], shadowScale[1]);
  shadowGeo.rotateX(-Math.PI * 0.5);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.90,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.set(shadowOffsetX, 0.004, -0.02);
  return { shadowMesh, shadowGeo, shadowMat };
}

/* ============================================================================
 * ARTIFACT 1 (NO. 01 · LEFT): 脱胎葫芦漆瓶 — Double-Gourd Bodiless Lacquer Vase
 * Modeled directly on 01-lacquerware.webp — ZERO perfume stopper or cap!
 * ========================================================================== */
function buildDoubleGourdLacquerVase(story, sharedResources) {
  const storyIndex = 0;
  const { goldCollarTex, braidedCordTex, shadowTex, maxAnisotropy } = sharedResources;

  const root = new THREE.Group();
  root.name = 'vessel-0-double-gourd-vase';

  const spinGroup = new THREE.Group();
  root.add(spinGroup);

  const bodyGroup = new THREE.Group();
  spinGroup.add(bodyGroup);

  const disposablesGeo = [];
  const disposablesMat = [];
  const disposablesTex = [];
  const pickTargets = [];

  const registerMesh = (mesh, isPickable = true) => {
    mesh.userData.vesselIndex = storyIndex;
    if (isPickable) pickTargets.push(mesh);
    return mesh;
  };

  // 1. Classic Qing Double-Gourd Silhouette (双葫芦瓶, total height 2.50, open flared trumpet mouth!)
  const bodyProfile = sampleProfile(
    [
      [0.415, 0.00], // Turned flared pedestal foot ring (圈足)
      [0.442, 0.024],
      [0.422, 0.058],
      [0.458, 0.105],
      [0.615, 0.22], // Generous lower gourd belly (下腹)
      [0.728, 0.42],
      [0.748, 0.62],
      [0.712, 0.82],
      [0.585, 0.99],
      [0.405, 1.115],
      [0.308, 1.175], // Graceful narrow pinched waist (束腰)
      [0.304, 1.22],
      [0.345, 1.28],
      [0.482, 1.43], // Balanced upper gourd bulb (上腹)
      [0.538, 1.61],
      [0.515, 1.78],
      [0.412, 1.945],
      [0.278, 2.07],
      [0.212, 2.165], // Slender traditional vase neck (束颈)
      [0.206, 2.255],
      [0.242, 2.345],
      [0.318, 2.425], // Flared trumpet lip (撇口)
      [0.352, 2.468],
      [0.335, 2.498],
      [0.296, 2.50], // Open rolled mouth rim!
    ],
    64
  );

  const radialFn = (_theta, r) => r;

  const bodyMaps = createLacquerBodyMaps(storyIndex, story, maxAnisotropy);
  Object.values(bodyMaps).forEach((t) => t && disposablesTex.push(t));

  const bodyGeo = createLoftedGeometry({
    profile: bodyProfile,
    radialFn,
    segmentsU: 112,
    phiStart: 0,
    phiLength: Math.PI * 2,
    closedLoop: true,
    uvMode: 'height',
    capBottom: true,
    capTop: false, // REAL hollow open vase mouth!
  });
  disposablesGeo.push(bodyGeo);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: bodyMaps.map,
    roughness: 1.0,
    roughnessMap: bodyMaps.roughnessMap,
    metalness: 1.0,
    metalnessMap: bodyMaps.metalnessMap,
    normalMap: bodyMaps.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    envMapIntensity: 0.44,
  });
  disposablesMat.push(bodyMat);

  const bodyMesh = registerMesh(new THREE.Mesh(bodyGeo, bodyMat));
  bodyGroup.add(bodyMesh);

  // 2. Warm Antique Gold-Leaf Lined Hollow Interior Vase Throat (撇口金箔内壁)
  const throatProfile = sampleProfile(
    [
      [0.155, 2.13],
      [0.180, 2.26],
      [0.222, 2.375],
      [0.274, 2.458],
      [0.298, 2.498],
    ],
    22
  );
  const throatGeo = createLoftedGeometry({
    profile: throatProfile,
    radialFn,
    segmentsU: 72,
    closedLoop: true,
    uvMode: 'height',
    capBottom: false,
    capTop: false,
  });
  disposablesGeo.push(throatGeo);

  const goldLeafMat = new THREE.MeshStandardMaterial({
    color: '#e6c572',
    map: goldCollarTex.map,
    roughness: 0.36,
    metalness: 0.80,
    normalMap: goldCollarTex.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    side: THREE.BackSide,
    envMapIntensity: 0.85,
  });
  disposablesMat.push(goldLeafMat);

  const throatMesh = registerMesh(new THREE.Mesh(throatGeo, goldLeafMat), false);
  bodyGroup.add(throatMesh);

  // Dark recessed throat plug deep inside the neck so the hollow interior never shows empty transparency
  const plugGeo = new THREE.CircleGeometry(0.16, 36);
  plugGeo.rotateX(-Math.PI * 0.5);
  const plugMat = new THREE.MeshBasicMaterial({ color: '#090705' });
  disposablesGeo.push(plugGeo);
  disposablesMat.push(plugMat);
  const plugMesh = new THREE.Mesh(plugGeo, plugMat);
  plugMesh.position.y = 2.135;
  bodyGroup.add(plugMesh);

  // Delicate antique-gold lip trim kissing the rolled trumpet rim (catches warm eye-level glint!)
  const lipRingGeo = new THREE.TorusGeometry(0.326, 0.012, 14, 72);
  lipRingGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(lipRingGeo);
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: '#e4c778',
    map: goldCollarTex.map,
    roughness: 0.36,
    metalness: 0.80,
    envMapIntensity: 0.86,
  });
  disposablesMat.push(goldTrimMat);
  const lipRingMesh = registerMesh(new THREE.Mesh(lipRingGeo, goldTrimMat), false);
  lipRingMesh.position.y = 2.496;
  bodyGroup.add(lipRingMesh);

  // 3. Braided Antique-Gold Silk Waist Band (金丝束腰) — seats cleanly onto the pinched gourd waist!
  const baseCapY = 1.198;
  const capGroup = new THREE.Group();
  capGroup.position.y = baseCapY;
  bodyGroup.add(capGroup);

  const waistProfile = [
    [0.326, -0.062],
    [0.338, -0.044],
    [0.324, 0.0],
    [0.336, 0.044],
    [0.328, 0.062],
  ];
  const collarGeo = createLoftedGeometry({
    profile: waistProfile,
    radialFn,
    segmentsU: 84,
    closedLoop: true,
    uvMode: 'height',
  });
  disposablesGeo.push(collarGeo);

  const collarMat = new THREE.MeshStandardMaterial({
    color: '#e5cc88',
    map: goldCollarTex.map,
    roughness: 1.0,
    roughnessMap: goldCollarTex.roughnessMap,
    metalness: 0.68,
    normalMap: goldCollarTex.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    envMapIntensity: 0.75,
  });
  disposablesMat.push(collarMat);

  const collarMesh = registerMesh(new THREE.Mesh(collarGeo, collarMat));
  capGroup.add(collarMesh);

  // Twin fine braided gold cord borders edging the waist band
  const cordTopGeo = new THREE.TorusGeometry(0.334, 0.013, 12, 72);
  cordTopGeo.rotateX(Math.PI * 0.5);
  const cordBotGeo = new THREE.TorusGeometry(0.336, 0.013, 12, 72);
  cordBotGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(cordTopGeo, cordBotGeo);

  const cordTop = registerMesh(new THREE.Mesh(cordTopGeo, collarMat), false);
  cordTop.position.y = 0.056;
  const cordBot = registerMesh(new THREE.Mesh(cordBotGeo, collarMat), false);
  cordBot.position.y = -0.056;
  capGroup.add(cordTop, cordBot);

  // 4. Plush Matte-Black Lower Belly Cuff with Chunky Crimson Fuzhou Hibiscus Cross-Stitch
  const sleeveMaps = createEmbroiderySleeveMaps(storyIndex, maxAnisotropy);
  Object.values(sleeveMaps).forEach((t) => t && t.dispose && disposablesTex.push(t));

  const sleeveProfile = bodyProfile.filter(([, y]) => y >= 0.16 && y <= 1.04);
  const sleevePhiHalf = 1.72;
  const sleeveGeo = createLoftedGeometry({
    profile: sleeveProfile,
    radialFn: (theta, r, y, vNorm) => radialFn(theta, r, y, vNorm) + 0.012,
    segmentsU: 88,
    phiStart: -sleevePhiHalf,
    phiLength: sleevePhiHalf * 2,
    closedLoop: false,
    uvMode: 'arclength',
  });
  disposablesGeo.push(sleeveGeo);

  const revealUniform = { value: 1.0 };
  const sleeveMat = createEmbroideryMaterial(sleeveMaps, revealUniform);
  disposablesMat.push(sleeveMat);

  const embroideryMesh = registerMesh(new THREE.Mesh(sleeveGeo, sleeveMat));
  bodyGroup.add(embroideryMesh);

  // 5. Gnarled Dark-Brown Banyan Twig + Sparse Delicate Seed Pearls
  const ornamentGroup = new THREE.Group();
  bodyGroup.add(ornamentGroup);

  const woodyTwigMat = new THREE.MeshStandardMaterial({
    color: '#4f3827',
    roughness: 0.92,
    metalness: 0.02,
    normalMap: braidedCordTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    envMapIntensity: 0.15,
  });
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: '#f7f4ec',
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.65,
  });
  disposablesMat.push(woodyTwigMat, pearlMat);

  const tubes = [];
  const beads = [];

  const addWrappedTwig = (waypoints, rStart, rEnd, segments = 132, knobbiness = 0.15) => {
    const { geometry, curve } = createTaperedWrappedTube(
      bodyProfile,
      radialFn,
      waypoints,
      rStart,
      rEnd,
      segments,
      9,
      knobbiness
    );
    disposablesGeo.push(geometry);
    const mesh = registerMesh(new THREE.Mesh(geometry, woodyTwigMat), false);
    ornamentGroup.add(mesh);
    const totalCount = geometry.index ? geometry.index.count : geometry.attributes.position.count;
    tubes.push({ mesh, geometry, totalCount, curve });
    return curve;
  };

  const addPearl = (curve, t, radius, offsetVec) => {
    const pos = curve.getPointAt(THREE.MathUtils.clamp(t, 0.04, 0.96));
    if (offsetVec) pos.add(offsetVec);
    const geo = new THREE.SphereGeometry(radius, 16, 12);
    disposablesGeo.push(geo);
    const mesh = registerMesh(new THREE.Mesh(geo, pearlMat), false);
    mesh.position.copy(pos);
    ornamentGroup.add(mesh);
    beads.push({ mesh, delay: 0.28 + t * 0.52 });
  };

  // Main gnarled banyan twig hugging waist & lower belly, poking delicately past right silhouette
  const mainTwig = addWrappedTwig(
    [
      { theta: -Math.PI * 0.78, y: 0.30, lift: 0.022 },
      { theta: -Math.PI * 0.44, y: 0.42, lift: 0.026 },
      { theta: -Math.PI * 0.10, y: 0.54, lift: 0.032 },
      { theta: Math.PI * 0.20, y: 0.38, lift: 0.034 },
      { theta: Math.PI * 0.46, y: 0.30, lift: 0.056 },
      { theta: Math.PI * 0.52, y: 0.41, lift: 0.26 },
      { theta: Math.PI * 0.56, y: 0.54, lift: 0.46 },
    ],
    0.017,
    0.0052,
    132,
    0.16
  );

  // Secondary slender twig sweeping from waist cleanly UNDERNEATH N°01 / 壹 on the lower back belly
  const lowerTwig = addWrappedTwig(
    [
      { theta: -Math.PI * 0.42, y: 0.98, lift: 0.024 },
      { theta: -Math.PI * 0.14, y: 0.72, lift: 0.028 },
      { theta: Math.PI * 0.24, y: 0.46, lift: 0.030 },
      { theta: Math.PI * 0.64, y: 0.26, lift: 0.024 },
      { theta: Math.PI * 1.02, y: 0.17, lift: 0.024 }, // Cleanly below N°01 / 壹!
      { theta: Math.PI * 1.44, y: 0.23, lift: 0.024 },
      { theta: Math.PI * 1.78, y: 0.20, lift: 0.024 },
    ],
    0.014,
    0.0068,
    136,
    0.14
  );

  addPearl(mainTwig, 0.32, 0.030, new THREE.Vector3(0.0, 0.022, 0.015));
  addPearl(mainTwig, 0.52, 0.033, new THREE.Vector3(0.015, 0.02, 0.015));
  addPearl(lowerTwig, 0.24, 0.031, new THREE.Vector3(0.01, 0.02, 0.015));
  addPearl(lowerTwig, 0.42, 0.028, new THREE.Vector3(0.015, -0.01, 0.01));
  addPearl(lowerTwig, 0.68, 0.029, new THREE.Vector3(0.0, 0.018, -0.015));

  // 6. Ground Shadow
  const shadowBaseX = 0.44;
  const { shadowMesh, shadowGeo, shadowMat } = createGroundShadowMesh(
    shadowTex,
    [2.38, 1.48],
    shadowBaseX
  );
  disposablesGeo.push(shadowGeo);
  disposablesMat.push(shadowMat);
  root.add(shadowMesh);

  // Choreography helpers: waist band seats cleanly (NO floating perfume cap!) + hibiscus blooms + twigs wind
  const setStageProgress = (secondaryP) => {
    const p = THREE.MathUtils.clamp(secondaryP, 0, 1);
    const radialScale = THREE.MathUtils.lerp(1.26, 1.0, p);
    capGroup.scale.set(radialScale, 1.0, radialScale);
    capGroup.position.y = baseCapY + (1 - p) * 0.26;
    collarMat.opacity = THREE.MathUtils.smoothstep(p, 0.0, 0.25);
    collarMat.transparent = p < 0.99;
    capGroup.visible = p > 0.01;
  };

  const setRevealProgress = (t) => {
    const p = THREE.MathUtils.clamp(t, 0, 1);
    revealUniform.value = p;

    const cuffOpacity = THREE.MathUtils.smoothstep(p, 0.0, 0.24);
    sleeveMat.opacity = cuffOpacity;
    embroideryMesh.visible = cuffOpacity > 0.01;

    const cordP = THREE.MathUtils.smoothstep(p, 0.08, 0.95);
    for (const item of tubes) {
      const drawCount = Math.floor(item.totalCount * cordP);
      item.geometry.setDrawRange(0, drawCount - (drawCount % 3));
      item.mesh.visible = drawCount >= 3;
    }

    for (const b of beads) {
      const bp = THREE.MathUtils.smoothstep(p, b.delay * 0.72, Math.min(1, b.delay * 0.72 + 0.28));
      const s = bp < 1 ? bp * (1 + 0.14 * Math.sin(bp * Math.PI)) : 1;
      b.mesh.scale.setScalar(Math.max(0.001, s));
      b.mesh.visible = bp > 0.01;
    }
  };

  const dispose = () => {
    disposablesGeo.forEach((g) => g.dispose());
    disposablesMat.forEach((m) => m.dispose());
    disposablesTex.forEach((t) => t.dispose());
  };

  return {
    storyIndex,
    root,
    spinGroup,
    bodyGroup,
    capGroup,
    collarMesh,
    embroideryMesh,
    shadowMesh,
    shadowBaseX,
    pickTargets,
    baseCapY,
    usesCustomStage: true,
    setStageProgress,
    setRevealProgress,
    dispose,
  };
}

/* ============================================================================
 * ARTIFACT 2 (NO. 02 · CENTER): 半展福州油纸伞 — Half-Open 24-Rib Oil-Paper Umbrella
 * Modeled directly on 02-oil-umbrella.webp — iconic 24-gore canopy, 24 bamboo ribs,
 * 24 diagonal stretcher struts, gold-laced runner, turned bamboo handle & crimson tassel,
 * seated solidly in a minimal matte-obsidian circular display plinth!
 * ========================================================================== */
function buildOilPaperUmbrella(story, sharedResources) {
  const storyIndex = 1;
  const { lacquerMicroTex, goldCollarTex, braidedCordTex, shadowTex, maxAnisotropy } =
    sharedResources;

  const root = new THREE.Group();
  root.name = 'vessel-1-oil-paper-umbrella';

  const spinGroup = new THREE.Group();
  root.add(spinGroup);

  const bodyGroup = new THREE.Group();
  spinGroup.add(bodyGroup);

  const disposablesGeo = [];
  const disposablesMat = [];
  const disposablesTex = [];
  const pickTargets = [];

  const registerMesh = (mesh, isPickable = true) => {
    mesh.userData.vesselIndex = storyIndex;
    if (isPickable) pickTargets.push(mesh);
    return mesh;
  };

  // Shared craft materials
  const matteObsidianMat = new THREE.MeshStandardMaterial({
    color: '#1e1f23',
    roughness: 1.0,
    roughnessMap: lacquerMicroTex.roughnessMap,
    metalness: 0.03,
    normalMap: lacquerMicroTex.normalMap,
    normalScale: new THREE.Vector2(0.14, 0.14),
    envMapIntensity: 0.22,
  });
  // Rich smoked dark bamboo (长骨 / 竹柄) — distinct warm dark timber tone, satin-matte finish
  const darkBambooMat = new THREE.MeshStandardMaterial({
    color: '#342218',
    roughness: 0.78,
    metalness: 0.04,
    normalMap: braidedCordTex.normalMap,
    normalScale: new THREE.Vector2(0.32, 0.32),
    envMapIntensity: 0.28,
  });
  // Reddish-mahogany lacquered bamboo rib tips protruding gently past the scalloped paper edge (02-oil-umbrella.webp!)
  const ribTipMat = new THREE.MeshStandardMaterial({
    color: '#5a251a',
    roughness: 0.72,
    metalness: 0.05,
    envMapIntensity: 0.30,
  });
  // Woven antique-gold thread material (crown ferrule, runner wrap, five-color lacing, hem thread)
  const goldThreadMat = new THREE.MeshStandardMaterial({
    color: '#e5ca80',
    map: goldCollarTex.map,
    roughness: 1.0,
    roughnessMap: goldCollarTex.roughnessMap,
    metalness: 0.70,
    normalMap: goldCollarTex.normalMap,
    normalScale: new THREE.Vector2(1.05, 1.05),
    envMapIntensity: 0.78,
  });
  // Deep Fuzhou emerald-jade silk accent thread for traditional five-color umbrella lacing (五色穿花)
  const jadeThreadMat = new THREE.MeshStandardMaterial({
    color: '#2d6c52',
    roughness: 0.76,
    metalness: 0.12,
    envMapIntensity: 0.30,
  });
  // Crimson silk tassel cord
  const crimsonSilkMat = new THREE.MeshStandardMaterial({
    color: '#8f1b22',
    roughness: 0.76,
    metalness: 0.06,
    normalMap: braidedCordTex.normalMap,
    normalScale: new THREE.Vector2(0.70, 0.70),
    envMapIntensity: 0.28,
  });
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: '#f7f4ec',
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.65,
  });
  disposablesMat.push(
    matteObsidianMat,
    darkBambooMat,
    ribTipMat,
    goldThreadMat,
    jadeThreadMat,
    crimsonSilkMat,
    pearlMat
  );

  // ---------------------------------------------------------------------------
  // 1. Minimal Architectural Matte-Obsidian Circular Display Plinth (grounded solidly at y = 0!)
  // ---------------------------------------------------------------------------
  const plinthProfile = [
    [0.42, 0.0],
    [0.445, 0.022],
    [0.438, 0.088],
    [0.395, 0.124],
    [0.32, 0.146],
    [0.005, 0.15],
  ];
  const plinthGeo = createLoftedGeometry({
    profile: plinthProfile,
    radialFn: (_th, r) => r,
    segmentsU: 72,
    closedLoop: true,
    capBottom: true,
    capTop: true,
  });
  disposablesGeo.push(plinthGeo);
  const plinthMesh = registerMesh(new THREE.Mesh(plinthGeo, matteObsidianMat));
  bodyGroup.add(plinthMesh);

  // Subtle inlaid antique-gold ring encircling the display plinth
  const plinthGoldGeo = new THREE.TorusGeometry(0.441, 0.0075, 12, 72);
  plinthGoldGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(plinthGoldGeo);
  const plinthGold = registerMesh(new THREE.Mesh(plinthGoldGeo, goldThreadMat), false);
  plinthGold.position.y = 0.082;
  bodyGroup.add(plinthGold);

  // ---------------------------------------------------------------------------
  // 2. Poised Half-Open Umbrella Tilt Group (~14° forward-right museum lean!)
  // Anchored cleanly inside the plinth so visual center-of-mass sits centered over caption!
  // ---------------------------------------------------------------------------
  const TILT_X = 0.132; // ~7.6° forward toward viewer (reveals bamboo runner & struts underneath!)
  const TILT_Z = -0.205; // ~11.7° right lean -> combined ~14.0° poised forward-right museum lean!

  const umbrellaAxisGroup = new THREE.Group();
  umbrellaAxisGroup.position.set(-0.20, 0.135, -0.11);
  umbrellaAxisGroup.rotation.set(TILT_X, 0, TILT_Z);
  bodyGroup.add(umbrellaAxisGroup);

  // Angled matte-obsidian & antique-gold holder socket locking the bamboo shaft into the plinth
  const socketGeo = new THREE.CylinderGeometry(0.056, 0.084, 0.14, 28);
  disposablesGeo.push(socketGeo);
  const socketMesh = registerMesh(new THREE.Mesh(socketGeo, matteObsidianMat));
  socketMesh.position.y = 0.04;
  umbrellaAxisGroup.add(socketMesh);

  const socketCollarGeo = new THREE.TorusGeometry(0.057, 0.007, 10, 32);
  socketCollarGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(socketCollarGeo);
  const socketCollar = registerMesh(new THREE.Mesh(socketCollarGeo, goldThreadMat), false);
  socketCollar.position.y = 0.105;
  umbrellaAxisGroup.add(socketCollar);

  // ---------------------------------------------------------------------------
  // 3. Turned Dark-Bamboo Shaft (竹柄) with Authentic Bamboo Nodes (竹节) & Grip
  // ---------------------------------------------------------------------------
  const CROWN_S = 2.24;
  const shaftGeo = new THREE.CylinderGeometry(0.023, 0.029, CROWN_S + 0.06, 20);
  disposablesGeo.push(shaftGeo);
  const shaftMesh = registerMesh(new THREE.Mesh(shaftGeo, darkBambooMat));
  shaftMesh.position.y = CROWN_S * 0.5;
  umbrellaAxisGroup.add(shaftMesh);

  // Sculpted bamboo grip sleeve at base of shaft
  const gripGeo = new THREE.CylinderGeometry(0.038, 0.042, 0.34, 24);
  disposablesGeo.push(gripGeo);
  const gripMesh = registerMesh(new THREE.Mesh(gripGeo, darkBambooMat));
  gripMesh.position.y = 0.24;
  umbrellaAxisGroup.add(gripMesh);

  // Twin gold rings bounding the bamboo handle grip
  const gripRingGeo = new THREE.TorusGeometry(0.040, 0.007, 10, 32);
  gripRingGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(gripRingGeo);
  const gripRingTop = registerMesh(new THREE.Mesh(gripRingGeo, goldThreadMat), false);
  gripRingTop.position.y = 0.405;
  const gripRingBot = registerMesh(new THREE.Mesh(gripRingGeo, goldThreadMat), false);
  gripRingBot.position.y = 0.105;
  umbrellaAxisGroup.add(gripRingTop, gripRingBot);

  // Authentic protruding bamboo node rings (竹节) along the shaft
  const nodeGeo = new THREE.TorusGeometry(0.028, 0.0055, 8, 24);
  nodeGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(nodeGeo);
  for (const sNode of [0.62, 0.94, 1.28, 1.62, 1.94]) {
    const node = new THREE.Mesh(nodeGeo, darkBambooMat);
    node.position.y = sNode;
    umbrellaAxisGroup.add(node);
  }

  // Hanging Crimson & Antique-Gold Silk Tassel Knot (伞穗流苏) attached to handle grip
  const tasselPivot = new THREE.Group();
  tasselPivot.position.set(0.036, 0.40, 0.02);
  // Counter-rotate tilt so gravity pulls the silk tassel vertically downward!
  tasselPivot.rotation.set(-TILT_X, 0, -TILT_Z);
  umbrellaAxisGroup.add(tasselPivot);

  const tasselCordPts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.045, -0.05, 0.02),
    new THREE.Vector3(0.055, -0.14, 0.025),
  ];
  const { geometry: tasselLoopGeo } = createTaperedCurveTube(tasselCordPts, 0.0075, 0.007, 24, 7);
  disposablesGeo.push(tasselLoopGeo);
  tasselPivot.add(registerMesh(new THREE.Mesh(tasselLoopGeo, crimsonSilkMat), false));

  // Gold knot bead & silk tassel head
  const knotGoldGeo = new THREE.SphereGeometry(0.022, 14, 12);
  disposablesGeo.push(knotGoldGeo);
  const knotGold = new THREE.Mesh(knotGoldGeo, goldThreadMat);
  knotGold.position.set(0.055, -0.15, 0.025);
  tasselPivot.add(knotGold);

  const tasselSkirtGeo = new THREE.ConeGeometry(0.032, 0.21, 14, 1, false);
  disposablesGeo.push(tasselSkirtGeo);
  const tasselSkirt = new THREE.Mesh(tasselSkirtGeo, crimsonSilkMat);
  tasselSkirt.position.set(0.055, -0.265, 0.025);
  tasselPivot.add(tasselSkirt);

  const tasselGoldCapGeo = new THREE.CylinderGeometry(0.014, 0.019, 0.032, 14);
  disposablesGeo.push(tasselGoldCapGeo);
  const tasselGoldCap = new THREE.Mesh(tasselGoldCapGeo, goldThreadMat);
  tasselGoldCap.position.set(0.055, -0.172, 0.025);
  tasselPivot.add(tasselGoldCap);

  // ---------------------------------------------------------------------------
  // 4. Crown Ferrule (伞顶) & Finial Cap
  // ---------------------------------------------------------------------------
  const collarGeo = new THREE.CylinderGeometry(0.048, 0.072, 0.078, 32);
  disposablesGeo.push(collarGeo);
  const collarMesh = registerMesh(new THREE.Mesh(collarGeo, goldThreadMat));
  collarMesh.position.y = CROWN_S + 0.028;
  umbrellaAxisGroup.add(collarMesh);

  const crownFinialGeo = new THREE.ConeGeometry(0.036, 0.095, 24);
  disposablesGeo.push(crownFinialGeo);
  const crownFinial = registerMesh(new THREE.Mesh(crownFinialGeo, matteObsidianMat));
  crownFinial.position.y = CROWN_S + 0.105;
  umbrellaAxisGroup.add(crownFinial);

  // ---------------------------------------------------------------------------
  // 5. Mechanical Half-Open 24-Gore Canopy + 24 Ribs + 24 Struts (opens smoothly during entrance!)
  // ---------------------------------------------------------------------------
  const baseCapY = CROWN_S;
  const capGroup = new THREE.Group();
  capGroup.position.y = baseCapY;
  umbrellaAxisGroup.add(capGroup);

  const RIBS = 24;
  // Curved half-open Chinese oil-paper umbrella dome meridian (hem y = -1.04 up to crown y = 0)
  const canopyProfile = sampleProfile(
    [
      [0.955, -1.03], // Outer scalloped hem
      [0.910, -0.81],
      [0.815, -0.55],
      [0.665, -0.32],
      [0.455, -0.145],
      [0.230, -0.042],
      [0.052, 0.0], // Crown ferrule meeting edge
    ],
    34
  );

  // 24-gore subtle taut-paper radial dip + scalloped hem arch between ribs!
  const canopyRadialFn = (theta, r, _y, vNorm) => {
    const raw = ((theta / (Math.PI * 2)) * RIBS) % 1;
    const g = raw < 0 ? raw + 1 : raw;
    const between = Math.sin(g * Math.PI);
    const dip = (1 - vNorm) * 0.026;
    return r * (1 - dip * between);
  };

  const canopyScallopY = (theta, _r, _y, vNorm) => {
    const raw = ((theta / (Math.PI * 2)) * RIBS) % 1;
    const g = raw < 0 ? raw + 1 : raw;
    const arch = Math.sin(g * Math.PI);
    // Scalloped paper arches gently upward between protruding bamboo rib tips along outer hem
    return 0.032 * arch * Math.pow(1 - vNorm, 3.2);
  };

  const bodyMaps = createLacquerBodyMaps(storyIndex, story, maxAnisotropy);
  Object.values(bodyMaps).forEach((t) => t && disposablesTex.push(t));

  // Outer 24-gore matte charcoal oiled-paper canopy (96 U segments = 4 exact segments per gore!)
  const canopyGeo = createLoftedGeometry({
    profile: canopyProfile,
    radialFn: canopyRadialFn,
    yOffsetFn: canopyScallopY,
    segmentsU: RIBS * 4,
    phiStart: 0,
    phiLength: Math.PI * 2,
    closedLoop: true,
    uvMode: 'arclength',
  });
  disposablesGeo.push(canopyGeo);

  const canopyOuterMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: bodyMaps.map,
    roughness: 1.0,
    roughnessMap: bodyMaps.roughnessMap,
    metalness: 1.0,
    metalnessMap: bodyMaps.metalnessMap,
    normalMap: bodyMaps.normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    side: THREE.FrontSide,
    envMapIntensity: 0.44,
  });
  disposablesMat.push(canopyOuterMat);

  const canopyMesh = registerMesh(new THREE.Mesh(canopyGeo, canopyOuterMat));
  capGroup.add(canopyMesh);

  // Warm dark oiled-paper underside lining so peeking underneath shows rich craft depth behind the 24 ribs!
  const canopyInnerMat = new THREE.MeshStandardMaterial({
    color: '#251d17',
    roughness: 0.86,
    metalness: 0.03,
    normalMap: bodyMaps.normalMap,
    normalScale: new THREE.Vector2(0.65, 0.65),
    side: THREE.BackSide,
    envMapIntensity: 0.22,
  });
  disposablesMat.push(canopyInnerMat);
  const canopyInnerMesh = registerMesh(new THREE.Mesh(canopyGeo, canopyInnerMat), false);
  canopyInnerMesh.scale.set(0.994, 0.994, 0.994);
  capGroup.add(canopyInnerMesh);

  // ---------------------------------------------------------------------------
  // 6. 24 Real 3D Radial Dark-Bamboo Ribs (长骨) + Protruding Reddish Tips + 24 Stretcher Struts (短撑骨)
  // ---------------------------------------------------------------------------
  const ribsGroup = new THREE.Group();
  capGroup.add(ribsGroup);

  // Build one curved bamboo rib template along theta = 0, then clone/rotate 24 times!
  const ribPts = [];
  for (let i = canopyProfile.length - 1; i >= 0; i -= 3) {
    const [r, y] = canopyProfile[i];
    ribPts.push(new THREE.Vector3(0, y - 0.008, Math.max(0.03, r - 0.009)));
  }
  // Ensure outer hem point + subtle protruding tip past scalloped paper edge (02-oil-umbrella.webp!)
  const [hemR, hemY] = canopyProfile[0];
  ribPts.push(new THREE.Vector3(0, hemY - 0.007, hemR - 0.006));
  const { geometry: singleRibGeo } = createTaperedCurveTube(ribPts, 0.0095, 0.0065, 22, 6);
  disposablesGeo.push(singleRibGeo);

  // Protruding reddish lacquered bamboo rib tip extending 0.046 past the paper edge
  const tipPts = [
    new THREE.Vector3(0, hemY - 0.004, hemR - 0.01),
    new THREE.Vector3(0, hemY - 0.036, hemR + 0.034),
  ];
  const { geometry: singleTipGeo } = createTaperedCurveTube(tipPts, 0.0068, 0.0045, 6, 6);
  disposablesGeo.push(singleTipGeo);

  // Stretcher strut geometry (connects runner at yLocal = -1.26, r = 0.048 up to rib joint at mid-canopy!)
  const jointIdx = Math.floor(canopyProfile.length * 0.48);
  const [jointR, jointY] = canopyProfile[jointIdx];
  const runnerYLocal = -1.26;
  const strutStart = new THREE.Vector3(0, runnerYLocal, 0.046);
  const strutEnd = new THREE.Vector3(0, jointY - 0.012, jointR - 0.012);
  const strutVec = new THREE.Vector3().subVectors(strutEnd, strutStart);
  const strutLen = strutVec.length();
  const singleStrutGeo = new THREE.CylinderGeometry(0.0055, 0.0068, strutLen, 6);
  // Orient strut template cleanly in local Y-Z plane from strutStart to strutEnd
  const strutMid = new THREE.Vector3().addVectors(strutStart, strutEnd).multiplyScalar(0.5);
  const strutQuat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    strutVec.clone().normalize()
  );
  singleStrutGeo.applyQuaternion(strutQuat);
  singleStrutGeo.translate(strutMid.x, strutMid.y, strutMid.z);
  disposablesGeo.push(singleStrutGeo);

  for (let k = 0; k < RIBS; k++) {
    const theta = (k / RIBS) * Math.PI * 2;
    const ribHolder = new THREE.Group();
    ribHolder.rotation.y = theta;

    ribHolder.add(new THREE.Mesh(singleRibGeo, darkBambooMat));
    ribHolder.add(new THREE.Mesh(singleTipGeo, ribTipMat));
    ribHolder.add(new THREE.Mesh(singleStrutGeo, darkBambooMat));
    ribsGroup.add(ribHolder);
  }

  // Traditional Fuzhou Five-Color Silk Star-Lacing (五色穿花缠线) woven across all 24 inner struts!
  const addLacingRing = (frac, radiusTube, mat) => {
    const rRing = THREE.MathUtils.lerp(0.046, jointR - 0.012, frac);
    const yRing = THREE.MathUtils.lerp(runnerYLocal, jointY - 0.012, frac);
    const pts = [];
    for (let k = 0; k <= RIBS; k++) {
      const th = (k / RIBS) * Math.PI * 2;
      const zig = k % 2 === 0 ? 0.014 : -0.014;
      pts.push(new THREE.Vector3(rRing * Math.sin(th), yRing + zig, rRing * Math.cos(th)));
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, radiusTube, 6, true);
    disposablesGeo.push(geo);
    ribsGroup.add(new THREE.Mesh(geo, mat));
  };
  addLacingRing(0.32, 0.0055, goldThreadMat);
  addLacingRing(0.52, 0.0048, jadeThreadMat);
  addLacingRing(0.70, 0.0052, goldThreadMat);

  // Articulated Bamboo Runner Collar (伞巢) wrapped in woven antique-gold & jade thread!
  const runnerGroup = new THREE.Group();
  runnerGroup.position.y = CROWN_S + runnerYLocal; // s = 1.08 (sits visibly right below canopy hem!)
  umbrellaAxisGroup.add(runnerGroup);

  const runnerCoreGeo = new THREE.CylinderGeometry(0.052, 0.056, 0.13, 24);
  disposablesGeo.push(runnerCoreGeo);
  runnerGroup.add(registerMesh(new THREE.Mesh(runnerCoreGeo, darkBambooMat)));

  const runnerWrapGeo = new THREE.CylinderGeometry(0.057, 0.059, 0.068, 28);
  disposablesGeo.push(runnerWrapGeo);
  runnerGroup.add(registerMesh(new THREE.Mesh(runnerWrapGeo, goldThreadMat), false));

  const runnerJadeRingGeo = new THREE.TorusGeometry(0.058, 0.007, 10, 28);
  runnerJadeRingGeo.rotateX(Math.PI * 0.5);
  disposablesGeo.push(runnerJadeRingGeo);
  const runnerJadeTop = new THREE.Mesh(runnerJadeRingGeo, jadeThreadMat);
  runnerJadeTop.position.y = 0.038;
  const runnerJadeBot = new THREE.Mesh(runnerJadeRingGeo, jadeThreadMat);
  runnerJadeBot.position.y = -0.038;
  runnerGroup.add(runnerJadeTop, runnerJadeBot);

  // ---------------------------------------------------------------------------
  // 7. Direct-Stitched Ivory Fuzhou Jasmine Cross-Stitch + Braided Gold Rim Thread & Tiny Pearls
  // ---------------------------------------------------------------------------
  const sleeveMaps = createEmbroiderySleeveMaps(storyIndex, maxAnisotropy);
  Object.values(sleeveMaps).forEach((t) => t && t.dispose && disposablesTex.push(t));

  // Hugs the front half of the 24-gore canopy (leaving the opposite back gore 100% open for N°02 / 贰!)
  const sleeveProfile = canopyProfile.slice(2, canopyProfile.length - 4);
  const sleevePhiHalf = 1.62;
  const sleeveGeo = createLoftedGeometry({
    profile: sleeveProfile,
    radialFn: (theta, r, y, vNorm) => canopyRadialFn(theta, r, y, vNorm * 0.84 + 0.06) + 0.011,
    yOffsetFn: (theta, r, y, vNorm) => canopyScallopY(theta, r, y, vNorm * 0.84 + 0.06),
    segmentsU: 76,
    phiStart: -sleevePhiHalf,
    phiLength: sleevePhiHalf * 2,
    closedLoop: false,
    uvMode: 'arclength',
  });
  disposablesGeo.push(sleeveGeo);

  const revealUniform = { value: 1.0 };
  const sleeveMat = createEmbroideryMaterial(sleeveMaps, revealUniform);
  disposablesMat.push(sleeveMat);

  const embroideryMesh = registerMesh(new THREE.Mesh(sleeveGeo, sleeveMat));
  capGroup.add(embroideryMesh);

  // Delicate braided antique-gold rim thread winding along the scalloped hem + tiny pearls near jasmine
  const tubes = [];
  const beads = [];

  const hemPts = [];
  const hemSteps = RIBS * 4;
  for (let i = 0; i <= hemSteps; i++) {
    const th = -Math.PI + (i / hemSteps) * Math.PI * 2.01;
    const rr = canopyRadialFn(th, hemR, hemY, 0) + 0.004;
    const yy = hemY + canopyScallopY(th, hemR, hemY, 0) + 0.008;
    hemPts.push(new THREE.Vector3(rr * Math.sin(th), yy, rr * Math.cos(th)));
  }
  const { geometry: hemThreadGeo, curve: hemCurve } = createTaperedCurveTube(
    hemPts,
    0.0075,
    0.0075,
    192,
    7
  );
  disposablesGeo.push(hemThreadGeo);
  const hemThreadMesh = registerMesh(new THREE.Mesh(hemThreadGeo, goldThreadMat), false);
  capGroup.add(hemThreadMesh);
  tubes.push({
    mesh: hemThreadMesh,
    geometry: hemThreadGeo,
    totalCount: hemThreadGeo.index ? hemThreadGeo.index.count : hemThreadGeo.attributes.position.count,
    curve: hemCurve,
  });

  // Subtle sparse off-white seed pearls perched delicately along the jasmine hem & canopy front
  const pearlSpecs = [
    { th: -0.58, vIdx: 5, r: 0.028, delay: 0.34 },
    { th: -0.18, vIdx: 11, r: 0.031, delay: 0.44 },
    { th: 0.32, vIdx: 14, r: 0.029, delay: 0.52 },
    { th: 0.72, vIdx: 8, r: 0.027, delay: 0.62 },
    { th: 0.14, vIdx: 4, r: 0.026, delay: 0.70 },
  ];
  for (const ps of pearlSpecs) {
    const [pr, py] = canopyProfile[ps.vIdx];
    const vNorm = ps.vIdx / (canopyProfile.length - 1);
    const rr = canopyRadialFn(ps.th, pr, py, vNorm) + 0.024;
    const yy = py + canopyScallopY(ps.th, pr, py, vNorm);
    const pGeo = new THREE.SphereGeometry(ps.r, 14, 12);
    disposablesGeo.push(pGeo);
    const pMesh = registerMesh(new THREE.Mesh(pGeo, pearlMat), false);
    pMesh.position.set(rr * Math.sin(ps.th), yy, rr * Math.cos(ps.th));
    capGroup.add(pMesh);
    beads.push({ mesh: pMesh, delay: ps.delay });
  }

  // ---------------------------------------------------------------------------
  // 8. Ground Shadow
  // ---------------------------------------------------------------------------
  const shadowBaseX = 0.42;
  const { shadowMesh, shadowGeo, shadowMat } = createGroundShadowMesh(
    shadowTex,
    [2.32, 1.44],
    shadowBaseX
  );
  disposablesGeo.push(shadowGeo);
  disposablesMat.push(shadowMat);
  root.add(shadowMesh);

  // Mechanical Umbrella Opening Choreography (`secondaryP: 0 -> 1`):
  // 0 = compact folded-tilt umbrella; 1 = poised half-open 24-rib Fuzhou oil-paper umbrella!
  const setStageProgress = (secondaryP) => {
    const p = THREE.MathUtils.clamp(secondaryP, 0, 1);
    const radScale = THREE.MathUtils.lerp(0.24, 1.0, p);
    const heightScale = THREE.MathUtils.lerp(1.20, 1.0, p);
    capGroup.scale.set(radScale, heightScale, radScale);
    capGroup.position.y = baseCapY;

    // Articulated runner slides upward along the bamboo shaft to lock the struts open!
    runnerGroup.position.y = THREE.MathUtils.lerp(CROWN_S - 1.54, CROWN_S + runnerYLocal, p);
  };

  const setRevealProgress = (t) => {
    const p = THREE.MathUtils.clamp(t, 0, 1);
    revealUniform.value = p;
    sleeveMat.opacity = THREE.MathUtils.smoothstep(p, 0.0, 0.14);
    embroideryMesh.visible = p > 0.02;

    const cordP = THREE.MathUtils.smoothstep(p, 0.06, 0.94);
    for (const item of tubes) {
      const drawCount = Math.floor(item.totalCount * cordP);
      item.geometry.setDrawRange(0, drawCount - (drawCount % 3));
      item.mesh.visible = drawCount >= 3;
    }

    for (const b of beads) {
      const bp = THREE.MathUtils.smoothstep(p, b.delay * 0.72, Math.min(1, b.delay * 0.72 + 0.28));
      const s = bp < 1 ? bp * (1 + 0.14 * Math.sin(bp * Math.PI)) : 1;
      b.mesh.scale.setScalar(Math.max(0.001, s));
      b.mesh.visible = bp > 0.01;
    }
  };

  const dispose = () => {
    disposablesGeo.forEach((g) => g.dispose());
    disposablesMat.forEach((m) => m.dispose());
    disposablesTex.forEach((t) => t.dispose());
  };

  return {
    storyIndex,
    root,
    spinGroup,
    bodyGroup,
    capGroup,
    collarMesh,
    embroideryMesh,
    shadowMesh,
    shadowBaseX,
    pickTargets,
    baseCapY,
    usesCustomStage: true,
    setStageProgress,
    setRevealProgress,
    dispose,
  };
}

/* ============================================================================
 * ARTIFACT 3 (NO. 03 · RIGHT): 寿山石博古钮方印 — Carved Shoushan Stone Seal on Ebony Plinth
 * Modeled directly on 05-shoushan-stone.webp — 4-footed carved dark-ebony Ming plinth with
 * real open air between cabriole legs, crisp chamfered square black Shoushan stone prism,
 * pierced archaic cloud-scroll finial (ZERO perfume cap!), and braided violet-gold silk tassel!
 * ========================================================================== */
function buildShoushanStoneSeal(story, sharedResources) {
  const storyIndex = 2;
  const { lacquerMicroTex, goldCollarTex, braidedCordTex, shadowTex, maxAnisotropy } =
    sharedResources;

  const root = new THREE.Group();
  root.name = 'vessel-2-shoushan-stone-seal';

  const spinGroup = new THREE.Group();
  root.add(spinGroup);

  const bodyGroup = new THREE.Group();
  spinGroup.add(bodyGroup);

  const disposablesGeo = [];
  const disposablesMat = [];
  const disposablesTex = [];
  const pickTargets = [];

  const registerMesh = (mesh, isPickable = true) => {
    mesh.userData.vesselIndex = storyIndex;
    if (isPickable) pickTargets.push(mesh);
    return mesh;
  };

  // Materials
  const ebonyPlinthMat = new THREE.MeshStandardMaterial({
    color: '#1b1414', // Hand-rubbed antique Ming dark rosewood-ebony (红木几座)
    roughness: 0.80,
    metalness: 0.04,
    normalMap: lacquerMicroTex.normalMap,
    normalScale: new THREE.Vector2(0.18, 0.18),
    envMapIntensity: 0.28,
  });

  const stoneFinialMat = new THREE.MeshStandardMaterial({
    color: '#212227', // Seamless chalky ultra-matte obsidian Shoushan stone
    roughness: 1.0,
    roughnessMap: lacquerMicroTex.roughnessMap,
    metalness: 0.02,
    normalMap: lacquerMicroTex.normalMap,
    normalScale: new THREE.Vector2(0.16, 0.16),
    envMapIntensity: 0.24,
  });

  const goldInlayMat = new THREE.MeshStandardMaterial({
    color: '#e5c97c',
    map: goldCollarTex.map,
    roughness: 0.36,
    metalness: 0.78,
    normalMap: goldCollarTex.normalMap,
    normalScale: new THREE.Vector2(0.6, 0.6),
    envMapIntensity: 0.82,
  });

  const violetTasselMat = new THREE.MeshStandardMaterial({
    color: '#6338be',
    roughness: 0.74,
    metalness: 0.08,
    normalMap: braidedCordTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    envMapIntensity: 0.30,
  });

  const goldCordMat = new THREE.MeshStandardMaterial({
    color: '#c9a650',
    roughness: 0.56,
    metalness: 0.52,
    normalMap: braidedCordTex.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    envMapIntensity: 0.55,
  });

  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: '#f3f0f8',
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.65,
  });

  disposablesMat.push(
    ebonyPlinthMat,
    stoneFinialMat,
    goldInlayMat,
    violetTasselMat,
    goldCordMat,
    pearlMat
  );

  // ---------------------------------------------------------------------------
  // 1. Carved 4-Footed Stepped Dark-Ebony Display Plinth (四足红木几座, y = 0.00..0.50)
  // ---------------------------------------------------------------------------
  const plinthGroup = new THREE.Group();
  bodyGroup.add(plinthGroup);

  // 1a. Stepped molded top deck & recessed seal seat (y = 0.34..0.50)
  const deckProfile = [
    [0.61, 0.34],
    [0.655, 0.362],
    [0.682, 0.402],
    [0.665, 0.438],
    [0.602, 0.452],
    [0.598, 0.492],
    [0.578, 0.502],
  ];
  const deckGeo = createLoftedGeometry({
    profile: deckProfile,
    radialFn: (th, r) => chamferedSquareRadius(th, r, 0.15),
    segmentsU: 112,
    closedLoop: true,
    capBottom: true,
    capTop: true,
  });
  disposablesGeo.push(deckGeo);
  plinthGroup.add(registerMesh(new THREE.Mesh(deckGeo, ebonyPlinthMat)));

  // Subtle gold hairline accent hugging the stepped ebony molding
  const plinthGoldGeo = createLoftedGeometry({
    profile: [
      [0.676, 0.398],
      [0.686, 0.405],
      [0.676, 0.412],
    ],
    radialFn: (th, r) => chamferedSquareRadius(th, r, 0.15),
    segmentsU: 96,
    closedLoop: true,
  });
  disposablesGeo.push(plinthGoldGeo);
  plinthGroup.add(registerMesh(new THREE.Mesh(plinthGoldGeo, goldInlayMat), false));

  // 1b. Four Carved Cabriole / Bracket Corner Legs (四足, REAL open air underneath!)
  const legShape = new THREE.Shape();
  legShape.moveTo(-0.08, 0.0);
  legShape.lineTo(0.085, 0.0);
  legShape.bezierCurveTo(0.11, 0.06, 0.075, 0.14, 0.115, 0.24);
  legShape.bezierCurveTo(0.14, 0.30, 0.125, 0.35, 0.095, 0.365);
  legShape.lineTo(-0.115, 0.365);
  legShape.bezierCurveTo(-0.105, 0.24, -0.055, 0.14, -0.085, 0.045);
  legShape.closePath();

  const legGeo = new THREE.ExtrudeGeometry(legShape, {
    depth: 0.145,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 16,
  });
  legGeo.translate(0, 0, -0.0725);
  disposablesGeo.push(legGeo);

  const cornerAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const ang of cornerAngles) {
    const leg = registerMesh(new THREE.Mesh(legGeo, ebonyPlinthMat));
    const rCorner = 0.69;
    leg.position.set(Math.sin(ang) * rCorner, 0.0, Math.cos(ang) * rCorner);
    // Orient outward profile along the diagonal away from center
    leg.rotation.y = ang - Math.PI * 0.5;
    plinthGroup.add(leg);
  }

  // 1c. Four Carved Ming Cloud-Arch Apron Panels (束腰牙板) framing open arches between legs
  const apronShape = new THREE.Shape();
  apronShape.moveTo(-0.46, 0.36);
  apronShape.lineTo(0.46, 0.36);
  apronShape.lineTo(0.46, 0.17);
  // Sweeping Chinese ruyi bracket cutout arch on underside
  apronShape.bezierCurveTo(0.32, 0.19, 0.24, 0.275, 0.11, 0.265);
  apronShape.quadraticCurveTo(0.0, 0.235, -0.11, 0.265);
  apronShape.bezierCurveTo(-0.24, 0.275, -0.32, 0.19, -0.46, 0.17);
  apronShape.closePath();

  const apronGeo = new THREE.ExtrudeGeometry(apronShape, {
    depth: 0.068,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 16,
  });
  apronGeo.translate(0, 0, -0.034);
  disposablesGeo.push(apronGeo);

  const sidePositions = [
    { x: 0, z: 0.565, ry: 0 },
    { x: 0, z: -0.565, ry: Math.PI },
    { x: 0.565, z: 0, ry: Math.PI * 0.5 },
    { x: -0.565, z: 0, ry: -Math.PI * 0.5 },
  ];
  for (const sp of sidePositions) {
    const apron = registerMesh(new THREE.Mesh(apronGeo, ebonyPlinthMat));
    apron.position.set(sp.x, 0, sp.z);
    apron.rotation.y = sp.ry;
    plinthGroup.add(apron);
  }

  // ---------------------------------------------------------------------------
  // 2. Chamfered Tall Square Shoushan Stone Seal Prism (印身, y = 0.49..1.94)
  // ---------------------------------------------------------------------------
  const sealProfile = [
    [0.482, 0.492], // Bottom carved chamfer with cinnabar seal-paste blush
    [0.514, 0.532],
    [0.518, 0.68],
    [0.518, 1.22],
    [0.518, 1.78],
    [0.512, 1.895],
    [0.478, 1.936], // Crisp carved top stone bevel
    [0.455, 1.942],
  ];
  const sealRadialFn = (th, r) => chamferedSquareRadius(th, r, 0.13);

  const bodyMaps = createLacquerBodyMaps(storyIndex, story, maxAnisotropy);
  Object.values(bodyMaps).forEach((t) => t && disposablesTex.push(t));

  const bodyGeo = createLoftedGeometry({
    profile: sealProfile,
    radialFn: sealRadialFn,
    segmentsU: 128,
    closedLoop: true,
    uvMode: 'height',
    capBottom: true,
    capTop: true,
  });
  disposablesGeo.push(bodyGeo);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: bodyMaps.map,
    roughness: 1.0,
    roughnessMap: bodyMaps.roughnessMap,
    metalness: 1.0,
    metalnessMap: bodyMaps.metalnessMap,
    normalMap: bodyMaps.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    envMapIntensity: 0.44,
  });
  disposablesMat.push(bodyMat);

  const bodyMesh = registerMesh(new THREE.Mesh(bodyGeo, bodyMat));
  bodyGroup.add(bodyMesh);

  // Ultra-fine 3D antique-gold hairline inlay bands framing the embroidery panel (y = 0.65 & y = 1.75)
  const makeHairlineBand = (yMid) => {
    const g = createLoftedGeometry({
      profile: [
        [0.519, yMid - 0.008],
        [0.525, yMid],
        [0.519, yMid + 0.008],
      ],
      radialFn: sealRadialFn,
      segmentsU: 112,
      closedLoop: true,
    });
    disposablesGeo.push(g);
    return registerMesh(new THREE.Mesh(g, goldInlayMat), false);
  };
  const collarMesh = makeHairlineBand(1.755);
  const lowerGoldBand = makeHairlineBand(0.655);
  bodyGroup.add(collarMesh, lowerGoldBand);

  // ---------------------------------------------------------------------------
  // 3. Sculpted Pierced Archaic Cloud-Scroll Finial (博古云纹印钮, y = 1.94..2.48)
  // ZERO perfume cap — classic pierced Chinese Bogu/Ruyi cloud-arch stone carving!
  // ---------------------------------------------------------------------------
  const baseCapY = 1.938;
  const capGroup = new THREE.Group();
  capGroup.position.y = baseCapY;
  bodyGroup.add(capGroup);

  // 3a. Carved stepped finial base seat (y = 0..0.068 local)
  const seatGeo = createLoftedGeometry({
    profile: [
      [0.415, 0.0],
      [0.410, 0.036],
      [0.372, 0.062],
      [0.355, 0.068],
    ],
    radialFn: (th, r) => chamferedSquareRadius(th, r, 0.16),
    segmentsU: 96,
    closedLoop: true,
    capBottom: true,
    capTop: true,
  });
  disposablesGeo.push(seatGeo);
  capGroup.add(registerMesh(new THREE.Mesh(seatGeo, stoneFinialMat)));

  // 3b. Pierced Archaic Cloud-Scroll Arch Bridge (穿孔博古云纹钮, y = 0.04..0.54 local -> 2.48 world!)
  const archShape = new THREE.Shape();
  archShape.moveTo(-0.36, 0.04);
  // Left curling archaic cloud shoulder (左回云肩)
  archShape.bezierCurveTo(-0.42, 0.14, -0.39, 0.28, -0.29, 0.35);
  archShape.bezierCurveTo(-0.22, 0.39, -0.18, 0.44, -0.10, 0.49);
  // Central majestic Ruyi crest apex (中正如意顶)
  archShape.bezierCurveTo(-0.04, 0.535, 0.04, 0.535, 0.10, 0.49);
  // Right curling archaic cloud shoulder (右回云肩)
  archShape.bezierCurveTo(0.18, 0.44, 0.22, 0.39, 0.29, 0.35);
  archShape.bezierCurveTo(0.39, 0.28, 0.42, 0.14, 0.36, 0.04);
  archShape.closePath();

  // REAL pierced central opening for the braided silk tassel cord (印绶穿孔)!
  const archHole = new THREE.Path();
  archHole.absellipse(0, 0.215, 0.135, 0.115, 0, Math.PI * 2, true, 0);
  archShape.holes.push(archHole);

  const archGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 0.23,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.024,
    bevelSegments: 4,
    curveSegments: 28,
  });
  archGeo.translate(0, 0, -0.115);
  disposablesGeo.push(archGeo);
  capGroup.add(registerMesh(new THREE.Mesh(archGeo, stoneFinialMat)));

  // 3c. Flanking carved relief C-scroll volutes on front & back shoulders of the finial
  const volutePts = [
    new THREE.Vector3(-0.34, 0.10, 0.138),
    new THREE.Vector3(-0.33, 0.23, 0.148),
    new THREE.Vector3(-0.23, 0.31, 0.145),
    new THREE.Vector3(-0.15, 0.25, 0.142),
  ];
  const { geometry: voluteGeo } = createTaperedCurveTube(volutePts, 0.024, 0.015, 24, 8);
  disposablesGeo.push(voluteGeo);
  for (const sx of [1, -1]) {
    for (const sz of [1, -1]) {
      const vMesh = registerMesh(new THREE.Mesh(voluteGeo, stoneFinialMat), false);
      vMesh.scale.set(sx, 1, sz);
      capGroup.add(vMesh);
    }
  }

  // 3d. Antique-gold inlaid ruyi bead nestled cleanly at the crest of the finial (front & back!)
  const finialBeadGeo = new THREE.SphereGeometry(0.036, 18, 14);
  disposablesGeo.push(finialBeadGeo);
  const beadFront = registerMesh(new THREE.Mesh(finialBeadGeo, goldInlayMat), false);
  beadFront.position.set(0, 0.415, 0.132);
  const beadBack = registerMesh(new THREE.Mesh(finialBeadGeo, goldInlayMat), false);
  beadBack.position.set(0, 0.415, -0.132);
  capGroup.add(beadFront, beadBack);

  // Subtle antique-gold top-crest ridge accent kissing the archaic cloud crown
  const crestPts = [
    new THREE.Vector3(-0.13, 0.485, 0),
    new THREE.Vector3(0, 0.542, 0),
    new THREE.Vector3(0.13, 0.485, 0),
  ];
  const { geometry: crestGeo } = createTaperedCurveTube(crestPts, 0.011, 0.011, 20, 8);
  disposablesGeo.push(crestGeo);
  capGroup.add(registerMesh(new THREE.Mesh(crestGeo, goldInlayMat), false));

  // ---------------------------------------------------------------------------
  // 4. Braided Violet-and-Gold Silk Tassel Cord (印绶流苏) threading RIGHT THROUGH the finial eye!
  // ---------------------------------------------------------------------------
  const tasselGroup = new THREE.Group();
  bodyGroup.add(tasselGroup);

  const tubes = [];
  const beads = [];

  // Primary braided silk cord looping COMPLETELY around the right pillar of the pierced finial eye
  // (zero exposed cord ends from any 360° angle!) & draping smoothly down the front-right corner!
  const cordPtsA = [
    new THREE.Vector3(0.32, 2.06, 0.14), // Wraps cleanly from front-right around right arch pillar
    new THREE.Vector3(0.39, 2.10, 0.0), // Hugs outer right edge of pierced cloud-scroll finial
    new THREE.Vector3(0.24, 2.13, -0.15), // Curves neatly behind right pillar toward the eye
    new THREE.Vector3(0.08, 2.14, -0.12), // Enters back of pierced finial eye
    new THREE.Vector3(0.06, 2.14, 0.02), // Passes right through the open hole!
    new THREE.Vector3(0.22, 2.10, 0.20), // Emerges gracefully forward-right
    new THREE.Vector3(0.47, 1.98, 0.37), // Drapes over top-right carved stone chamfer
    new THREE.Vector3(0.565, 1.84, 0.46), // Falls down alongside the front-right edge
    new THREE.Vector3(0.585, 1.58, 0.465), // Gathers into the antique-gold tassel knot!
  ];
  const { geometry: cordGeoA, curve: cordCurveA } = createTaperedCurveTube(
    cordPtsA,
    0.014,
    0.0135,
    104,
    8
  );
  disposablesGeo.push(cordGeoA);
  const cordMeshA = registerMesh(new THREE.Mesh(cordGeoA, violetTasselMat), false);
  tasselGroup.add(cordMeshA);
  tubes.push({
    mesh: cordMeshA,
    geometry: cordGeoA,
    totalCount: cordGeoA.index ? cordGeoA.index.count : cordGeoA.attributes.position.count,
    curve: cordCurveA,
  });

  // Companion twin antique-gold silk cord intertwined cleanly from the same arch loop down to the knot!
  const cordPtsB = [
    new THREE.Vector3(0.33, 2.08, 0.13),
    new THREE.Vector3(0.38, 2.13, -0.02),
    new THREE.Vector3(0.22, 2.15, -0.14),
    new THREE.Vector3(0.09, 2.13, -0.09),
    new THREE.Vector3(0.09, 2.15, 0.05),
    new THREE.Vector3(0.25, 2.08, 0.22),
    new THREE.Vector3(0.49, 1.95, 0.35),
    new THREE.Vector3(0.58, 1.80, 0.43),
    new THREE.Vector3(0.585, 1.58, 0.465),
  ];
  const { geometry: cordGeoB, curve: cordCurveB } = createTaperedCurveTube(
    cordPtsB,
    0.0095,
    0.0095,
    96,
    7
  );
  disposablesGeo.push(cordGeoB);
  const cordMeshB = registerMesh(new THREE.Mesh(cordGeoB, goldCordMat), false);
  tasselGroup.add(cordMeshB);
  tubes.push({
    mesh: cordMeshB,
    geometry: cordGeoB,
    totalCount: cordGeoB.index ? cordGeoB.index.count : cordGeoB.attributes.position.count,
    curve: cordCurveB,
  });

  // Sculpted antique-gold silk knot & braided violet tassel strands hanging cleanly at (+0.585, 1.58, +0.465)
  const knotCenter = new THREE.Vector3(0.585, 1.565, 0.465);
  const tasselHeadGroup = new THREE.Group();
  tasselHeadGroup.position.copy(knotCenter);
  tasselGroup.add(tasselHeadGroup);

  const knotBeadGeo = new THREE.SphereGeometry(0.036, 16, 12);
  disposablesGeo.push(knotBeadGeo);
  tasselHeadGroup.add(new THREE.Mesh(knotBeadGeo, goldInlayMat));

  const knotCollarGeo = new THREE.CylinderGeometry(0.022, 0.034, 0.052, 16);
  disposablesGeo.push(knotCollarGeo);
  const knotCollar = new THREE.Mesh(knotCollarGeo, goldInlayMat);
  knotCollar.position.y = -0.044;
  tasselHeadGroup.add(knotCollar);

  // Flowing multi-strand violet & gold silk tassel skirt (cascading y = 1.52 down to 0.96!)
  const strandOffsets = [
    [0.0, 0.0, 0.56, violetTasselMat, 0.015],
    [0.024, 0.018, 0.52, violetTasselMat, 0.011],
    [-0.022, 0.020, 0.54, goldCordMat, 0.009],
    [0.020, -0.022, 0.50, violetTasselMat, 0.011],
    [-0.020, -0.018, 0.51, violetTasselMat, 0.011],
    [0.032, -0.004, 0.47, goldCordMat, 0.0085],
    [-0.004, 0.030, 0.49, violetTasselMat, 0.010],
  ];
  for (const [ox, oz, len, sMat, rad] of strandOffsets) {
    const sPts = [
      new THREE.Vector3(ox * 0.45, -0.06, oz * 0.45),
      new THREE.Vector3(ox * 1.15, -0.06 - len * 0.45, oz * 1.15),
      new THREE.Vector3(ox * 1.55 + 0.012, -0.06 - len, oz * 1.45),
    ];
    const { geometry: sGeo } = createTaperedCurveTube(sPts, rad, rad * 0.55, 18, 6);
    disposablesGeo.push(sGeo);
    tasselHeadGroup.add(registerMesh(new THREE.Mesh(sGeo, sMat), false));
  }

  // Sparse delicate moon-pearls accenting the tassel knot & upper stone shoulder
  const addSealPearl = (pos, r, delay) => {
    const pGeo = new THREE.SphereGeometry(r, 14, 12);
    disposablesGeo.push(pGeo);
    const pMesh = registerMesh(new THREE.Mesh(pGeo, pearlMat), false);
    pMesh.position.copy(pos);
    tasselGroup.add(pMesh);
    beads.push({ mesh: pMesh, delay });
  };
  addSealPearl(new THREE.Vector3(0.555, 1.62, 0.49), 0.027, 0.42);
  addSealPearl(new THREE.Vector3(0.615, 1.55, 0.43), 0.024, 0.54);
  addSealPearl(new THREE.Vector3(0.49, 1.94, 0.39), 0.026, 0.36);

  // ---------------------------------------------------------------------------
  // 5. Plush Matte-Black Cross-Stitch Embroidery Cuff wrapping Front & Side Faces of Stone Prism
  // ---------------------------------------------------------------------------
  const sleeveMaps = createEmbroiderySleeveMaps(storyIndex, maxAnisotropy);
  Object.values(sleeveMaps).forEach((t) => t && t.dispose && disposablesTex.push(t));

  const sleeveProfile = [
    [0.518, 0.672],
    [0.518, 1.21],
    [0.518, 1.738],
  ];
  const sleevePhiHalf = 1.66; // Covers front face + both side faces; leaves flat back face 100% open for N°03 / 叁!
  const sleeveGeo = createLoftedGeometry({
    profile: sleeveProfile,
    radialFn: (th, r) => sealRadialFn(th, r) + 0.010,
    segmentsU: 96,
    phiStart: -sleevePhiHalf,
    phiLength: sleevePhiHalf * 2,
    closedLoop: false,
    uvMode: 'arclength',
  });
  disposablesGeo.push(sleeveGeo);

  const revealUniform = { value: 1.0 };
  const sleeveMat = createEmbroideryMaterial(sleeveMaps, revealUniform);
  disposablesMat.push(sleeveMat);

  const embroideryMesh = registerMesh(new THREE.Mesh(sleeveGeo, sleeveMat));
  bodyGroup.add(embroideryMesh);

  // ---------------------------------------------------------------------------
  // 6. Ground Shadow
  // ---------------------------------------------------------------------------
  const shadowBaseX = 0.46;
  const { shadowMesh, shadowGeo, shadowMat } = createGroundShadowMesh(
    shadowTex,
    [2.48, 1.56],
    shadowBaseX
  );
  disposablesGeo.push(shadowGeo);
  disposablesMat.push(shadowMat);
  root.add(shadowMesh);

  // Choreography helpers: cloud-scroll finial & braided silk tassel settle cleanly (0.22..0.56),
  // then violet cross-stitch blooms cell-by-cell & moon pearls pop in (0.45..1.00)!
  const setStageProgress = (secondaryP) => {
    const p = THREE.MathUtils.clamp(secondaryP, 0, 1);
    capGroup.position.y = baseCapY + (1 - p) * 0.62;

    const cordP = THREE.MathUtils.smoothstep(p, 0.25, 0.92);
    for (const item of tubes) {
      const drawCount = Math.floor(item.totalCount * cordP);
      item.geometry.setDrawRange(0, drawCount - (drawCount % 3));
      item.mesh.visible = drawCount >= 3;
    }

    const headP = THREE.MathUtils.smoothstep(p, 0.68, 1.0);
    tasselHeadGroup.scale.setScalar(Math.max(0.001, headP));
    tasselHeadGroup.visible = headP > 0.01;
  };

  const setRevealProgress = (t) => {
    const p = THREE.MathUtils.clamp(t, 0, 1);
    revealUniform.value = p;

    const cuffOpacity = THREE.MathUtils.smoothstep(p, 0.0, 0.24);
    sleeveMat.opacity = cuffOpacity;
    embroideryMesh.visible = cuffOpacity > 0.01;

    for (const b of beads) {
      const bp = THREE.MathUtils.smoothstep(p, b.delay * 0.72, Math.min(1, b.delay * 0.72 + 0.28));
      const s = bp < 1 ? bp * (1 + 0.14 * Math.sin(bp * Math.PI)) : 1;
      b.mesh.scale.setScalar(Math.max(0.001, s));
      b.mesh.visible = bp > 0.01;
    }
  };

  const dispose = () => {
    disposablesGeo.forEach((g) => g.dispose());
    disposablesMat.forEach((m) => m.dispose());
    disposablesTex.forEach((t) => t.dispose());
  };

  return {
    storyIndex,
    root,
    spinGroup,
    bodyGroup,
    capGroup,
    collarMesh,
    embroideryMesh,
    shadowMesh,
    shadowBaseX,
    pickTargets,
    baseCapY,
    usesCustomStage: true,
    setStageProgress,
    setRevealProgress,
    dispose,
  };
}

/**
 * Assemble one of the Three Iconic Treasures of Fuzhou Intangible Heritage (福州非遗三宝雕塑).
 */
export function buildVesselAssembly(storyIndex, story, sharedResources) {
  if (storyIndex === 0) return buildDoubleGourdLacquerVase(story, sharedResources);
  if (storyIndex === 1) return buildOilPaperUmbrella(story, sharedResources);
  return buildShoushanStoneSeal(story, sharedResources);
}
