import * as THREE from 'three';
import {
  createBraidedCordTextures,
  createContactShadowTexture,
  createGoldCollarTextures,
  createLacquerMicroTextures,
  createStudioEnvTexture,
} from './embroideryTextures.js';
import { buildVesselAssembly } from './vesselGeometry.js';

/**
 * V3 VesselStage — Chalky Ultra-Matte PBR Studio & Cinema Choreography for 《闽都三宝 · MINDU & BLOOM》
 * Showcases the Three Iconic Treasures of Fuzhou Intangible Heritage (福州非遗三宝雕塑):
 * - NO. 01 · 脱胎葫芦漆瓶 (Double-Gourd Bodiless Lacquer Vase)
 * - NO. 02 · 半展福州油纸伞 (Half-Open 24-Rib Fuzhou Oil-Paper Umbrella)
 * - NO. 03 · 寿山石博古钮方印 (Carved Shoushan Stone Seal on 4-Footed Ebony Plinth)
 *
 * Preserves 100% API compatibility with src/main.js (`attachTo`, `setMode`, `setActiveStory`,
 * `triggerEntrance`, `setEntranceProgress`, `setDetailSlideProgress`, `setParallax`, `setVesselAngle`,
 * `setActive`, `setReducedMotion`, `hitTest`, `hitTestIndex`, `resize`, `dispose`).
 */

const DEFAULT_REST_ANGLES = [-0.12, 0.02, -0.26];
const DEFAULT_RIM_COLORS = ['#d83a3e', '#8db898', '#8e7ce0'];
const SHELF_RIM_COLOR = new THREE.Color('#ead9c3');

function easeOutQuint(t) {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 5);
}

function easeOutCubic(t) {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

export class VesselStage {
  constructor({
    container,
    stories = [],
    reducedMotion = false,
    screenshotMode = false,
    onSelectVessel = null,
    onHoverVessel = null,
    onRotateVessel = null,
  } = {}) {
    this.container = container || null;
    this.stories = stories;
    this.reducedMotion = !!reducedMotion;
    this.screenshotMode = !!screenshotMode;
    this.onSelectVessel = onSelectVessel;
    this.onHoverVessel = onHoverVessel;
    this.onRotateVessel = onRotateVessel;

    this.mode = 'shelf';
    this.activeStory = 0;
    this.isActive = true;
    this.disposed = false;

    this.parallaxTarget = { x: 0, y: 0 };
    this.parallaxCurrent = { x: 0, y: 0 };

    // Time-driven OR scroll-driven entrance choreography state (f_03_2 -> f_04_0 -> f_05_0)
    this.entranceMode = 'auto'; // 'auto' | 'scrub'
    this.entranceStarted = false;
    this.entranceElapsed = 0;
    this.entranceDone = false;
    this.entranceDuration = 1.85;
    this.entranceProgress = 1.0;

    // Detail mode entry glide (0 = center-left +0.02, 1 = right showcase +0.44, matching 00:06->00:07!)
    this.detailSlideMode = 'auto'; // 'auto' | 'scrub'
    this.detailSlideProgress = 1.0;
    this.detailIntro = 1.0;

    this.vesselStates = [0, 1, 2].map((idx) => ({
      angleY: DEFAULT_REST_ANGLES[idx],
      targetAngleY: null,
      velY: 0,
      tiltX: 0,
      targetTiltX: 0,
      hover: 0,
      scale: 1,
      posX: 0,
      posY: 0,
      posZ: 0,
      bodyOffsetY: 0,
      capOffsetY: 0,
      reveal: 1,
      shadowOpacity: 0.90,
      shadowScale: 1,
      shadowShiftX: 0,
    }));

    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2();
    this.hoveredIndex = -1;
    this._rotateTickAccum = 0;
    this.dragState = {
      active: false,
      pointerId: null,
      vesselIndex: -1,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      totalDist: 0,
      moved: false,
    };

    this.viewportWidth = 1280;
    this.viewportHeight = 720;
    this._detailVisHalfW = 3.2;

    this._initRenderer();
    this._initScene();
    this._initVessels();
    this._bindEvents();

    if (this.container) {
      this.attachTo(this.container);
    }

    this.triggerEntrance({ immediate: true });
    this.entranceStarted = false;

    this._lastTime = performance.now();
    this._rafId = null;
    this._renderOneFrame();
    this._startLoop();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setClearColor(0x000000, 0);

    const dom = this.renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    dom.style.touchAction = 'pan-y';
    dom.style.userSelect = 'none';
    dom.style.webkitUserSelect = 'none';
    dom.setAttribute('aria-label', '3D 福州非遗三宝雕塑展示舞台：脱胎葫芦漆瓶、半展油纸伞与寿山石方印');
  }

  _initScene() {
    this.scene = new THREE.Scene();

    // Telephoto studio lens (30° FOV) keeps all 3 canisters architecturally upright
    this.camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 60);
    this.cameraBasePos = new THREE.Vector3(0, 1.56, 8.8);
    this.cameraLookTarget = new THREE.Vector3(0, 1.18, 0);
    this.camera.position.copy(this.cameraBasePos);
    this.camera.lookAt(this.cameraLookTarget);

    // Soft diffuse studio PMREM environment (warm brushed gold, ZERO plastic glare on matte lacquer)
    this.envRenderTarget = createStudioEnvTexture(this.renderer);
    this.scene.environment = this.envRenderTarget.texture;

    // 1. Soft diffuse hemisphere ambient (sunlit travertine stone bounce + neutral linen sky)
    this.hemiLight = new THREE.HemisphereLight('#f2eee8', '#8a7a66', 0.92);
    this.scene.add(this.hemiLight);

    // 2. Broad soft upper-left directional studio daylight key (matches shadows cast right in f_05_0!)
    this.keyLight = new THREE.DirectionalLight('#fff7eb', 2.05);
    this.keyLight.position.set(-5.4, 6.2, 4.8);
    this.scene.add(this.keyLight);

    // 3. Gentle overhead softbox sculpting lids & shoulders cleanly without glare hotspots
    this.topLight = new THREE.DirectionalLight('#f4f2ee', 0.85);
    this.topLight.position.set(-0.6, 8.0, 2.6);
    this.scene.add(this.topLight);

    // 4. Subtle cool-warm right separation rim (keeps silhouettes sculptural without shiny streaks)
    this.rightRimLight = new THREE.DirectionalLight('#d8dfe8', 0.95);
    this.rightRimLight.position.set(5.8, 3.2, -3.6);
    this.scene.add(this.rightRimLight);

    // 5. Soft warm / story-tinted back-left atmospheric rim
    this.storyRimColorCurrent = SHELF_RIM_COLOR.clone();
    this.storyRimColorTarget = SHELF_RIM_COLOR.clone();
    this.storyRimLight = new THREE.DirectionalLight(this.storyRimColorCurrent, 0.90);
    this.storyRimLight.position.set(-5.0, 2.5, -4.4);
    this.scene.add(this.storyRimLight);

    // 6. Gentle front fill so chunky cross-stitch colors read clearly across the whole curved cuff
    this.fillLight = new THREE.DirectionalLight('#faf4ec', 0.88);
    this.fillLight.position.set(1.6, 1.3, 6.4);
    this.scene.add(this.fillLight);
  }

  _initVessels() {
    const maxAnisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    this.sharedResources = {
      lacquerMicroTex: createLacquerMicroTextures(),
      goldCollarTex: createGoldCollarTextures(),
      braidedCordTex: createBraidedCordTextures(),
      shadowTex: createContactShadowTexture(),
      maxAnisotropy,
    };

    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    this.vessels = [0, 1, 2].map((index) => {
      const story = this.stories[index] || {
        number: String(index + 1).padStart(2, '0'),
        sealCn: ['壹', '贰', '叁'][index],
        theme: { rimLight: DEFAULT_RIM_COLORS[index] },
      };
      const vessel = buildVesselAssembly(index, story, this.sharedResources);
      this.stageGroup.add(vessel.root);
      return vessel;
    });
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    this._onPointerDown = (e) => {
      if (this.disposed || e.button !== 0) return;
      const hitIdx = this.hitTestIndex(e.clientX, e.clientY);
      if (hitIdx === -1) return;

      this.dragState.active = true;
      this.dragState.pointerId = e.pointerId;
      this.dragState.vesselIndex = hitIdx;
      this.dragState.startX = e.clientX;
      this.dragState.startY = e.clientY;
      this.dragState.lastX = e.clientX;
      this.dragState.lastY = e.clientY;
      this.dragState.totalDist = 0;
      this.dragState.moved = false;

      const vs = this.vesselStates[hitIdx];
      vs.targetAngleY = null;
      vs.velY = 0;

      try {
        dom.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic event pointer capture errors
      }
      dom.style.cursor = 'grabbing';
    };

    this._onPointerMove = (e) => {
      if (this.disposed) return;

      if (this.dragState.active && e.pointerId === this.dragState.pointerId) {
        const dx = e.clientX - this.dragState.lastX;
        const dy = e.clientY - this.dragState.lastY;
        this.dragState.lastX = e.clientX;
        this.dragState.lastY = e.clientY;
        this.dragState.totalDist += Math.hypot(dx, dy);
        if (this.dragState.totalDist >= 6) {
          this.dragState.moved = true;
        }

        const idx = this.dragState.vesselIndex;
        const vs = this.vesselStates[idx];
        const sensitivity = this.mode === 'detail' ? 0.0105 : 0.0125;
        const deltaAngle = dx * sensitivity;
        vs.angleY += deltaAngle;
        vs.velY = THREE.MathUtils.lerp(vs.velY, deltaAngle * 55, 0.45);
        vs.targetTiltX = THREE.MathUtils.clamp(vs.targetTiltX + dy * 0.0022, -0.16, 0.16);

        this._rotateTickAccum += Math.abs(deltaAngle);
        if (this._rotateTickAccum >= 0.14) {
          this._rotateTickAccum = 0;
          if (this.onRotateVessel) {
            this.onRotateVessel(idx, vs.angleY, vs.velY);
          }
        }
        if (!this.isActive) this._renderOneFrame();
        return;
      }

      const hitIdx = this.hitTestIndex(e.clientX, e.clientY);
      if (hitIdx !== this.hoveredIndex) {
        this.hoveredIndex = hitIdx;
        if (this.onHoverVessel) {
          this.onHoverVessel(hitIdx === -1 ? null : hitIdx);
        }
      }
      dom.style.cursor = hitIdx !== -1 ? 'grab' : '';
    };

    this._onPointerUp = (e) => {
      if (this.disposed || !this.dragState.active) return;
      if (e.pointerId !== this.dragState.pointerId) return;

      const idx = this.dragState.vesselIndex;
      const wasClick = this.dragState.totalDist < 6;
      const vs = this.vesselStates[idx];
      vs.targetTiltX = 0;

      this.dragState.active = false;
      this.dragState.pointerId = null;
      this.dragState.vesselIndex = -1;

      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      const hitAfter = this.hitTestIndex(e.clientX, e.clientY);
      dom.style.cursor = hitAfter !== -1 ? 'grab' : '';

      if (wasClick && this.mode === 'shelf' && idx >= 0 && this.onSelectVessel) {
        this.onSelectVessel(idx);
      }
    };

    this._onPointerLeave = () => {
      if (this.disposed || this.dragState.active) return;
      if (this.hoveredIndex !== -1) {
        this.hoveredIndex = -1;
        if (this.onHoverVessel) this.onHoverVessel(null);
      }
      dom.style.cursor = '';
    };

    dom.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointercancel', this._onPointerUp);
    dom.addEventListener('pointerleave', this._onPointerLeave);

    this._onWindowResize = () => this.resize();
    window.addEventListener('resize', this._onWindowResize);

    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this.resize());
    }
  }

  /* ==========================================================================
   * PUBLIC API CONTRACT (V1 + V2 Cinema Choreography Methods)
   * ======================================================================== */

  attachTo(element) {
    if (this.disposed || !element) return;
    if (this._resizeObserver && this.container && this.container !== element) {
      this._resizeObserver.unobserve(this.container);
    }
    this.container = element;
    if (this.renderer.domElement.parentElement !== element) {
      element.appendChild(this.renderer.domElement);
    }
    if (this._resizeObserver) {
      this._resizeObserver.observe(element);
    }
    this.resize();
    this._renderOneFrame();
  }

  setMode(mode, storyIndex = this.activeStory, { immediate = false } = {}) {
    if (this.disposed) return;
    const nextMode = mode === 'detail' ? 'detail' : 'shelf';
    const nextIndex = THREE.MathUtils.clamp(storyIndex ?? 0, 0, 2);

    this.mode = nextMode;
    this.activeStory = nextIndex;
    this.hoveredIndex = -1;
    this.dragState.active = false;
    this.renderer.domElement.style.cursor = '';

    if (nextMode === 'detail') {
      const vs = this.vesselStates[nextIndex];
      vs.reveal = 1;
      vs.bodyOffsetY = 0;
      vs.capOffsetY = 0;
      this.vessels[nextIndex].setStageProgress?.(1);
      this.vessels[nextIndex].setRevealProgress(1);

      const storyRim =
        this.stories[nextIndex]?.theme?.rimLight || DEFAULT_RIM_COLORS[nextIndex];
      this.storyRimColorTarget.set(storyRim);
      this.detailSlideMode = 'auto';

      if (immediate || this.reducedMotion || this.screenshotMode) {
        this.detailIntro = 1.0;
        this.detailSlideProgress = 1.0;
        vs.angleY = DEFAULT_REST_ANGLES[nextIndex];
        vs.targetAngleY = null;
        vs.velY = 0;
        this.storyRimColorCurrent.copy(this.storyRimColorTarget);
        this.storyRimLight.color.copy(this.storyRimColorCurrent);
      } else {
        // 00:06->00:07 smooth glide from center-left (+0.02) to right showcase (+0.44) + subtle spin!
        this.detailIntro = 0.0;
        this.detailSlideProgress = 0.0;
        vs.angleY = DEFAULT_REST_ANGLES[nextIndex] - 0.45;
        vs.targetAngleY = DEFAULT_REST_ANGLES[nextIndex];
        vs.velY = 0;
      }
    } else {
      this.storyRimColorTarget.copy(SHELF_RIM_COLOR);
      if (immediate || this.reducedMotion) {
        this.storyRimColorCurrent.copy(SHELF_RIM_COLOR);
        this.storyRimLight.color.copy(SHELF_RIM_COLOR);
      }
    }

    this._applyLayout(true);
    this._renderOneFrame();
  }

  setActiveStory(storyIndex, { immediate = false } = {}) {
    if (this.disposed) return;
    const nextIndex = THREE.MathUtils.clamp(storyIndex ?? 0, 0, 2);
    this.activeStory = nextIndex;

    const storyRim =
      this.stories[nextIndex]?.theme?.rimLight || DEFAULT_RIM_COLORS[nextIndex];
    if (this.mode === 'detail') {
      this.storyRimColorTarget.set(storyRim);
    }

    const vs = this.vesselStates[nextIndex];
    vs.reveal = 1;
    vs.bodyOffsetY = 0;
    vs.capOffsetY = 0;
    this.vessels[nextIndex].setStageProgress?.(1);
    this.vessels[nextIndex].setRevealProgress(1);

    if (immediate || this.reducedMotion || this.screenshotMode) {
      this.detailIntro = 1.0;
      this.detailSlideProgress = 1.0;
      vs.angleY = DEFAULT_REST_ANGLES[nextIndex];
      vs.targetAngleY = null;
      vs.velY = 0;
      if (this.mode === 'detail') {
        this.storyRimColorCurrent.copy(this.storyRimColorTarget);
        this.storyRimLight.color.copy(this.storyRimColorCurrent);
      }
    } else if (this.mode === 'detail') {
      this.detailIntro = 0.0;
      this.detailSlideProgress = 1.0;
      vs.angleY = DEFAULT_REST_ANGLES[nextIndex] - 0.56;
      vs.targetAngleY = DEFAULT_REST_ANGLES[nextIndex];
      vs.velY = 0;
    }

    this._applyLayout(true);
    this._renderOneFrame();
  }

  /**
   * Scroll-driven continuous assembly choreography (`t ∈ [0, 1]`):
   * - `0.00 – 0.45`: Bare matte-black gourd vase, compact folded-tilt umbrella, and ebony plinth + stone seal descend onto stone ledge
   * - `0.18 – 0.65`: Gold waist band seats (NO. 01), umbrella canopy unfurls half-open (NO. 02), cloud-scroll finial & silk tassel settle (NO. 03)
   * - `0.45 – 1.00`: Counted cross-stitch blooms organically cell-by-cell while twigs/rim threads wind & pearls bloom
   */
  setEntranceProgress(t) {
    if (this.disposed) return;
    const clamped = this.reducedMotion ? 1 : THREE.MathUtils.clamp(t, 0, 1);
    this.entranceMode = 'scrub';
    this.entranceStarted = true;
    this.entranceProgress = clamped;
    this.entranceDone = clamped >= 0.999;

    this._applyEntranceAtProgress(clamped);
    this._syncVesselTransforms(0.016);
    this._renderOneFrame();
  }

  /**
   * Continuous glide control for Detail Studio entry (`0 = center-left +0.02`, `1 = right +0.44`).
   */
  setDetailSlideProgress(t) {
    if (this.disposed) return;
    this.detailSlideMode = 'scrub';
    this.detailSlideProgress = this.reducedMotion || this.screenshotMode ? 1 : THREE.MathUtils.clamp(t, 0, 1);
    this.detailIntro = 1.0;
    this._syncVesselTransforms(0.016);
    this._renderOneFrame();
  }

  /**
   * Time-driven `00:03–00:04` Entrance Choreography.
   */
  triggerEntrance({ immediate = false } = {}) {
    if (this.disposed) return;
    this.entranceMode = 'auto';

    if (immediate || this.reducedMotion || this.screenshotMode) {
      this.entranceStarted = true;
      this.entranceDone = true;
      this.entranceElapsed = this.entranceDuration;
      this.entranceProgress = 1.0;
      this._applyEntranceAtProgress(1.0);
      for (let i = 0; i < 3; i++) {
        this.vesselStates[i].angleY = DEFAULT_REST_ANGLES[i];
        this.vesselStates[i].velY = 0;
      }
      this._applyLayout(true);
      this._renderOneFrame();
      return;
    }

    this.entranceStarted = true;
    this.entranceDone = false;
    this.entranceElapsed = 0;
    this.entranceProgress = 0;
    this._applyEntranceAtProgress(0);
    for (let i = 0; i < 3; i++) {
      this.vesselStates[i].angleY = DEFAULT_REST_ANGLES[i] - 0.16;
      this.vesselStates[i].targetAngleY = DEFAULT_REST_ANGLES[i];
      this.vesselStates[i].velY = 0;
    }
    this._applyLayout(true);
    this._renderOneFrame();
  }

  setParallax(nx, ny) {
    this.parallaxTarget.x = THREE.MathUtils.clamp(nx || 0, -1, 1);
    this.parallaxTarget.y = THREE.MathUtils.clamp(ny || 0, -1, 1);
  }

  setVesselAngle(storyIndex, radiansY) {
    const idx = THREE.MathUtils.clamp(storyIndex ?? 0, 0, 2);
    const vs = this.vesselStates[idx];
    vs.angleY = radiansY;
    vs.targetAngleY = null;
    vs.velY = 0;
    this._syncVesselTransforms(0.016);
    this._renderOneFrame();
  }

  setActive(active) {
    const next = !!active;
    if (this.isActive === next) return;
    this.isActive = next;
    if (next && !this.disposed) {
      this._lastTime = performance.now();
      this._startLoop();
    } else if (!next && this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  setReducedMotion(flag) {
    this.reducedMotion = !!flag;
    if (this.reducedMotion) {
      this.triggerEntrance({ immediate: true });
    }
  }

  hitTest(clientX, clientY) {
    return this.hitTestIndex(clientX, clientY) !== -1;
  }

  hitTestIndex(clientX, clientY) {
    if (this.disposed || !this.renderer?.domElement) return -1;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return -1;
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return -1;
    }

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const targets =
      this.mode === 'detail'
        ? this.vessels[this.activeStory].pickTargets
        : this.vessels.flatMap((v) => v.pickTargets);

    const hits = this.raycaster.intersectObjects(targets, false);
    if (!hits.length) return -1;
    const idx = hits[0].object.userData.vesselIndex;
    return typeof idx === 'number' ? idx : -1;
  }

  resize() {
    if (this.disposed || !this.container) return;
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight));

    this.viewportWidth = w;
    this.viewportHeight = h;

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    this._applyLayout(true);
    this._renderOneFrame();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;

    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this._onPointerDown);
    dom.removeEventListener('pointerleave', this._onPointerLeave);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
    window.removeEventListener('resize', this._onWindowResize);

    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }

    this.vessels.forEach((v) => v.dispose());
    this.sharedResources.lacquerMicroTex.normalMap.dispose();
    this.sharedResources.lacquerMicroTex.roughnessMap.dispose();
    this.sharedResources.goldCollarTex.map.dispose();
    this.sharedResources.goldCollarTex.roughnessMap.dispose();
    this.sharedResources.goldCollarTex.normalMap.dispose();
    this.sharedResources.braidedCordTex.normalMap.dispose();
    this.sharedResources.shadowTex.dispose();

    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
      this.envRenderTarget = null;
    }

    this.renderer.dispose();
    if (dom.parentElement) {
      dom.parentElement.removeChild(dom);
    }
  }

  /* ==========================================================================
   * INTERNAL FRAMING, CHOREOGRAPHY & RENDER LOOP
   * ======================================================================== */

  _applyEntranceAtProgress(globalT) {
    // Staggered per-artifact museum choreography:
    // NO. 01: Gourd descends -> gold waist band seats -> crimson hibiscus blooms & banyan twig winds
    // NO. 02: Compact folded umbrella descends -> 24-rib canopy unfurls half-open -> ivory jasmine blooms
    // NO. 03: Ebony plinth + stone seal descend -> cloud-scroll finial & silk tassel settle -> violet spires bloom
    const stageRanges = [
      [0.16, 0.36], // NO. 01 waist band seating (0.16..0.52)
      [0.26, 0.40], // NO. 02 umbrella mechanical opening (0.26..0.66)
      [0.20, 0.36], // NO. 03 cloud-scroll finial & silk tassel settling (0.20..0.56)
    ];

    for (let i = 0; i < 3; i++) {
      const vs = this.vesselStates[i];
      const stagger = i * 0.06;
      const localT = THREE.MathUtils.clamp((globalT - stagger) / (1.0 - 0.12), 0, 1);

      // Phase A (0.00 -> 0.42): bare matte-obsidian sculptures descend onto travertine shelf
      const dropP = easeOutQuint(THREE.MathUtils.clamp(localT / 0.42, 0, 1));
      vs.bodyOffsetY = (1 - dropP) * 3.05;
      vs.shadowOpacity = THREE.MathUtils.lerp(0.24, 0.90, dropP);
      vs.shadowScale = THREE.MathUtils.lerp(1.22, 1.0, dropP);
      vs.shadowShiftX = (1 - dropP) * 0.35;

      // Phase B: artifact-specific craft assembly (waist band / umbrella opening / cloud finial & tassel)
      const [sStart, sDur] = stageRanges[i];
      const stageRaw = THREE.MathUtils.clamp((localT - sStart) / sDur, 0, 1);
      const stageP = i === 1 ? easeOutCubic(stageRaw) : easeOutQuint(stageRaw);
      vs.capOffsetY = (1 - stageP) * 1.15;
      this.vessels[i].setStageProgress?.(stageP);

      // Phase C (0.45 -> 1.00): counted cross-stitch blooms organically cell-by-cell & accents wind!
      const revRaw = THREE.MathUtils.clamp((localT - 0.45) / 0.55, 0, 1);
      const revP = revRaw * revRaw * (3 - 2 * revRaw);
      vs.reveal = revP;
      this.vessels[i].setRevealProgress(revP);
    }
  }

  _applyLayout(snap = false) {
    const w = this.viewportWidth;
    const h = this.viewportHeight;
    const aspect = w / Math.max(1, h);
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const tanHalfFov = Math.tan(fovRad * 0.5);

    if (this.mode === 'shelf') {
      // Harmonious gallery proportions: 3 distinct Fuzhou treasures (~56-58% stage height) with generous breathing space!
      const minSpread = aspect < 1.05 ? 2.15 : 2.68;
      const totalSpanW = minSpread * 2 + 2.45;
      const totalSpanH = 2.54;

      const distH = totalSpanH / (2 * 0.575 * tanHalfFov);
      const distW = totalSpanW / (2 * 0.80 * tanHalfFov * aspect);
      const camZ = Math.max(8.2, distH, distW);

      const visHalfH = camZ * tanHalfFov;
      const visHalfW = visHalfH * aspect;

      // Align cleanly over the 3 caption columns (NDC ±0.58)
      const spread = THREE.MathUtils.clamp(visHalfW * 0.58, minSpread, 3.85);

      // Ground all 3 artifact bases solidly onto sunlit travertine shelf surface (NDC y ≈ -0.68)
      const lookY = visHalfH * 0.68;
      this.cameraBasePos.set(0, lookY + 0.46, camZ);
      this.cameraLookTarget.set(0, lookY, 0);

      // Soft daylight shelf lighting (broad upper-left key + warm stone bounce, ZERO harsh glare!)
      this.hemiLight.intensity = 0.96;
      this.keyLight.intensity = 2.15;
      this.topLight.intensity = 0.85;
      this.rightRimLight.intensity = 0.92;
      this.storyRimLight.intensity = 0.82;
      this.fillLight.intensity = 0.92;

      for (let i = 0; i < 3; i++) {
        const vessel = this.vessels[i];
        const vs = this.vesselStates[i];
        vessel.root.visible = true;
        vessel.shadowMesh.visible = true;

        const targetX = (i - 1) * spread;
        const targetY = 0;
        const targetZ = i === 1 ? 0.05 : 0;
        const targetScale = 1.0;

        if (snap) {
          vs.posX = targetX;
          vs.posY = targetY;
          vs.posZ = targetZ;
          vs.scale = targetScale;
        }
      }
    } else {
      // Detail Studio Mode: Poised ~55% viewport height, gliding from center-left (+0.04) to right (+0.44)!
      const isNarrow = w <= 780;
      const targetHeightFrac = isNarrow ? 0.66 : 0.55;
      const distH = 2.54 / (2 * targetHeightFrac * tanHalfFov);
      const distW = isNarrow ? 2.5 / (2 * 0.74 * tanHalfFov * aspect) : 0;
      const camZ = Math.max(distH, distW, isNarrow ? 7.0 : 8.65);

      const visHalfH = camZ * tanHalfFov;
      const visHalfW = visHalfH * aspect;
      this._detailVisHalfW = visHalfW;

      const slideEase = easeOutCubic(this.detailSlideProgress);
      const heroX = isNarrow
        ? 0
        : THREE.MathUtils.lerp(visHalfW * 0.04, visHalfW * 0.44, slideEase);
      const heroY = 0;
      const heroScale = 1.0;

      const lookY = isNarrow ? 1.24 : 1.26;
      this.cameraBasePos.set(0, lookY + 0.24, camZ);
      this.cameraLookTarget.set(0, lookY, 0);

      // Velvety dark studio lighting (f_08_5): soft upper-left key + subtle story-tinted atmospheric rim
      this.hemiLight.intensity = 0.72;
      this.keyLight.intensity = 1.92;
      this.topLight.intensity = 0.78;
      this.rightRimLight.intensity = 1.12;
      this.storyRimLight.intensity = 1.65;
      this.fillLight.intensity = 0.74;

      for (let i = 0; i < 3; i++) {
        const vessel = this.vessels[i];
        const vs = this.vesselStates[i];
        const isCurrent = i === this.activeStory;
        vessel.root.visible = isCurrent;
        vessel.shadowMesh.visible = false; // Clean floating studio dark linen in Detail Mode (f_08_5!)

        if (isCurrent && snap) {
          vs.posX = heroX;
          vs.posY = heroY;
          vs.posZ = 0;
          vs.scale = heroScale;
        }
      }
    }

    if (snap) {
      this._syncVesselTransforms(0.016);
    }
  }

  _updateEntrance(dt) {
    if (this.entranceMode !== 'auto' || !this.entranceStarted || this.entranceDone) return;

    this.entranceElapsed += dt;
    const t = THREE.MathUtils.clamp(this.entranceElapsed / this.entranceDuration, 0, 1);
    this.entranceProgress = t;
    this._applyEntranceAtProgress(t);

    if (t >= 1) {
      this.entranceDone = true;
    }
  }

  _syncVesselTransforms(dt) {
    const smooth = 1 - Math.exp(-dt * 9.5);
    const nowSec = performance.now() * 0.001;

    this.storyRimColorCurrent.lerp(this.storyRimColorTarget, 1 - Math.exp(-dt * 5.0));
    this.storyRimLight.color.copy(this.storyRimColorCurrent);

    if (this.mode === 'detail') {
      if (this.detailIntro < 1) {
        this.detailIntro = Math.min(1, this.detailIntro + dt * 1.9);
      }
      if (this.detailSlideMode === 'auto' && this.detailSlideProgress < 1) {
        this.detailSlideProgress = Math.min(1, this.detailSlideProgress + dt * 1.35);
      }
      const isNarrow = this.viewportWidth <= 780;
      const slideEase = easeOutCubic(this.detailSlideProgress);
      const targetDetailX = isNarrow
        ? 0
        : THREE.MathUtils.lerp(this._detailVisHalfW * 0.04, this._detailVisHalfW * 0.44, slideEase);
      this.vesselStates[this.activeStory].posX = targetDetailX;
    }
    const detailEase = easeOutCubic(this.detailIntro);

    for (let i = 0; i < 3; i++) {
      const vessel = this.vessels[i];
      const vs = this.vesselStates[i];
      const isDraggingThis = this.dragState.active && this.dragState.vesselIndex === i;

      if (!isDraggingThis) {
        if (vs.targetAngleY !== null) {
          const diff = vs.targetAngleY - vs.angleY;
          if (Math.abs(diff) < 0.002) {
            vs.angleY = vs.targetAngleY;
            vs.targetAngleY = null;
          } else {
            vs.angleY += diff * (1 - Math.exp(-dt * 6.5));
          }
        } else if (Math.abs(vs.velY) > 0.0005) {
          vs.angleY += vs.velY * dt;
          vs.velY *= Math.exp(-dt * 4.2);
        } else {
          vs.velY = 0;
        }
      }

      const isHovered =
        this.mode === 'shelf' &&
        this.hoveredIndex === i &&
        !this.reducedMotion &&
        !this.screenshotMode;
      const hoverTarget = isHovered ? 1 : 0;
      vs.hover += (hoverTarget - vs.hover) * smooth;
      vs.tiltX += (vs.targetTiltX - vs.tiltX) * smooth;

      const breathY =
        this.mode === 'detail' && !this.reducedMotion && !this.screenshotMode
          ? Math.sin(nowSec * 1.1 + i) * 0.018
          : 0;
      const detailRiseY = this.mode === 'detail' ? (1 - detailEase) * -0.16 : 0;
      const hoverLiftY = vs.hover * 0.06;

      vessel.root.position.set(vs.posX, vs.posY, vs.posZ);
      const activeScale = vs.scale * (1 + vs.hover * 0.025);
      vessel.root.scale.setScalar(activeScale);

      vessel.spinGroup.position.y = vs.bodyOffsetY + hoverLiftY + breathY + detailRiseY;
      vessel.spinGroup.rotation.y = vs.angleY;
      vessel.spinGroup.rotation.x = vs.tiltX + vs.hover * 0.02;

      if (!vessel.usesCustomStage) {
        vessel.capGroup.position.y = vessel.baseCapY + vs.capOffsetY;
      }

      // Directional right-cast shadow responds naturally to drop/hover elevation (f_03_2!)
      const totalLift = Math.max(0, vs.bodyOffsetY + hoverLiftY);
      const liftFade = THREE.MathUtils.clamp(1 - totalLift * 0.24, 0.22, 1);
      const liftSpread = 1 + totalLift * 0.12;
      vessel.shadowMesh.material.opacity = vs.shadowOpacity * liftFade;
      vessel.shadowMesh.scale.setScalar(vs.shadowScale * liftSpread);
      vessel.shadowMesh.position.x = vessel.shadowBaseX + vs.shadowShiftX + totalLift * 0.14;
    }

    const parallaxAmt = this.reducedMotion || this.screenshotMode ? 0 : 1;
    this.parallaxCurrent.x +=
      (this.parallaxTarget.x * parallaxAmt - this.parallaxCurrent.x) * smooth;
    this.parallaxCurrent.y +=
      (this.parallaxTarget.y * parallaxAmt - this.parallaxCurrent.y) * smooth;

    const px = this.parallaxCurrent.x * (this.mode === 'detail' ? 0.20 : 0.26);
    const py = this.parallaxCurrent.y * (this.mode === 'detail' ? 0.12 : 0.16);
    this.camera.position.set(
      this.cameraBasePos.x + px,
      this.cameraBasePos.y - py,
      this.cameraBasePos.z
    );
    this.camera.lookAt(this.cameraLookTarget);
  }

  _renderOneFrame() {
    if (this.disposed) return;
    this.renderer.render(this.scene, this.camera);
  }

  _startLoop() {
    if (this._rafId !== null || this.disposed) return;
    const tick = (now) => {
      if (this.disposed || !this.isActive) {
        this._rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - this._lastTime) * 0.001));
      this._lastTime = now;

      this._updateEntrance(dt);
      this._syncVesselTransforms(dt);
      this.renderer.render(this.scene, this.camera);

      this._rafId = requestAnimationFrame(tick);
    };
    this._rafId = requestAnimationFrame(tick);
  }
}
