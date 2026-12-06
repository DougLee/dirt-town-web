// Pure Web Audio API procedural sound engine (zero external files, iframe-safe)

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.started = false;
    this.engineOsc = null;
    this.engineSub = null;
    this.engineGain = null;
    this.noiseBuffer = null;
    this.scrapeGain = null;
  }

  init() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.started = true;

    // Master gain
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.32;
    this.master.connect(this.ctx.destination);

    // Noise buffer for dirt crunch, hydraulics & water splash
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // Continuous diesel engine oscillator pair through warm lowpass filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    this.engineFilter = filter;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;

    this.engineOsc = this.ctx.createOscillator();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 46;

    this.engineSub = this.ctx.createOscillator();
    this.engineSub.type = 'triangle';
    this.engineSub.frequency.value = 23;

    this.engineOsc.connect(filter);
    this.engineSub.connect(filter);
    filter.connect(this.engineGain);
    this.engineGain.connect(this.master);

    this.engineOsc.start();
    this.engineSub.start();

    // Continuous dirt scraping noise (modulated by earthmoving intensity)
    const scrapeSrc = this.ctx.createBufferSource();
    scrapeSrc.buffer = this.noiseBuffer;
    scrapeSrc.loop = true;
    const scrapeFilter = this.ctx.createBiquadFilter();
    scrapeFilter.type = 'bandpass';
    scrapeFilter.frequency.value = 420;
    scrapeFilter.Q.value = 1.2;
    this.scrapeGain = this.ctx.createGain();
    this.scrapeGain.gain.value = 0;
    scrapeSrc.connect(scrapeFilter);
    scrapeFilter.connect(this.scrapeGain);
    this.scrapeGain.connect(this.master);
    scrapeSrc.start();
  }

  setMuted(m) {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.32, this.ctx.currentTime, 0.04);
    }
  }

  updateEngine(speedAbs, throttleAbs, vehicleType, earthmovingIntensity = 0) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;

    if (vehicleType === 'onfoot') {
      this.engineGain.gain.setTargetAtTime(0, t, 0.08);
      this.scrapeGain.gain.setTargetAtTime(0, t, 0.08);
      return;
    }

    const isBike = vehicleType === 'dirtbike';
    const isPickup = vehicleType === 'pickup';
    const baseFreq = isBike ? 76 : isPickup ? 58 : 38;
    const rpm = Math.min(1.8, throttleAbs * 0.65 + speedAbs * 0.065);
    const freq = baseFreq + rpm * (isBike ? 88 : isPickup ? 52 : 34);

    this.engineOsc.frequency.setTargetAtTime(freq, t, 0.06);
    this.engineSub.frequency.setTargetAtTime(freq * 0.5, t, 0.06);
    this.engineFilter.frequency.setTargetAtTime(140 + rpm * (isBike ? 450 : 210), t, 0.08);
    this.engineGain.gain.setTargetAtTime(0.14 + Math.min(0.16, rpm * 0.1), t, 0.06);

    const scrapeVol = Math.min(0.28, earthmovingIntensity * 0.3);
    this.scrapeGain.gain.setTargetAtTime(scrapeVol, t, 0.05);
  }

  playHydraulic() {
    if (!this.started || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.14);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  playTreeCrack() {
    if (!this.started || this.muted || !this.ctx || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(160, t + 0.25);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + 0.3);
  }

  playCashChime() {
    if (!this.started || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = [587.33, 880, 1174.66]; // D5, A5, D6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const start = t + idx * 0.075;
      osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.22, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(g);
      g.connect(this.master);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  playSplash() {
    if (!this.started || this.muted || !this.ctx || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1200, t);
    f.frequency.exponentialRampToValueAtTime(300, t + 0.22);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + 0.25);
  }
}
