// Web Audio API synthesizer for realistic iOS sound effects (no external audio files needed)

const DTMF_FREQS: Record<string, [number, number]> = {
  '1': [697, 1209],
  '2': [697, 1336],
  '3': [697, 1477],
  '4': [770, 1209],
  '5': [770, 1336],
  '6': [770, 1477],
  '7': [852, 1209],
  '8': [852, 1336],
  '9': [852, 1477],
  '*': [941, 1209],
  '0': [941, 1336],
  '#': [941, 1477],
};

class IOSSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted: boolean = false;
  private volume: number = 0.85;
  private ringtoneTimer: number | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Autoplay policy waits for user interaction
      });
    }
    return this.ctx;
  }

  private getDestination(): AudioNode | null {
    const ctx = this.getContext();
    if (!ctx) return null;
    return this.masterGain || ctx.destination;
  }

  public unlock() {
    this.getContext();
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    this.volume = clamped;
    this.muted = clamped === 0;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.muted ? 0 : this.volume;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopRingtone();
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  // Subtle iOS UI tap
  public playTap() {
    if (this.muted || this.volume <= 0) return;
    const ctx = this.getContext();
    const dest = this.getDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.018);

    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.022);
  }

  // Realistic soft iOS Keyboard Tap for auto-typing animation
  public playKeyTap() {
    if (this.muted || this.volume <= 0) return;
    const ctx = this.getContext();
    const dest = this.getDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.12;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1150 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(360 * jitter, now + 0.014);

    gain.gain.setValueAtTime(0.038, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.018);

    const bufferSize = Math.floor(ctx.sampleRate * 0.01);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1800, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.025, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.01);

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(dest);
    noise.start(now);
  }

  // Authentic DTMF Telephone Keypad tone
  public playDTMF(key: string) {
    if (this.muted || this.volume <= 0) return;
    const pair = DTMF_FREQS[key];
    if (!pair) return;
    const ctx = this.getContext();
    const dest = this.getDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const duration = 0.14;

    pair.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
      gain.gain.setValueAtTime(0.065, now + duration - 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    });
  }

  // Realistic iMessage send "Whoosh"
  public playWhoosh() {
    if (this.muted || this.volume <= 0) return;
    const ctx = this.getContext();
    const dest = this.getDestination();
    if (!ctx || !dest) return;

    const now = ctx.currentTime;
    const duration = 0.21;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.8, now);
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(2800, now + duration * 0.75);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.16, now + 0.045);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(dest);
    noise.start(now);
    noise.stop(now + duration);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.14);

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.055, now + 0.03);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(oscGain);
    oscGain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  private playBellNote(freq: number, startTime: number, duration: number, volume: number) {
    const ctx = this.getContext();
    const dest = this.getDestination();
    if (!ctx || !dest) return;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    gain1.gain.setValueAtTime(0.0001, startTime);
    gain1.gain.linearRampToValueAtTime(volume, startTime + 0.007);
    gain1.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(gain1);
    gain1.connect(dest);
    osc1.start(startTime);
    osc1.stop(startTime + duration + 0.02);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    gain2.gain.setValueAtTime(0.0001, startTime);
    gain2.gain.linearRampToValueAtTime(volume * 0.25, startTime + 0.004);
    gain2.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.45);

    osc2.connect(gain2);
    gain2.connect(dest);
    osc2.start(startTime);
    osc2.stop(startTime + duration * 0.5);
  }

  // Classic iOS Tri-Tone chime for incoming iMessage
  public playMessageTone() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.playBellNote(1046.5, now, 0.26, 0.12);
    this.playBellNote(1318.5, now + 0.09, 0.26, 0.12);
    this.playBellNote(1568.0, now + 0.18, 0.44, 0.14);
  }

  // iOS Note chime for X updates
  public playXNotification() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.playBellNote(880, now, 0.22, 0.09);
    this.playBellNote(1174.66, now + 0.08, 0.35, 0.1);
  }

  private playMarimbaStrike(freq: number, startTime: number, volume = 0.16) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.03, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.015);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.32);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + 0.35);

    const mallet = ctx.createOscillator();
    const malletGain = ctx.createGain();
    mallet.type = 'triangle';
    mallet.frequency.setValueAtTime(freq * 3.98, startTime);

    malletGain.gain.setValueAtTime(0.0001, startTime);
    malletGain.gain.linearRampToValueAtTime(volume * 0.28, startTime + 0.002);
    malletGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

    mallet.connect(malletGain);
    malletGain.connect(ctx.destination);
    mallet.start(startTime);
    mallet.stop(startTime + 0.055);
  }

  private playRingtonePhrase() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pattern: Array<{ freq: number; offset: number; vol?: number }> = [
      { freq: 587.33, offset: 0.0, vol: 0.15 },
      { freq: 739.99, offset: 0.13, vol: 0.16 },
      { freq: 880.0, offset: 0.26, vol: 0.17 },
      { freq: 1174.66, offset: 0.39, vol: 0.18 },
      { freq: 880.0, offset: 0.56, vol: 0.14 },
      { freq: 987.77, offset: 0.7, vol: 0.16 },
      { freq: 1174.66, offset: 0.84, vol: 0.18 },
      { freq: 739.99, offset: 1.06, vol: 0.15 },
      { freq: 880.0, offset: 1.19, vol: 0.16 },
      { freq: 1174.66, offset: 1.32, vol: 0.18 },
    ];

    for (const note of pattern) {
      this.playMarimbaStrike(note.freq, now + note.offset, note.vol);
    }
  }

  public startRingtone() {
    this.stopRingtone();
    if (!this.muted) {
      this.playRingtonePhrase();
    }
    this.ringtoneTimer = window.setInterval(() => {
      if (!this.muted) {
        this.playRingtonePhrase();
      }
    }, 2200);
  }

  public stopRingtone() {
    if (this.ringtoneTimer !== null) {
      clearInterval(this.ringtoneTimer);
      this.ringtoneTimer = null;
    }
  }
}

export const soundEngine = new IOSSoundEngine();
