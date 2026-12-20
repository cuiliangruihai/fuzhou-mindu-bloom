/**
 * Musical Procedural Web Audio API Soundscape for 《闽都窨韵 · MINDU & BLOOM》 (V2)
 * - Seamless first-gesture auto-unlock (respecting browser autoplay policy)
 * - Warm felt-piano / marimba ascending pentatonic motifs when flowers bloom in StoryGardenCanvas
 * - Deep resonant felt-piano chords as the 3 matte-black lacquer vessels drop onto the stone shelf
 * - Tactile linen tear / unravel rustle during UnravelCurtainTransition & TornLinenWipe
 * - Delicate jasmine essence droplet plinks & rhythmic sewing-needle stitch ticks in Atelier
 * - Gentle Cangshan rain shimmer active in Story 02 (烟山雨窨 · AFTER RAIN)
 */

const FELT_SCALES = [
  // Story 0: Red Silence — D minor pentatonic / warm acoustic piano (D4..A5)
  [293.66, 329.63, 349.23, 440.0, 523.25, 587.33, 659.25, 880.0],
  // Story 1: After Rain — E major pentatonic / bright crystalline rain piano (E4..B5)
  [329.63, 369.99, 415.30, 493.88, 554.37, 659.25, 739.99, 987.77],
  // Story 2: Night Thread — C minor / nocturnal contemplative marimba-piano (C4..G5)
  [261.63, 293.66, 311.13, 392.0, 466.16, 523.25, 587.33, 783.99],
];

const VESSEL_DROP_CHORDS = [
  [146.83, 220.0, 293.66], // Vessel 0: D2-A2-D3
  [164.81, 246.94, 329.63], // Vessel 1: E2-B2-E3
  [196.0, 293.66, 392.0], // Vessel 2: G2-D3-G3
];

const STORY_DRONES = [
  [146.83, 220.0, 293.66],
  [164.81, 246.94, 329.63],
  [130.81, 196.0, 261.63],
];

export class SoundEngine {
  constructor({ onStateChange } = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.droneGain = null;
    this.rainGain = null;
    this.droneOscs = [];
    this.noiseBuffer = null;
    this.enabled = false;
    this.userMuted = false;
    this.activeStory = null;
    this.motifStep = 0;
    this.lastHoverAt = 0;
    this.lastStitchAt = 0;
    this.lastTearAt = 0;
    this.onStateChange = onStateChange || (() => {});
  }

  _ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(ctx.destination);

    // Reusable 2.5s pink-tinted noise buffer for linen tear, needle friction & rain
    const length = Math.floor(ctx.sampleRate * 2.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.08) * 0.65;
    }
    this.noiseBuffer = buffer;

    this._initAmbientBed();
    return ctx;
  }

  _initAmbientBed() {
    const ctx = this.ctx;
    if (!ctx) return;

    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.11;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    lp.Q.value = 0.65;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();

    this.droneGain.connect(lp);
    lp.connect(this.masterGain);

    this.droneOscs = STORY_DRONES[0].map((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1) * 3.0;
      g.gain.value = idx === 0 ? 0.36 : 0.2;
      osc.connect(g);
      g.connect(this.droneGain);
      osc.start();
      return osc;
    });

    // Subtle rain shimmer active in Story 02
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = this.noiseBuffer;
    rainSrc.loop = true;

    const rainBp = ctx.createBiquadFilter();
    rainBp.type = 'bandpass';
    rainBp.frequency.value = 1900;
    rainBp.Q.value = 0.52;

    const rainHp = ctx.createBiquadFilter();
    rainHp.type = 'highpass';
    rainHp.frequency.value = 680;

    this.rainGain = ctx.createGain();
    this.rainGain.gain.value = 0.0001;

    rainSrc.connect(rainBp);
    rainBp.connect(rainHp);
    rainHp.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    rainSrc.start();
  }

  /** Unlock smoothly on first user interaction unless user explicitly muted */
  unlockOnGesture() {
    if (this.userMuted || this.enabled) return Promise.resolve(this.enabled);
    const ctx = this._ensureContext();
    if (!ctx) return Promise.resolve(false);

    const activateIfRunning = () => {
      if (this.userMuted || this.enabled || !this.ctx) return this.enabled;
      if (this.ctx.state !== 'running') return false;
      this.enabled = true;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.46, now, 0.34);
      this.setStoryMood(this.activeStory);
      this.onStateChange(true);
      return true;
    };

    if (ctx.state === 'running') {
      return Promise.resolve(activateIfRunning());
    }
    return ctx
      .resume()
      .then(() => activateIfRunning())
      .catch(() => false);
  }

  toggle() {
    if (this.enabled) {
      this.userMuted = true;
      this.disable();
    } else {
      this.userMuted = false;
      this.enable();
    }
    return this.enabled;
  }

  enable() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.enabled = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.46, now, 0.32);
    this.setStoryMood(this.activeStory);
    this.onStateChange(true);
  }

  disable() {
    this.enabled = false;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    }
    this.onStateChange(false);
  }

  setStoryMood(storyIndex) {
    this.activeStory = storyIndex;
    if (!this.ctx || !this.droneOscs.length) return;
    const now = this.ctx.currentTime;
    const chord = STORY_DRONES[storyIndex ?? 0] || STORY_DRONES[0];
    this.droneOscs.forEach((osc, i) => {
      osc.frequency.cancelScheduledValues(now);
      osc.frequency.setTargetAtTime(chord[i] || chord[0], now, 0.55);
    });
    if (this.rainGain) {
      const targetRain = this.enabled && storyIndex === 1 ? 0.14 : 0.0001;
      this.rainGain.gain.cancelScheduledValues(now);
      this.rainGain.gain.setTargetAtTime(targetRain, now, 0.45);
    }
  }

  /** Synthesize a single warm close-miked felt-piano / wooden marimba voice */
  _playFeltNote(freq, { volume = 0.14, decay = 1.45, startOffset = 0 } = {}) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + startOffset;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2400, freq * 4.2), t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(340, freq * 1.3), t0 + decay * 0.78);
    filter.Q.value = 0.55;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(volume, t0 + 0.014);
    env.gain.exponentialRampToValueAtTime(volume * 0.36, t0 + 0.24);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

    // Warm fundamental + gentle detuned felt string + delicate octave overtone
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t0);

    const oscBody = ctx.createOscillator();
    oscBody.type = 'sine';
    oscBody.frequency.setValueAtTime(freq, t0);
    oscBody.detune.setValueAtTime(2.5, t0);
    const gBody = ctx.createGain();
    gBody.gain.value = 0.45;

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t0);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.24, t0);
    g2.gain.exponentialRampToValueAtTime(0.04, t0 + decay * 0.5);

    osc1.connect(filter);
    oscBody.connect(gBody);
    gBody.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(t0);
    oscBody.start(t0);
    osc2.start(t0);
    osc1.stop(t0 + decay + 0.05);
    oscBody.stop(t0 + decay + 0.05);
    osc2.stop(t0 + decay + 0.05);
  }

  /** Ascending melodic felt-piano note + silk needle prick on planting a cross-stitch bloom */
  playPlant(storyIndex = 0, _x, _y, sizeTier = 'medium') {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 1. Soft needle-through-ramie click
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 3300 + Math.random() * 800;
    bp.Q.value = 3.0;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.exponentialRampToValueAtTime(0.09, now + 0.007);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    src.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.masterGain);
    src.start(now, Math.random() * 1.1, 0.07);

    // 2. Melodic ascending felt-piano note
    const scale = FELT_SCALES[storyIndex % FELT_SCALES.length] || FELT_SCALES[0];
    const baseIdx = this.motifStep % scale.length;
    this.motifStep = (this.motifStep + (sizeTier === 'hero' ? 2 : 1)) % scale.length;
    const freq = scale[baseIdx];

    this._playFeltNote(freq, {
      volume: sizeTier === 'hero' ? 0.16 : sizeTier === 'small' ? 0.095 : 0.13,
      decay: sizeTier === 'hero' ? 1.8 : 1.25,
    });

    // Hero blooms gently add a fifth shimmer note
    if (sizeTier === 'hero') {
      const harmony = scale[(baseIdx + 2) % scale.length];
      this._playFeltNote(harmony, { volume: 0.08, decay: 1.5, startOffset: 0.075 });
    }
  }

  /** Warm low felt-piano chord when matte-black lacquer vessels settle onto the stone shelf */
  playVesselDrop(vesselIndex = 0) {
    if (!this.enabled || !this.ctx) return;
    const chord = VESSEL_DROP_CHORDS[vesselIndex % VESSEL_DROP_CHORDS.length] || VESSEL_DROP_CHORDS[0];
    chord.forEach((hz, i) => {
      this._playFeltNote(hz, { volume: 0.11 - i * 0.015, decay: 1.9, startOffset: i * 0.04 });
    });
  }

  /** Silk thread-pull & warp unravel whisper (Unravel Curtain & Red Stitch Zipper) */
  playThreadPull(duration = 0.65) {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTearAt < 220) return;
    this.lastTearAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(4200, now + duration * 0.55);
    filter.frequency.exponentialRampToValueAtTime(1200, now + duration);
    filter.Q.value = 2.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + duration * 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now, Math.random() * 0.7, duration + 0.05);
  }

  /** Linen cloth rustle / tear sweep on major transitions */
  playClothRustle(duration = 0.58) {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTearAt < 220) return;
    this.lastTearAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(680, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + duration * 0.42);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);
    filter.Q.value = 1.25;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + duration * 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now, Math.random() * 0.8, duration + 0.05);
  }

  /** Tea essence droplet chime in Atelier 02 DISTILL */
  playDrop() {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(1160, now + 0.11);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.1, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  /** Rhythmic needle stitch whisper for Atelier 03 STITCH & FooterStitch */
  playStitchTick() {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    const nowMs = performance.now();
    if (nowMs - this.lastStitchAt < 85) return;
    this.lastStitchAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = 3900 + Math.random() * 1100;
    hp.Q.value = 4.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(this.masterGain);
    src.start(now, Math.random() * 1.4, 0.05);
  }

  playHoverTick() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 95) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.032);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
