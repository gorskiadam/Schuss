// Procedural Web Audio: no samples, no copyrighted music.

export interface AudioState {
  speed: number;
  skid: number;
  hardness: number;
  powder: boolean;
  airborne: boolean;
  skiing: boolean;
  onLift: boolean;
  forest: number;
  rifugio: number;
  crowd: number;
}

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private amb!: GainNode;
  private music!: GainNode;
  private noise!: AudioBuffer;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private scrapeGain!: GainNode;
  private scrapeFilter!: BiquadFilterNode;
  private hissGain!: GainNode;
  private cableGain!: GainNode;
  private cableFilter!: BiquadFilterNode;
  private bedGain!: GainNode;
  private murmurGain!: GainNode;
  private chaletGain!: GainNode;
  private crowdGain!: GainNode;
  private vol = { master: 0.8, sfx: 0.9, ambience: 0.7, music: 0.45 };
  musicOn = true;
  private nextBird = 0;
  private nextChord = 0;
  private chordIdx = 0;
  private nextPluck = 0;
  private nextClink = 0;
  private padVoices: { osc: OscillatorNode[]; gain: GainNode }[] = [];
  private paused = false;

  /** must be called from a user gesture */
  start() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    this.ctx = ctx;
    this.master = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);
    this.sfx = ctx.createGain();
    this.amb = ctx.createGain();
    this.music = ctx.createGain();
    this.sfx.connect(this.master);
    this.amb.connect(this.master);
    this.music.connect(this.master);
    this.applyVolumes();

    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    // pinkish noise
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }

    // wind with speed
    const wind = this.loopNoise();
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.Q.value = 0.7;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    wind.connect(this.windFilter).connect(this.windGain).connect(this.sfx);
    // edge scrape
    const scr = this.loopNoise();
    this.scrapeFilter = ctx.createBiquadFilter();
    this.scrapeFilter.type = 'bandpass';
    this.scrapeFilter.frequency.value = 2400;
    this.scrapeFilter.Q.value = 1.2;
    this.scrapeGain = ctx.createGain();
    this.scrapeGain.gain.value = 0;
    scr.connect(this.scrapeFilter).connect(this.scrapeGain).connect(this.sfx);
    // glide hiss
    const hiss = this.loopNoise();
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3800;
    this.hissGain = ctx.createGain();
    this.hissGain.gain.value = 0;
    hiss.connect(hp).connect(this.hissGain).connect(this.sfx);
    // creaky cable
    const saw = ctx.createOscillator();
    saw.type = 'sawtooth';
    saw.frequency.value = 92;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.23;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 40;
    lfo.connect(lfoG).connect(saw.frequency);
    this.cableFilter = ctx.createBiquadFilter();
    this.cableFilter.type = 'bandpass';
    this.cableFilter.frequency.value = 700;
    this.cableFilter.Q.value = 14;
    this.cableGain = ctx.createGain();
    this.cableGain.gain.value = 0;
    const rumble = this.loopNoise();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 140;
    rumble.connect(lp).connect(this.cableGain);
    saw.connect(this.cableFilter).connect(this.cableGain).connect(this.sfx);
    saw.start();
    lfo.start();
    // mountain air bed
    const bed = this.loopNoise();
    const bedF = ctx.createBiquadFilter();
    bedF.type = 'lowpass';
    bedF.frequency.value = 380;
    this.bedGain = ctx.createGain();
    this.bedGain.gain.value = 0.12;
    bed.connect(bedF).connect(this.bedGain).connect(this.amb);
    // voices murmur near rifugi
    this.murmurGain = ctx.createGain();
    this.murmurGain.gain.value = 0;
    this.murmurGain.connect(this.amb);
    for (const f of [320, 540, 880]) {
      const src = this.loopNoise();
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = 6;
      const am = ctx.createGain();
      am.gain.value = 0.5;
      const mod = ctx.createOscillator();
      mod.frequency.value = 3 + Math.random() * 3;
      const modG = ctx.createGain();
      modG.gain.value = 0.5;
      mod.connect(modG).connect(am.gain);
      mod.start();
      src.connect(bp).connect(am).connect(this.murmurGain);
    }
    // cozy chalet drone (soft accordion-ish chord)
    this.chaletGain = ctx.createGain();
    this.chaletGain.gain.value = 0;
    const chF = ctx.createBiquadFilter();
    chF.type = 'lowpass';
    chF.frequency.value = 900;
    chF.connect(this.chaletGain).connect(this.amb);
    for (const f of [196, 246.9, 293.7, 392]) {
      for (const det of [-4, 4]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = det;
        const g = ctx.createGain();
        g.gain.value = 0.018;
        o.connect(g).connect(chF);
        o.start();
      }
    }
    // finish crowd
    const crowd = this.loopNoise();
    const cf = ctx.createBiquadFilter();
    cf.type = 'bandpass';
    cf.frequency.value = 1100;
    cf.Q.value = 0.6;
    this.crowdGain = ctx.createGain();
    this.crowdGain.gain.value = 0;
    crowd.connect(cf).connect(this.crowdGain).connect(this.amb);
  }

  private loopNoise(): AudioBufferSourceNode {
    const s = this.ctx!.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    s.loopStart = Math.random();
    s.start(0, Math.random() * 1.5);
    return s;
  }

  setVolumes(v: { master: number; sfx: number; ambience: number; music: number }, musicOn: boolean) {
    this.vol = { ...v };
    this.musicOn = musicOn;
    this.applyVolumes();
  }

  private applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.paused ? this.vol.master * 0.35 : this.vol.master, t, 0.1);
    this.sfx.gain.setTargetAtTime(this.vol.sfx, t, 0.1);
    this.amb.gain.setTargetAtTime(this.vol.ambience, t, 0.1);
    this.music.gain.setTargetAtTime(this.musicOn ? this.vol.music * 0.5 : 0, t, 0.4);
  }

  setPaused(p: boolean) {
    this.paused = p;
    this.applyVolumes();
  }

  update(dt: number, s: AudioState) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const sp = s.skiing ? s.speed : 0;
    const k = Math.min(1, sp / 38);
    this.windGain.gain.setTargetAtTime(0.02 + k * k * 0.5, t, 0.15);
    this.windFilter.frequency.setTargetAtTime(300 + k * 1500, t, 0.2);
    const ground = s.skiing && !s.airborne;
    this.scrapeGain.gain.setTargetAtTime(ground ? Math.min(0.5, s.skid * s.hardness * Math.min(1, sp / 8) * 0.6) : 0, t, 0.05);
    this.scrapeFilter.frequency.setTargetAtTime(1800 + s.hardness * 1800, t, 0.1);
    this.hissGain.gain.setTargetAtTime(ground ? Math.min(0.25, sp / 30) * (s.powder ? 0.9 : 0.35) : 0, t, 0.08);
    this.cableGain.gain.setTargetAtTime(s.onLift ? 0.06 : 0, t, 0.3);
    this.murmurGain.gain.setTargetAtTime(s.rifugio * 0.25, t, 0.5);
    this.chaletGain.gain.setTargetAtTime(s.rifugio * s.rifugio * 0.5, t, 0.8);
    this.crowdGain.gain.setTargetAtTime(s.crowd * 0.12, t, 0.4);
    this.bedGain.gain.setTargetAtTime(0.08 + (s.onLift ? 0.05 : 0), t, 0.5);

    // birds in the forest
    if (t > this.nextBird) {
      this.nextBird = t + 1.5 + Math.random() * 5;
      if (s.forest > 0.3 && Math.random() < s.forest) this.bird();
    }
    if (s.rifugio > 0.4 && t > this.nextClink) {
      this.nextClink = t + 1 + Math.random() * 4;
      this.clink();
    }
    // generative soundtrack
    if (this.musicOn) {
      if (t > this.nextChord) {
        this.nextChord = t + 9;
        this.chord();
      }
      if (t > this.nextPluck) {
        this.nextPluck = t + 0.9 + Math.random() * 2.6;
        this.pluck();
      }
    }
    void dt;
  }

  // ---- one-shots ----
  private env(g: GainNode, peak: number, a: number, d: number, t = this.ctx!.currentTime) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  private burst(freq: number, q: number, type: BiquadFilterType, peak: number, a: number, d: number, bus = this.sfx) {
    const ctx = this.ctx;
    if (!ctx) return;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    s.connect(f).connect(g).connect(bus);
    this.env(g, peak, a, d);
    s.start(ctx.currentTime, Math.random());
    s.stop(ctx.currentTime + a + d + 0.05);
  }

  private tone(freq: number, type: OscillatorType, peak: number, a: number, d: number, bus = this.sfx, when = 0, glideTo = 0) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + a + d);
    const g = ctx.createGain();
    o.connect(g).connect(bus);
    this.env(g, peak, a, d, t);
    o.start(t);
    o.stop(t + a + d + 0.05);
  }

  crunch(strength: number) {
    this.burst(700, 0.8, 'lowpass', Math.min(0.9, 0.2 + strength * 0.07), 0.005, 0.28);
    this.tone(80, 'sine', Math.min(0.6, 0.1 + strength * 0.05), 0.005, 0.2);
  }
  gateClack() {
    this.burst(1900, 4, 'bandpass', 0.5, 0.002, 0.07);
    this.tone(880, 'triangle', 0.12, 0.002, 0.08);
  }
  beep(high = false) {
    this.tone(high ? 1320 : 880, 'sine', 0.35, 0.005, high ? 0.6 : 0.18);
  }
  splitChime(good: boolean) {
    this.tone(good ? 988 : 523, 'sine', 0.22, 0.005, 0.25);
    this.tone(good ? 1319 : 440, 'sine', 0.18, 0.005, 0.35, this.sfx, 0.1);
  }
  clunk() {
    this.tone(62, 'sine', 0.5, 0.004, 0.25);
    this.burst(300, 1, 'lowpass', 0.35, 0.003, 0.15);
    this.tone(1400, 'triangle', 0.05, 0.003, 0.3);
  }
  bell() {
    for (const [f, a] of [[880, 0.25], [1760 * 1.003, 0.1], [2637, 0.06], [1188, 0.08]]) this.tone(f, 'sine', a, 0.004, 2.2);
  }
  whoosh() {
    const ctx = this.ctx;
    if (!ctx) return;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.5;
    const t = ctx.currentTime;
    f.frequency.setValueAtTime(200, t);
    f.frequency.exponentialRampToValueAtTime(3500, t + 0.7);
    const g = ctx.createGain();
    s.connect(f).connect(g).connect(this.sfx);
    this.env(g, 0.6, 0.25, 0.6);
    s.start(t);
    s.stop(t + 1);
  }
  tumble() {
    for (let i = 0; i < 4; i++) setTimeout(() => this.crunch(4 + Math.random() * 4), i * 140);
  }
  bump() {
    this.burst(400, 1, 'lowpass', 0.3, 0.003, 0.12);
  }
  /** white wolf howl: rising, wavering, falling */
  howl() {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(330, t);
    o.frequency.exponentialRampToValueAtTime(560, t + 0.6);
    o.frequency.setValueAtTime(560, t + 1.3);
    o.frequency.exponentialRampToValueAtTime(380, t + 2.2);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.5;
    const vg = ctx.createGain();
    vg.gain.value = 9;
    vib.connect(vg).connect(o.frequency);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.4);
    g.gain.setValueAtTime(0.16, t + 1.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    o.connect(lp).connect(g).connect(this.amb);
    o.start(t);
    vib.start(t);
    o.stop(t + 2.5);
    vib.stop(t + 2.5);
  }

  /** low growl */
  growl() {
    this.burst(150, 3, 'bandpass', 0.45, 0.06, 0.7, this.amb);
    this.tone(70, 'sawtooth', 0.08, 0.05, 0.6, this.amb, 0, 55);
  }

  /** arctic fox yips */
  yip() {
    for (let i = 0; i < 3; i++) this.tone(1300 + i * 120, 'triangle', 0.08, 0.005, 0.09, this.amb, i * 0.16, 900);
  }

  click() {
    this.tone(1200, 'sine', 0.06, 0.002, 0.04);
  }
  private bird() {
    const base = 2200 + Math.random() * 2500;
    const notes = 2 + Math.floor(Math.random() * 5);
    for (let i = 0; i < notes; i++) {
      const f = base * (0.85 + Math.random() * 0.3);
      this.tone(f, 'sine', 0.05, 0.01, 0.08, this.amb, i * 0.12, f * (Math.random() < 0.5 ? 1.25 : 0.8));
    }
  }
  private clink() {
    this.tone(2600 + Math.random() * 800, 'sine', 0.03, 0.002, 0.25, this.amb);
  }
  private chord() {
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    // Dmaj9 - Bm7 - Gmaj7 - A6sus, gentle and open
    const chords = [
      [146.8, 220, 277.2, 329.6, 440],
      [123.5, 185, 220, 293.7, 370],
      [98, 196, 246.9, 293.7, 370],
      [110, 164.8, 246.9, 293.7, 370],
    ];
    const notes = chords[this.chordIdx % chords.length];
    this.chordIdx++;
    for (const v of this.padVoices) {
      v.gain.gain.setTargetAtTime(0.0001, t, 1.5);
      v.osc.forEach((o) => o.stop(t + 6));
    }
    this.padVoices = [];
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1100;
    lp.connect(this.music);
    for (const f of notes) {
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      g.gain.setTargetAtTime(0.045, t, 2.2);
      const os: OscillatorNode[] = [];
      for (const det of [-6, 5]) {
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = f;
        o.detune.value = det;
        o.connect(g);
        o.start(t);
        os.push(o);
      }
      g.connect(lp);
      this.padVoices.push({ osc: os, gain: g });
    }
  }
  private pluck() {
    const scale = [587.3, 659.3, 740, 880, 987.8, 1174.7, 1318.5];
    const f = scale[Math.floor(Math.random() * scale.length)];
    this.tone(f, 'sine', 0.05, 0.004, 1.6, this.music);
    this.tone(f * 2, 'sine', 0.012, 0.004, 0.8, this.music);
  }
}
