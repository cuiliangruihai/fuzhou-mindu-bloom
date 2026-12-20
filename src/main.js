import './styles/base.css';
import './styles/sections.css';

import {
  ASSETS,
  TIMELINE,
  STORIES,
  SPECIMENS,
  ATELIER_CONTENT,
  JOURNAL_ESSAYS,
} from './data/fuzhouContent.js';
import { SoundEngine } from './audio/soundEngine.js';
import { ModalSystem } from './app/ModalSystem.js';
import { VesselStage } from './three/VesselStage.js';
import { StoryGardenCanvas } from './canvas/StoryGardenCanvas.js';
import {
  UnravelCurtainTransition,
  TornLinenWipe,
  RedStitchSeamTransition,
} from './canvas/ClothTransitions.js';
import { AtelierCanvas } from './sections/AtelierCanvas.js';
import { BotanicalsGallery } from './sections/BotanicalsGallery.js';
import { FooterStitch } from './sections/FooterStitch.js';

// Resolve linen textures against document.baseURI so dist/assets/*.css never 404s
(() => {
  try {
    const darkUrl = new URL(ASSETS.linenDark, document.baseURI).href;
    const warmUrl = new URL(ASSETS.linenWarm, document.baseURI).href;
    document.documentElement.style.setProperty('--linen-dark-bg', `url("${darkUrl}")`);
    document.documentElement.style.setProperty('--linen-warm-bg', `url("${warmUrl}")`);
  } catch {
    // Graceful solid color fallback
  }
})();

const params = new URLSearchParams(window.location.search);
const SCREENSHOT_MODE = params.get('screenshot') === '1';
const REDUCED_MOTION =
  params.get('reducedMotion') === '1' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const INITIAL_P = params.has('p') ? clamp01(parseFloat(params.get('p'))) : null;
const INITIAL_SECTION = params.get('section');
const INITIAL_STORY_PARAM = params.get('story');
const SHOW_BACK_FACE = params.get('back') === '1';
const INITIAL_ATELIER_STEP = params.has('atelierStep')
  ? Math.max(0, Math.min(2, parseInt(params.get('atelierStep'), 10) || 0))
  : null;

const SECTION_DEFAULT_P = {
  hero: 0.0,
  collection: 0.32,
  atelier: 0.535,
  botanicals: 0.67,
  journal: 1.0,
};

if (SCREENSHOT_MODE) {
  document.documentElement.classList.add('is-screenshot-mode', 'is-screenshot');
}
if (REDUCED_MOTION) document.documentElement.classList.add('is-reduced-motion');

function clamp01(n) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function invLerp(a, b, v) {
  return clamp01((v - a) / Math.max(0.0001, b - a));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function rgbStringToHex(str) {
  if (!str) return '#f2ebe0';
  if (str.startsWith('#')) return str;
  const m = str.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (!m) return '#f2ebe0';
  const toHex = (v) => Math.max(0, Math.min(255, parseInt(v, 10))).toString(16).padStart(2, '0');
  return `#${toHex(m[1])}${toHex(m[2])}${toHex(m[3])}`;
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function parseStoryParam(val) {
  if (val == null || val === '') return null;
  const byId = STORIES.findIndex((s) => s.id === val || s.aliases?.includes(val));
  if (byId >= 0) return byId;
  const num = parseInt(val, 10);
  if (Number.isFinite(num)) {
    if (num >= 1 && num <= STORIES.length) return num - 1;
    if (num === 0) return 0;
  }
  return null;
}

/**
 * Deterministic visible text bounding box extractor for WCAG pixel-contrast QA
 */
function extractQaTextBoxes() {
  const detailOpen = document.getElementById('story-detail-overlay')?.classList.contains('is-open');
  const dialogEl = document.getElementById('editorial-dialog');
  const dialogOpen = Boolean(dialogEl?.open);

  const root = dialogOpen
    ? dialogEl
    : detailOpen
      ? document.getElementById('story-detail-overlay')
      : document.body;

  const candidates = new Set();
  root.querySelectorAll('[data-qa-text]').forEach((el) => candidates.add(el));
  if (!detailOpen && !dialogOpen) {
    document
      .querySelectorAll(
        '#site-header a, #site-header button, #sound-toggle, .bgal-title, .bgal-latin'
      )
      .forEach((el) => candidates.add(el));
  } else if (detailOpen && !dialogOpen) {
    document
      .querySelectorAll('#story-detail-overlay button, #sound-toggle')
      .forEach((el) => candidates.add(el));
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const boxes = [];

  for (const el of candidates) {
    if (!el || !el.isConnected) continue;
    if (el.closest('[aria-hidden="true"]') || el.closest('[inert]')) continue;
    const parentScene = el.closest('.scene');
    if (parentScene && !parentScene.classList.contains('is-visible')) continue;
    if (detailOpen && !el.closest('#story-detail-overlay') && el.id !== 'sound-toggle') continue;

    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.25) {
      continue;
    }

    const text = (el.textContent || '').trim();
    if (!text) continue;

    const rect = el.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) continue;
    if (rect.bottom <= 2 || rect.top >= vh - 2 || rect.right <= 2 || rect.left >= vw - 2) continue;

    const x0 = Math.max(0, Math.round(rect.left));
    const y0 = Math.max(0, Math.round(rect.top));
    const x1 = Math.min(vw, Math.round(rect.right));
    const y1 = Math.min(vh, Math.round(rect.bottom));
    if (x1 - x0 < 4 || y1 - y0 < 4) continue;

    boxes.push({
      label: el.dataset.qaText || el.id || text.slice(0, 28),
      color: rgbStringToHex(style.color),
      fontSize: parseFloat(style.fontSize) || 14,
      fontWeight: parseInt(style.fontWeight, 10) || 400,
      x0,
      y0,
      x1,
      y1,
      allowBusyBg: el.dataset.qaCover === 'true',
    });
  }

  window.__QA_TEXT_BOXES__ = boxes;
  return boxes;
}

class MinduCinemaApp {
  constructor() {
    this.state = {
      targetP: 0,
      currentP: 0,
      activeSection: 'hero',
      detailOpen: false,
      activeStoryIndex: 0,
      activeAtelierStep: INITIAL_ATELIER_STEP ?? 0,
      isTransitioningStory: false,
      pointerTargetX: 0,
      pointerTargetY: 0,
      pointerX: 0,
      pointerY: 0,
      lastVesselDropPlayed: -1,
      lastTransitionSound: null,
      detailSlideAnim: null,
      scrollAnim: null,
    };

    this.finePointer = window.matchMedia('(pointer: fine)').matches;
    this.dom = this._queryDom();

    this.sound = new SoundEngine({
      onStateChange: (on) => this._syncSoundButton(on),
    });

    this.modals = new ModalSystem({
      dialogEl: this.dom.dialog,
      bodyEl: this.dom.dialogBody,
      closeBtn: this.dom.dialogClose,
      soundEngine: this.sound,
      onOpen: () => this._pauseLoops(true),
      onClose: () => this._pauseLoops(false),
      onEnterStory: (storyIdx) => this.openStoryDetail(storyIdx),
    });

    this.modules = {
      vesselStage: null,
      storyGarden: null,
      unravel: null,
      peelWipe: null,
      detailWipe: null,
      redSeam: null,
      atelier: null,
      botanicals: null,
      footerStitch: null,
    };

    this._rafId = null;
    this._populateJournalList();
    this._initModules();
    this._bindEvents();
    this._startBootSequence();

    // Deterministic QA & choreography handle
    window.__MINDU_APP__ = {
      jumpToProgress: (p) => this.jumpToProgress(p),
      jumpToSection: (id) => this.jumpToSection(id),
      scrollToProgress: (p, ms) => this.animateScrollToProgress(p, ms),
      openStory: (idx, opts) => this.openStoryDetail(idx, opts),
      switchStory: (idx) => this.switchStoryDetail(idx),
      closeStory: () => this.closeStoryDetail({ immediate: true }),
      setAtelierStep: (step) => this.setAtelierStep(step, { immediate: true }),
      setVesselAngle: (idx, rad) => this.modules.vesselStage?.setVesselAngle?.(idx, rad),
      extractQaTextBoxes,
      getSpecimens: () => this.modules.botanicals?.getSpecimens?.() || SPECIMENS,
      getState: () => ({ ...this.state }),
    };
  }

  _queryDom() {
    return {
      loader: document.getElementById('stage-loader'),
      spacer: document.getElementById('cinema-spacer'),
      header: document.getElementById('site-header'),
      headerBrand: document.querySelector('.site-header__brand'),
      navLinks: Array.from(document.querySelectorAll('.site-header__link')),
      headerDiscoverBtn: document.getElementById('header-discover-btn'),
      soundToggle: document.getElementById('sound-toggle'),
      soundLabel: document.querySelector('.sound-toggle__label'),
      progressBar: document.getElementById('cinema-progress-bar'),

      // Scenes
      heroScene: document.getElementById('hero'),
      collectionScene: document.getElementById('collection'),
      atelierScene: document.getElementById('atelier'),
      botanicalsScene: document.getElementById('botanicals'),
      journalScene: document.getElementById('journal'),

      // Hero
      heroStage: document.getElementById('hero-stage'),
      heroSceneImg: document.getElementById('hero-scene-img'),
      heroNearImg: document.getElementById('hero-near-img'),
      heroExploreBtn: document.getElementById('hero-explore-btn'),
      heroCraftBtn: document.getElementById('hero-craft-btn'),

      // Collection
      shelfVesselHost: document.getElementById('shelf-vessel-host'),
      vesselCaptions: Array.from(document.querySelectorAll('.vessel-caption')),
      openStoryBtns: Array.from(document.querySelectorAll('[data-open-story]')),

      // Detail Studio (2B)
      detailOverlay: document.getElementById('story-detail-overlay'),
      storyGardenCanvas: document.getElementById('story-garden-canvas'),
      detailWipeCanvas: document.getElementById('detail-wipe-canvas'),
      detailVesselHost: document.getElementById('detail-vessel-host'),
      detailCloseBtn: document.getElementById('detail-close-btn'),
      detailCategory: document.getElementById('detail-category'),
      detailTitleEn: document.getElementById('detail-title-en'),
      detailDesc: document.getElementById('detail-desc'),
      detailNotes: document.getElementById('detail-notes'),
      detailKeepBtn: document.getElementById('detail-keep-btn'),
      detailNextBtn: document.getElementById('detail-next-btn'),

      // Atelier
      atelierCanvas: document.getElementById('atelier-canvas'),
      atelierNearPlane: document.getElementById('atelier-near-plane'),
      atelierStepBtns: Array.from(document.querySelectorAll('[data-atelier-step]')),
      atelierDesc: document.getElementById('atelier-step-desc'),
      atelierDossierBtn: document.getElementById('atelier-dossier-btn'),

      // Botanicals
      botanicalsMount: document.getElementById('botanicals-gallery-mount'),

      // Journal & Footer
      journalList: document.getElementById('journal-list'),
      footerStitchCanvas: document.getElementById('footer-stitch-canvas'),
      footerActionBtns: Array.from(document.querySelectorAll('[data-modal-action]')),

      // Transition Canvases
      unravelCanvas: document.getElementById('unravel-canvas'),
      peelCanvas: document.getElementById('peel-canvas'),
      redSeamCanvas: document.getElementById('red-seam-canvas'),

      // Dialog
      dialog: document.getElementById('editorial-dialog'),
      dialogBody: document.getElementById('dialog-body'),
      dialogClose: document.getElementById('dialog-close-btn'),
    };
  }

  _populateJournalList() {
    if (!this.dom.journalList) return;
    this.dom.journalList.innerHTML = JOURNAL_ESSAYS.map(
      (essay, idx) => `
      <button type="button" class="journal-row" data-essay-id="${essay.id}" data-qa-text="journal-row-${idx}">
        <span class="journal-row__issue">${essay.issue}</span>
        <span class="journal-row__title">${essay.titleCn}</span>
        <span class="journal-row__date">${essay.dateEn}</span>
      </button>`
    ).join('');

    this.dom.journalList.querySelectorAll('.journal-row').forEach((btn) => {
      btn.addEventListener('click', () => this.modals.openJournalEssay(btn.dataset.essayId));
      btn.addEventListener('mouseenter', () => this.sound.playHoverTick());
    });
  }

  _initModules() {
    // 1. Single shared Three.js PBR VesselStage (ultra-matte Fuzhou lacquerware)
    if (this.dom.shelfVesselHost) {
      this.modules.vesselStage = new VesselStage({
        container: this.dom.shelfVesselHost,
        stories: STORIES,
        reducedMotion: REDUCED_MOTION,
        // Allow explicit ?p=<0..1>&screenshot=1 to render live mid-assembly 3D frames!
        screenshotMode: SCREENSHOT_MODE && INITIAL_P === null,
        onSelectVessel: (index) => {
          if (!this.state.detailOpen) this.openStoryDetail(index);
        },
        onHoverVessel: (index) => {
          this.dom.vesselCaptions.forEach((cap, idx) => cap.classList.toggle('is-hovered', idx === index));
          if (index !== null) this.sound.playHoverTick();
        },
        onRotateVessel: () => this.sound.playStitchTick(),
      });
    }

    // 2. Full-screen Section 2B melodic interactive cross-stitch garden
    if (this.dom.storyGardenCanvas) {
      this.modules.storyGarden = new StoryGardenCanvas({
        canvas: this.dom.storyGardenCanvas,
        stories: STORIES,
        reducedMotion: REDUCED_MOTION,
        onPlant: (storyIdx, x, y, sizeTier) => {
          this.sound.playPlant(storyIdx, x, y, sizeTier);
        },
      });
      this.modules.storyGarden.setScreenshotMode?.(SCREENSHOT_MODE);
      this.modules.storyGarden.setActive(false);
    }

    // 3. Signature Physical Cloth Transitions
    if (this.dom.unravelCanvas) {
      this.modules.unravel = new UnravelCurtainTransition({
        canvas: this.dom.unravelCanvas,
        reducedMotion: REDUCED_MOTION,
      });
      this.modules.unravel.setProgress(1);
    }

    if (this.dom.peelCanvas) {
      this.modules.peelWipe = new TornLinenWipe({
        canvas: this.dom.peelCanvas,
        reducedMotion: REDUCED_MOTION,
      });
      this.modules.peelWipe.setProgress(0);
    }

    if (this.dom.detailWipeCanvas) {
      this.modules.detailWipe = new TornLinenWipe({
        canvas: this.dom.detailWipeCanvas,
        reducedMotion: REDUCED_MOTION,
      });
      this.modules.detailWipe.setProgress(0);
    }

    if (this.dom.redSeamCanvas) {
      this.modules.redSeam = new RedStitchSeamTransition({
        canvas: this.dom.redSeamCanvas,
        reducedMotion: REDUCED_MOTION,
      });
      this.modules.redSeam.setProgress(0);
    }

    // 4. Section 3 Atelier live needle-stitch craft animation
    if (this.dom.atelierCanvas) {
      this.modules.atelier = new AtelierCanvas({
        canvas: this.dom.atelierCanvas,
        reducedMotion: REDUCED_MOTION,
        onDrop: () => this.sound.playDrop(),
        onStitch: () => this.sound.playStitchTick(),
        onStepChange: (stepIdx) => this._syncAtelierStepUi(stepIdx),
      });
    }

    // 5. Section 4 Botanicals 9 real-Fuzhou-artifact horizontal cross-stitch gallery
    if (this.dom.botanicalsMount) {
      this.modules.botanicals = new BotanicalsGallery({
        container: this.dom.botanicalsMount,
        specimens: SPECIMENS,
        reducedMotion: REDUCED_MOTION,
        onSelectSpecimen: (storyIndex, specimenId, specimenObj) => {
          const spec =
            specimenObj ||
            SPECIMENS.find((s) => s.id === specimenId) ||
            SPECIMENS.find((s) => s.storyIndex === storyIndex) ||
            SPECIMENS[0];
          this.modals.openArtifactDossier(spec);
        },
        onHoverTick: () => this.sound.playHoverTick(),
      });
    }

    // 6. Section 5 Giant crimson stitched footer wordmark
    if (this.dom.footerStitchCanvas) {
      this.modules.footerStitch = new FooterStitch({
        canvas: this.dom.footerStitchCanvas,
        text: 'MINDU & BLOOM',
        reducedMotion: REDUCED_MOTION,
        onStitchTick: () => {
          if (this.state.currentP >= TIMELINE.zipStart) {
            this.sound.playStitchTick();
          }
        },
      });
      // Prime hasAnimated=true while remaining blank (0.0005 <= 0.001) so internal IO never hijacks scroll-driven progress!
      if (!REDUCED_MOTION) {
        this.modules.footerStitch.setProgress(0.0005);
      }
    }
  }

  _bindEvents() {
    // Seamless first-gesture audio unlock (retries cleanly if wheel is blocked by autoplay policy)
    if (!SCREENSHOT_MODE) {
      const tryUnlock = (e) => {
        if (e.target?.closest?.('#sound-toggle')) return;
        if (this.sound.userMuted || this.sound.enabled) {
          cleanupUnlock();
          return;
        }
        this.sound.unlockOnGesture().then((ok) => {
          if (ok || this.sound.userMuted) cleanupUnlock();
        });
      };
      const cleanupUnlock = () => {
        window.removeEventListener('pointerdown', tryUnlock);
        window.removeEventListener('keydown', tryUnlock);
        window.removeEventListener('touchstart', tryUnlock);
        window.removeEventListener('wheel', tryUnlock);
      };
      window.addEventListener('pointerdown', tryUnlock, { passive: true });
      window.addEventListener('keydown', tryUnlock, { passive: true });
      window.addEventListener('touchstart', tryUnlock, { passive: true });
      window.addEventListener('wheel', tryUnlock, { passive: true });
    }

    this.dom.soundToggle?.addEventListener('click', () => this.sound.toggle());
    this.dom.headerDiscoverBtn?.addEventListener('click', () => this.modals.openDiscover());

    // Header navigation smoothly travels through physical cloth transitions!
    document.querySelectorAll('[data-nav-p]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetP = clamp01(parseFloat(link.dataset.navP));
        this.sound.playHoverTick();
        this.animateScrollToProgress(targetP, 1250);
      });
    });

    // Hero buttons travel smoothly through the Portrait Unravel Curtain!
    this.dom.heroExploreBtn?.addEventListener('click', () => {
      this.sound.playThreadPull(0.75);
      this.animateScrollToProgress(0.32, 1500);
    });

    this.dom.heroCraftBtn?.addEventListener('click', () => {
      this.sound.playClothRustle(0.68);
      this.animateScrollToProgress(0.535, 1650);
    });

    // Collection DISCOVER buttons
    this.dom.openStoryBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.openStoryDetail(parseInt(btn.dataset.openStory, 10) || 0);
      });
      btn.addEventListener('mouseenter', () => this.sound.playHoverTick());
    });

    // Detail Studio controls
    this.dom.detailCloseBtn?.addEventListener('click', () => this.closeStoryDetail());
    this.dom.detailKeepBtn?.addEventListener('click', () => {
      const story = STORIES[this.state.activeStoryIndex];
      if (story) this.modals.openMemoryCard(story);
    });
    this.dom.detailNextBtn?.addEventListener('click', () => {
      this.switchStoryDetail((this.state.activeStoryIndex + 1) % STORIES.length);
    });

    // Detail Studio pointer glide (delegated to StoryGardenCanvas.setPointer) + click planting + 3D drag coexistence
    let detailDownX = 0;
    let detailDownY = 0;
    let detailDownOnVessel = false;

    this.dom.detailOverlay?.addEventListener('pointermove', (e) => {
      if (!this.state.detailOpen) return;
      const overUi = Boolean(
        e.target.closest('.story-detail__content, .story-detail__topbar, .sound-toggle, button')
      );
      const overVessel = Boolean(this.modules.vesselStage?.hitTest?.(e.clientX, e.clientY));
      this.modules.storyGarden?.setPointer(e.clientX, e.clientY, !overUi && !overVessel);
      if (this.dom.detailVesselHost) {
        this.dom.detailVesselHost.style.cursor = overVessel ? 'grab' : overUi ? 'auto' : 'none';
      }
    });

    this.dom.detailOverlay?.addEventListener('pointerleave', () => {
      this.modules.storyGarden?.setPointer(-100, -100, false);
    });

    this.dom.detailOverlay?.addEventListener('pointerdown', (e) => {
      if (!this.state.detailOpen) return;
      detailDownX = e.clientX;
      detailDownY = e.clientY;
      detailDownOnVessel = Boolean(this.modules.vesselStage?.hitTest?.(e.clientX, e.clientY));
    });

    this.dom.detailOverlay?.addEventListener('pointerup', (e) => {
      if (!this.state.detailOpen) return;
      const dist = Math.hypot(e.clientX - detailDownX, e.clientY - detailDownY);
      if (dist > 8 || detailDownOnVessel) return;
      const overUi = Boolean(
        e.target.closest('.story-detail__content, .story-detail__topbar, .sound-toggle, button')
      );
      if (overUi) return;
      this.modules.storyGarden?.plantAt(e.clientX, e.clientY);
    });

    // Atelier 01/02/03 tabs smoothly scroll to exact craft beat!
    this.dom.atelierStepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = parseInt(btn.dataset.atelierStep, 10) || 0;
        const stepData = ATELIER_CONTENT.steps[step];
        this.sound.playHoverTick();
        if (stepData) {
          this.animateScrollToProgress(stepData.targetP, 700);
        }
      });
    });

    this.dom.atelierDossierBtn?.addEventListener('click', () => this.modals.openAtelierDossier());

    // Footer links
    this.dom.footerActionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.modalAction === 'atelier') this.modals.openAtelierDossier();
        else this.modals.openDiscover();
      });
    });

    // Escape closes Detail Studio
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.state.detailOpen && !this.dom.dialog?.open) {
        this.closeStoryDetail();
      }
    });

    // Fine pointer 2.5D parallax
    if (this.finePointer && !REDUCED_MOTION && !SCREENSHOT_MODE) {
      window.addEventListener(
        'pointermove',
        (e) => {
          this.state.pointerTargetX = (e.clientX / window.innerWidth) * 2 - 1;
          this.state.pointerTargetY = (e.clientY / window.innerHeight) * 2 - 1;
        },
        { passive: true }
      );
    }

    // Native scroll feeds targetP; damped loop drives cinema stage
    window.addEventListener(
      'scroll',
      () => {
        if (this.state.scrollAnim) return;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        this.state.targetP = clamp01(window.scrollY / maxScroll);
        if (REDUCED_MOTION || SCREENSHOT_MODE) {
          this.state.currentP = this.state.targetP;
          this.applyCinemaProgress(this.state.currentP, true);
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', () => this._onResize());
  }

  _syncSoundButton(isOn) {
    if (!this.dom.soundToggle || !this.dom.soundLabel) return;
    this.dom.soundToggle.classList.toggle('is-on', isOn);
    this.dom.soundToggle.setAttribute('aria-pressed', String(isOn));
    this.dom.soundLabel.textContent = isOn ? 'SOUND ON' : 'SOUND OFF';
  }

  _setActiveSection(
    sectionId,
    headerTheme,
    soundTheme = headerTheme,
    soundAboveFooter = false,
    brandTheme = headerTheme
  ) {
    this.state.activeSection = sectionId;
    document.body.dataset.theme = headerTheme;
    if (this.dom.header) this.dom.header.dataset.theme = headerTheme;
    if (this.dom.headerBrand) this.dom.headerBrand.dataset.theme = brandTheme;
    if (this.dom.soundToggle && !this.state.detailOpen) {
      this.dom.soundToggle.dataset.theme = soundTheme;
      this.dom.soundToggle.classList.toggle('is-above-footer', soundAboveFooter);
    }
    this.dom.navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.navId === sectionId);
    });
  }

  /** Smoothly animate scroll & cinema stage through all intermediate cloth transitions */
  animateScrollToProgress(targetP, duration = 1200) {
    const clamped = clamp01(targetP);
    if (this.state.detailOpen) this.closeStoryDetail({ immediate: true });

    if (REDUCED_MOTION || SCREENSHOT_MODE || duration <= 0) {
      this.jumpToProgress(clamped);
      return;
    }

    const startP = this.state.currentP;
    const startTime = performance.now();
    this.state.scrollAnim = { startP, targetP: clamped, startTime, duration };
  }

  /** Instant deterministic jump for ?p= / QA / reducedMotion */
  jumpToProgress(p) {
    const clamped = clamp01(p);
    this.state.scrollAnim = null;
    this.state.targetP = clamped;
    this.state.currentP = clamped;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo(0, Math.round(clamped * maxScroll));
    this.applyCinemaProgress(clamped, true);
  }

  jumpToSection(sectionId) {
    const p = SECTION_DEFAULT_P[sectionId] ?? 0;
    this.jumpToProgress(p);
  }

  setAtelierStep(stepIndex, { immediate = false } = {}) {
    const idx = Math.max(0, Math.min(ATELIER_CONTENT.steps.length - 1, stepIndex));
    this._syncAtelierStepUi(idx);
    this.modules.atelier?.setStep(idx, { immediate });
  }

  _syncAtelierStepUi(stepIndex) {
    this.state.activeAtelierStep = stepIndex;
    const step = ATELIER_CONTENT.steps[stepIndex] || ATELIER_CONTENT.steps[0];
    this.dom.atelierStepBtns.forEach((btn, i) => {
      const active = i === stepIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (this.dom.atelierDesc) this.dom.atelierDesc.textContent = step.descCn || step.descEn || '';
  }

  /**
   * Build exact ragged CSS polygon clip-path synced 1:1 to TornLinenWipe.tearProfile
   * so the live dark Atelier screen physically tears leftward along the exact deckle contour!
   */
  _buildRaggedPeelClipPath(peelP) {
    const wipe = this.modules.peelWipe;
    const w = Math.max(1, wipe?.width || window.innerWidth);
    const h = Math.max(1, wipe?.height || window.innerHeight);
    const pad = 78;
    const edgeX = w + pad - peelP * (w + pad * 2);
    const profile = wipe?.tearProfile;

    if (!profile || profile.length < 4) {
      const rightPct = clamp01(1 - edgeX / w) * 100;
      return `inset(0 ${rightPct.toFixed(2)}% 0 0)`;
    }

    const pts = ['0px 0px'];
    const sampleCount = 42;
    for (let s = 0; s <= sampleCount; s++) {
      const idx = Math.min(profile.length - 1, Math.round((s / sampleCount) * (profile.length - 1)));
      const pt = profile[idx];
      // Recess 1.5px inside TornLinenWipe's tear contour so the deckle rim, shadow & frayed fibers shine cleanly!
      const x = Math.max(0, Math.min(w, edgeX + pt.offset - 1.5));
      pts.push(`${x.toFixed(1)}px ${pt.y.toFixed(1)}px`);
    }
    pts.push(`0px ${h}px`);
    return `polygon(${pts.join(',')})`;
  }

  /**
   * CORE V2 CINEMA CHOREOGRAPHY: Pure reversible function of scroll progress p ∈ [0, 1]
   * Maps EVERY transition & element beat directly to the reference video!
   */
  applyCinemaProgress(p, immediate = false) {
    const T = TIMELINE;
    if (this.dom.progressBar) {
      this.dom.progressBar.style.transform = `scaleY(${p.toFixed(4)})`;
    }

    const setSceneState = (el, visible, interactive, clipPath = 'none') => {
      if (!el) return;
      el.classList.toggle('is-visible', visible);
      el.classList.toggle('is-interactive', visible && interactive && !this.state.detailOpen);
      el.style.clipPath = clipPath;
    };

    // ------------------------------------------------------------------
    // 1. HERO (0.00 -> 0.08) + LIVE PORTRAIT UNRAVELING CURTAIN (0.08 -> 0.18)
    // ------------------------------------------------------------------
    const heroVisible = p <= T.unravelStart + 0.0005;
    const heroCopyFade = 1 - invLerp(0.038, 0.078, p);
    const heroDamp = 1 - invLerp(0.04, T.unravelStart, p);
    if (this.dom.heroStage) {
      this.dom.heroStage.style.setProperty('--hero-copy-opacity', heroCopyFade.toFixed(3));
      this.dom.heroStage.style.setProperty('--hero-scene-scale', (1 + 0.015 * heroDamp).toFixed(4));
      this.dom.heroStage.style.setProperty('--hero-near-scale', (1 + 0.018 * heroDamp).toFixed(4));
      if (heroDamp <= 0.001) {
        this.dom.heroStage.style.setProperty('--hero-scene-x', '0px');
        this.dom.heroStage.style.setProperty('--hero-scene-y', '0px');
        this.dom.heroStage.style.setProperty('--hero-near-x', '0px');
        this.dom.heroStage.style.setProperty('--hero-near-y', '0px');
      }
    }
    setSceneState(this.dom.heroScene, heroVisible, p < T.unravelStart);

    if (this.modules.unravel) {
      if (p > T.unravelStart + 0.0005 && p < T.unravelEnd) {
        const unravelP = Math.max(0.005, invLerp(T.unravelStart, T.unravelEnd, p));
        this.modules.unravel.setProgress(unravelP);
        if (!immediate && this.state.lastTransitionSound !== 'unravel') {
          this.state.lastTransitionSound = 'unravel';
          this.sound.playThreadPull(0.8);
        }
      } else {
        this.modules.unravel.setProgress(1);
      }
    }

    // ------------------------------------------------------------------
    // 2. COLLECTION STONE SHELF (0.08 -> 0.382) + LIVE 3D VESSEL ASSEMBLY
    // ------------------------------------------------------------------
    const colVisible = p >= T.unravelStart && p <= T.atelierRevealEnd + 0.005;
    let colClip = 'none';
    if (p > T.atelierRevealStart && p < T.atelierRevealEnd) {
      // Smooth upward reveal of dark Atelier pulling up from bottom
      const revT = easeInOutCubic(invLerp(T.atelierRevealStart, T.atelierRevealEnd, p));
      colClip = `inset(0 0 ${(revT * 100).toFixed(2)}% 0)`;
    }
    setSceneState(this.dom.collectionScene, colVisible, p >= T.unravelEnd && p <= T.atelierRevealStart, colClip);

    if (colVisible && !this.state.detailOpen) {
      const assembleT = invLerp(T.collectionStart, T.collectionAssembleEnd, p);
      // Keep warm stone shelf pristine during Portrait Unravel (f_02_3.jpg), then drop bare vessels in!
      const vesselsOpacity = invLerp(0.165, 0.19, p);
      this.dom.collectionScene?.style.setProperty('--collection-vessels-opacity', vesselsOpacity.toFixed(3));

      // Drive continuous bare-body drop -> cap seating -> cross-stitch cuff & twig growth!
      if (this.modules.vesselStage?.setEntranceProgress) {
        this.modules.vesselStage.setEntranceProgress(assembleT);
      } else if (assembleT > 0.05) {
        this.modules.vesselStage?.triggerEntrance({ immediate: true });
      }
      this.modules.vesselStage?.setActive(true);

      // Synchronized chrome reveal (top crimson thread, corner sprig, headline, captions)
      const chromeRev = easeOutCubic(invLerp(0.18, 0.25, p));
      const captionsRev = easeOutCubic(invLerp(0.255, 0.315, p));
      this.dom.collectionScene?.style.setProperty('--collection-reveal', chromeRev.toFixed(3));
      this.dom.collectionScene?.style.setProperty('--collection-captions-opacity', captionsRev.toFixed(3));

      // Trigger warm felt-piano chords as the 3 Fuzhou heritage treasures settle onto the stone ledge
      if (!immediate) {
        const dropIndex = assembleT >= 0.34 ? 2 : assembleT >= 0.23 ? 1 : assembleT >= 0.12 ? 0 : -1;
        if (dropIndex > this.state.lastVesselDropPlayed) {
          this.state.lastVesselDropPlayed = dropIndex;
          this.sound.playVesselDrop(dropIndex);
        } else if (assembleT < 0.05) {
          this.state.lastVesselDropPlayed = -1;
        }
      }
    } else if (!this.state.detailOpen) {
      this.modules.vesselStage?.setActive(false);
    }

    // ------------------------------------------------------------------
    // 3. THE ATELIER (0.355 -> 0.65) + EXACT POLYGON TORN-FABRIC PEEL (0.56 -> 0.65)
    // ------------------------------------------------------------------
    const atelierVisible = p >= T.atelierRevealStart && p <= T.peelEnd;
    let atelierClip = 'none';
    if (p > T.peelStart && p < T.peelEnd) {
      const peelP = easeInOutCubic(invLerp(T.peelStart, T.peelEnd, p));
      atelierClip = this._buildRaggedPeelClipPath(peelP);
      this.modules.peelWipe?.setProgress(peelP, {
        mode: 'peel',
        fillColor: '#0e0e10',
      });
      if (!immediate && this.state.lastTransitionSound !== 'peel') {
        this.state.lastTransitionSound = 'peel';
        this.sound.playClothRustle(0.75);
      }
    } else {
      this.modules.peelWipe?.setProgress(0);
    }
    setSceneState(this.dom.atelierScene, atelierVisible, p >= T.atelierRevealEnd && p <= T.peelStart, atelierClip);

    if (atelierVisible) {
      const atelierP =
        INITIAL_ATELIER_STEP !== null && immediate
          ? INITIAL_ATELIER_STEP === 0
            ? 0.24
            : INITIAL_ATELIER_STEP === 1
              ? 0.56
              : 0.90
          : invLerp(T.atelierStart, T.atelierProgressEnd, p);
      this.modules.atelier?.setActive(true);
      this.modules.atelier?.setProgress(atelierP);
      const activeStep = atelierP < 0.34 ? 0 : atelierP < 0.66 ? 1 : 2;
      if (activeStep !== this.state.activeAtelierStep) {
        this._syncAtelierStepUi(activeStep);
      }
    } else {
      this.modules.atelier?.setActive(false);
    }

    // ------------------------------------------------------------------
    // 4. BOTANICALS PINNED HORIZONTAL 9-SPECIMEN SCROLL (0.56 -> 0.91)
    // ------------------------------------------------------------------
    const botVisible = p >= T.peelStart && p <= T.zipEnd;
    let botClip = 'none';
    if (p > T.zipStart && p < T.zipEnd) {
      const zipP = invLerp(T.zipStart, T.zipEnd, p);
      // Sync 1:1 with RedStitchSeamTransition directLift (`seamBottomY = H * (1 - zipP)`)!
      botClip = `inset(0 0 ${(zipP * 100).toFixed(2)}% 0)`;
      this.modules.redSeam?.setProgress(zipP);
      if (!immediate && this.state.lastTransitionSound !== 'zip') {
        this.state.lastTransitionSound = 'zip';
        this.sound.playThreadPull(0.62);
      }
    } else {
      this.modules.redSeam?.setProgress(0);
    }
    setSceneState(this.dom.botanicalsScene, botVisible, p >= T.peelEnd && p <= T.zipStart, botClip);

    if (botVisible) {
      const botP = invLerp(T.botanicalsStart, T.botanicalsEnd, p);
      this.modules.botanicals?.setScrollProgress(botP, { immediate });
    }

    // ------------------------------------------------------------------
    // 5. JOURNAL & GIANT STITCHED FOOTER WORDMARK (0.85 -> 1.00)
    // ------------------------------------------------------------------
    const journalVisible = p >= T.zipStart;
    setSceneState(this.dom.journalScene, journalVisible, p >= T.zipEnd - 0.01);

    if (journalVisible) {
      // Staggered editorial essay rows entrance (already alive as red stitch zipper pulls upward!)
      const rows = this.dom.journalList?.querySelectorAll('.journal-row') || [];
      rows.forEach((row, idx) => {
        const rowT = easeOutCubic(invLerp(0.86 + idx * 0.014, 0.91 + idx * 0.014, p));
        row.style.opacity = rowT.toFixed(3);
        row.style.transform = `translate3d(0, ${((1 - rowT) * 14).toFixed(1)}px, 0)`;
      });

      // Scroll-driven column-by-column crimson cross-stitch reveal of MINDU & BLOOM!
      // At p = 0.94 -> ~48% mid-stitch; at p = 0.99..1.00 -> 100% finished with needle & red loop!
      const stitchP = REDUCED_MOTION ? 1 : invLerp(0.895, 0.988, p);
      if (this.modules.footerStitch?.setProgress) {
        this.modules.footerStitch.setProgress(Math.max(0.0005, stitchP));
      } else if (stitchP > 0.5) {
        this.modules.footerStitch?.completeImmediately();
      }
    } else if (!REDUCED_MOTION && this.modules.footerStitch?.progress > 0.001) {
      this.modules.footerStitch.setProgress(0.0005);
    }

    // ------------------------------------------------------------------
    // 6. Physically-Truthful Adaptive Header & Bottom-Right Sound Theme
    //    Tracks top-edge & bottom-edge surface brightness independently across cloth transitions!
    // ------------------------------------------------------------------
    const headerTheme =
      p < 0.162 ? 'dark' : p < 0.375 ? 'light' : p < 0.592 ? 'dark' : p < 0.904 ? 'light' : 'dark';
    const brandTheme =
      p < 0.162 ? 'dark' : p < 0.375 ? 'light' : p < 0.632 ? 'dark' : p < 0.904 ? 'light' : 'dark';
    const soundTheme =
      p < 0.095 ? 'dark' : p < 0.36 ? 'light' : p < 0.575 ? 'dark' : p < 0.855 ? 'light' : 'dark';
    const soundAboveFooter = p >= 0.855;
    const activeSec =
      p < 0.16 ? 'hero' : p < 0.368 ? 'collection' : p < 0.60 ? 'atelier' : p < 0.895 ? 'botanicals' : 'journal';
    this._setActiveSection(activeSec, headerTheme, soundTheme, soundAboveFooter, brandTheme);

    // Reset transition sound latch when resting cleanly inside a scene
    if (
      p <= T.unravelStart ||
      (p >= T.unravelEnd && p <= T.peelStart) ||
      (p >= T.peelEnd && p <= T.zipStart) ||
      p >= T.zipEnd
    ) {
      this.state.lastTransitionSound = null;
    }
  }

  _applyStoryThemeAndCopy(storyIndex, { staggerNotes = false } = {}) {
    const story = STORIES[storyIndex] || STORIES[0];
    this.state.activeStoryIndex = story.index;
    const overlay = this.dom.detailOverlay;
    if (!overlay) return;

    overlay.dataset.storyIndex = String(story.index);
    overlay.style.setProperty('--story-bg', story.theme.bg);
    overlay.style.setProperty('--story-bg-veil', hexToRgba(story.theme.bg, 0.92));
    overlay.style.setProperty('--story-bg-veil-mid', hexToRgba(story.theme.bg, 0.68));
    overlay.style.setProperty('--story-accent', story.theme.accent);
    overlay.style.setProperty('--story-ink', story.theme.ink);
    overlay.style.setProperty('--story-ink-muted', story.theme.inkMuted);

    if (story.index === 0) {
      overlay.style.setProperty('--story-btn-bg', '#b81d25');
      overlay.style.setProperty('--story-btn-ink', '#f5ede4');
    } else if (story.index === 1) {
      overlay.style.setProperty('--story-btn-bg', '#b81d25');
      overlay.style.setProperty('--story-btn-ink', '#f5ede4');
    } else {
      overlay.style.setProperty('--story-btn-bg', '#b81d25');
      overlay.style.setProperty('--story-btn-ink', '#f5ede4');
    }

    if (this.dom.detailCategory) {
      this.dom.detailCategory.textContent = `${story.code} · ${story.districtCn}`;
    }
    if (this.dom.detailTitleEn) {
      const lines = Array.isArray(story.titleLines) && story.titleLines.length
        ? story.titleLines
        : [story.titleEn];
      this.dom.detailTitleEn.innerHTML = lines.map((line) => `<span>${line}</span>`).join('');
    }
    if (this.dom.detailDesc) {
      this.dom.detailDesc.textContent = story.descriptionCn;
    }

    if (this.dom.detailNotes) {
      this.dom.detailNotes.innerHTML = story.notes
        .map(
          (note, idx) => `
          <div class="story-note-row${staggerNotes ? ' is-entering' : ''}" style="transition-delay:${idx * 95}ms">
            <span class="story-note-row__tier" data-qa-text="detail-note-tier-${idx}">${note.tierCn || note.tierEn}</span>
            <span class="story-note-row__name" data-qa-text="detail-note-name-${idx}">${note.nameCn}</span>
          </div>`
        )
        .join('');

      if (staggerNotes) {
        requestAnimationFrame(() => {
          this.dom.detailNotes.querySelectorAll('.story-note-row').forEach((r) => r.classList.remove('is-entering'));
        });
      }
    }
  }

  openStoryDetail(storyIndex = 0, { immediate = false } = {}) {
    const idx = Math.max(0, Math.min(STORIES.length - 1, storyIndex));
    const isInstant = immediate || SCREENSHOT_MODE || REDUCED_MOTION;

    this.state.detailOpen = true;
    this._applyStoryThemeAndCopy(idx, { staggerNotes: !isInstant });

    document.documentElement.classList.add('has-detail-open');
    this.dom.header?.classList.add('is-hidden-for-detail');
    if (this.dom.soundToggle) {
      this.dom.soundToggle.dataset.theme = 'dark';
      this.dom.soundToggle.classList.remove('is-above-footer');
    }

    const overlay = this.dom.detailOverlay;
    if (overlay) {
      overlay.removeAttribute('inert');
      overlay.setAttribute('aria-hidden', 'false');
      overlay.classList.add('is-open');
    }

    // Reparent single shared Three.js canvas into Detail Studio & glide right (00:06->00:07!)
    if (this.modules.vesselStage && this.dom.detailVesselHost) {
      this.modules.vesselStage.attachTo(this.dom.detailVesselHost);
      this.modules.vesselStage.setActive(true);
      this.modules.vesselStage.setMode('detail', idx, { immediate: isInstant });
      if (isInstant) {
        this.modules.vesselStage.setDetailSlideProgress?.(1);
      } else {
        this.modules.vesselStage.setDetailSlideProgress?.(0);
        this.state.detailSlideAnim = { startTime: performance.now(), duration: 680 };
      }
      if (SHOW_BACK_FACE) {
        this.modules.vesselStage.setVesselAngle(idx, Math.PI);
      }
    }

    // Activate clean melodic cross-stitch studio (only instantPopulate in ?screenshot=1 or ?reducedMotion=1!)
    const shouldPopulateGarden = SCREENSHOT_MODE || REDUCED_MOTION;
    if (this.modules.storyGarden) {
      this.modules.storyGarden.resize();
      this.modules.storyGarden.setActive(true);
      this.modules.storyGarden.setStory(idx, { instant: shouldPopulateGarden });
      if (shouldPopulateGarden) {
        this.modules.storyGarden.instantPopulate(idx);
      }
    }
    this.modules.detailWipe?.resize();

    this.sound.setStoryMood(idx);
    if (!isInstant) this.sound.playClothRustle(0.42);
  }

  switchStoryDetail(nextIndex) {
    if (this.state.isTransitioningStory) return;
    const idx = Math.max(0, Math.min(STORIES.length - 1, nextIndex));

    if (REDUCED_MOTION || SCREENSHOT_MODE || !this.modules.detailWipe) {
      this._applyStoryThemeAndCopy(idx, { staggerNotes: false });
      this.modules.vesselStage?.setActiveStory(idx, { immediate: true });
      this.modules.storyGarden?.setStory(idx, { instant: true });
      if (SCREENSHOT_MODE || REDUCED_MOTION) this.modules.storyGarden?.instantPopulate(idx);
      this.sound.setStoryMood(idx);
      return;
    }

    // Play Torn-Linen Wipe BEHIND the poised 3D vessel (f_19_6.jpg!)
    this.state.isTransitioningStory = true;
    this.dom.detailOverlay?.classList.add('is-wiping');
    this.sound.playClothRustle(0.68);
    window.setTimeout(() => {
      if (this.state.detailOpen) this.dom.detailOverlay?.classList.remove('is-wiping');
    }, 660);
    this.modules.detailWipe.play({
      duration: 920,
      direction: 'left-to-right',
      fillColor: '#f3ede2',
      onMidpoint: () => {
        this._applyStoryThemeAndCopy(idx, { staggerNotes: true });
        this.modules.vesselStage?.setActiveStory(idx, { immediate: false });
        this.modules.storyGarden?.setStory(idx, { instant: false });
        this.sound.setStoryMood(idx);
      },
      onComplete: () => {
        this.dom.detailOverlay?.classList.remove('is-wiping');
        this.state.isTransitioningStory = false;
      },
    });
  }

  closeStoryDetail({ immediate = false } = {}) {
    if (!this.state.detailOpen) return;
    const isInstant = immediate || SCREENSHOT_MODE || REDUCED_MOTION;

    this.state.detailOpen = false;
    this.state.detailSlideAnim = null;
    document.documentElement.classList.remove('has-detail-open');
    this.dom.header?.classList.remove('is-hidden-for-detail');

    const overlay = this.dom.detailOverlay;
    if (overlay) {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.setAttribute('inert', '');
    }

    this.modules.storyGarden?.setActive(false);

    if (this.modules.vesselStage && this.dom.shelfVesselHost) {
      this.modules.vesselStage.attachTo(this.dom.shelfVesselHost);
      this.modules.vesselStage.setMode('shelf', this.state.activeStoryIndex, { immediate: isInstant });
    }

    this.sound.setStoryMood(null);
    if (this.dom.soundToggle) {
      this.dom.soundToggle.dataset.theme = document.body.dataset.theme || 'dark';
      this.dom.soundToggle.classList.toggle('is-above-footer', this.state.activeSection === 'journal');
    }
    this.applyCinemaProgress(this.state.currentP, true);
    if (!isInstant) this.sound.playClothRustle(0.34);
  }

  _pauseLoops(paused) {
    this.modules.vesselStage?.setActive(!paused);
    if (this.state.detailOpen) {
      this.modules.storyGarden?.setActive(!paused);
    }
  }

  _onResize() {
    this.modules.vesselStage?.resize();
    this.modules.storyGarden?.resize();
    this.modules.unravel?.resize();
    this.modules.peelWipe?.resize();
    this.modules.detailWipe?.resize();
    this.modules.redSeam?.resize();
    this.modules.atelier?.resize();
    this.modules.botanicals?.resize();
    this.modules.footerStitch?.resize();
    this.applyCinemaProgress(this.state.currentP, true);
  }

  _startCinemaLoop() {
    if (SCREENSHOT_MODE) return;

    const tick = (now) => {
      this._rafId = window.requestAnimationFrame(tick);

      // 1. Programmatic smooth nav travel (animates scrollY through physical cloth transitions!)
      if (this.state.scrollAnim) {
        const a = this.state.scrollAnim;
        const t = clamp01((now - a.startTime) / a.duration);
        const eased = easeInOutCubic(t);
        const nextP = a.startP + (a.targetP - a.startP) * eased;
        this.state.targetP = nextP;
        this.state.currentP = nextP;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo(0, Math.round(nextP * maxScroll));
        this.applyCinemaProgress(nextP, false);
        if (t >= 1) this.state.scrollAnim = null;
      } else if (!REDUCED_MOTION) {
        // 2. Silky damped scroll inertia (currentP += (targetP - currentP) * 0.085)
        const diff = this.state.targetP - this.state.currentP;
        if (Math.abs(diff) > 0.00008) {
          this.state.currentP += diff * 0.085;
          this.applyCinemaProgress(this.state.currentP, false);
        }
      }

      // 3. Detail Studio vessel glide-right entrance (00:06->00:07)
      if (this.state.detailSlideAnim) {
        const s = this.state.detailSlideAnim;
        const t = easeOutCubic(clamp01((now - s.startTime) / s.duration));
        this.modules.vesselStage?.setDetailSlideProgress?.(t);
        if (t >= 1) this.state.detailSlideAnim = null;
      }

      // 4. Subtle 2.5D opposing pointer parallax
      if (!REDUCED_MOTION) {
        this.state.pointerX += (this.state.pointerTargetX - this.state.pointerX) * 0.08;
        this.state.pointerY += (this.state.pointerTargetY - this.state.pointerY) * 0.08;
        const px = this.state.pointerX;
        const py = this.state.pointerY;

        if (this.dom.heroStage && this.state.currentP < 0.08 && !this.state.detailOpen) {
          const heroDamp = 1 - invLerp(0.04, TIMELINE.unravelStart, this.state.currentP);
          this.dom.heroStage.style.setProperty('--hero-scene-x', `${(-px * 8 * heroDamp).toFixed(2)}px`);
          this.dom.heroStage.style.setProperty('--hero-scene-y', `${(-py * 5 * heroDamp).toFixed(2)}px`);
          this.dom.heroStage.style.setProperty('--hero-mid-x', `${(px * 4.5 * heroDamp).toFixed(2)}px`);
          this.dom.heroStage.style.setProperty('--hero-mid-y', `${(py * 3.5 * heroDamp).toFixed(2)}px`);
          this.dom.heroStage.style.setProperty('--hero-near-x', `${(px * 16 * heroDamp).toFixed(2)}px`);
          this.dom.heroStage.style.setProperty('--hero-near-y', `${(py * 10 * heroDamp).toFixed(2)}px`);
        }

        if (this.dom.atelierNearPlane && this.state.currentP > 0.34 && this.state.currentP < 0.66) {
          this.dom.atelierNearPlane.style.setProperty('--atelier-near-x', `${(px * 14).toFixed(2)}px`);
          this.dom.atelierNearPlane.style.setProperty('--atelier-near-y', `${(py * 10).toFixed(2)}px`);
        }

        this.modules.vesselStage?.setParallax?.(px, py);
      }
    };

    this._rafId = window.requestAnimationFrame(tick);
  }

  async _waitForHeroImages() {
    const imgs = [this.dom.heroSceneImg, this.dom.heroNearImg].filter(Boolean);
    await Promise.all(
      imgs.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) return resolve();
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            window.setTimeout(done, 3500);
          })
      )
    );
  }

  async _startBootSequence() {
    await this._waitForHeroImages();

    // Feed actual Hero portrait image to UnravelCurtainTransition so it lifts the REAL portrait + 360+ dangling threads!
    if (this.dom.heroSceneImg?.naturalWidth > 0) {
      this.modules.unravel?.setHeroImage?.(this.dom.heroSceneImg);
    }

    if (this.dom.loader) {
      if (SCREENSHOT_MODE) this.dom.loader.style.display = 'none';
      else this.dom.loader.classList.add('is-hidden');
    }

    const storyFromUrl = parseStoryParam(INITIAL_STORY_PARAM);
    if (storyFromUrl !== null) {
      this.jumpToProgress(0.32);
      this.openStoryDetail(storyFromUrl, { immediate: true });
    } else if (INITIAL_SECTION) {
      this.jumpToSection(INITIAL_SECTION);
      if (SHOW_BACK_FACE) {
        [0, 1, 2].forEach((i) => this.modules.vesselStage?.setVesselAngle?.(i, Math.PI));
      }
    } else if (INITIAL_P !== null) {
      this.jumpToProgress(INITIAL_P);
      if (SHOW_BACK_FACE) {
        [0, 1, 2].forEach((i) => this.modules.vesselStage?.setVesselAngle?.(i, Math.PI));
      }
    } else {
      this.jumpToProgress(0);
    }

    this._startCinemaLoop();

    if (SCREENSHOT_MODE) {
      try {
        await Promise.race([
          Promise.all([
            document.fonts?.ready || Promise.resolve(),
            this.modules.botanicals?.ready || Promise.resolve(),
          ]),
          new Promise((r) => window.setTimeout(r, 2500)),
        ]);
      } catch {
        // Ignore font/json timeout
      }
      // Wait for all loaded images on current scene
      const imgs = Array.from(document.querySelectorAll('img')).filter((img) => !img.complete);
      await Promise.all(
        imgs.map(
          (img) =>
            new Promise((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
              window.setTimeout(resolve, 2000);
            })
        )
      );
      // Re-apply current deterministic state cleanly after webfonts & JSON settle
      if (storyFromUrl === null) {
        this.applyCinemaProgress(this.state.currentP, true);
      }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      extractQaTextBoxes();
      document.body.id = 'screenshot-ready';
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MinduCinemaApp();
});
