/**
 * Zero-asset procedural micro-haptic sound synthesizer.
 * Generates crisp mechanical switch clicks and gentle resonant tones
 * using the browser's native AudioContext without external audio files.
 */

type SoundListener = (enabled: boolean) => void;

class SoundSystem {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = false;
  private listeners: Set<SoundListener> = new Set();
  private initialized: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('sotd-sfx-enabled');
        this.enabled = stored === 'true';
      } catch {
        this.enabled = false;
      }
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.audioContext) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.audioContext = new AudioCtx();
      }
    }

    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(() => undefined);
    }

    return this.audioContext;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('sotd-sfx-enabled', enabled ? 'true' : 'false');
      } catch {
        // Ignore storage exceptions
      }
    }
    this.listeners.forEach((callback) => callback(this.enabled));
  }

  public toggle(): boolean {
    const nextState = !this.enabled;
    this.setEnabled(nextState);
    if (nextState) {
      this.playChime();
    }
    return nextState;
  }

  public subscribe(callback: SoundListener): () => void {
    this.listeners.add(callback);
    callback(this.enabled);
    return () => {
      this.listeners.delete(callback);
    };
  }

  /**
   * Crisp, 35ms mechanical tactile tick for button taps and chapter selection.
   */
  public playClick(pitch: number = 1000): void {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Sharp mechanical frequency drop
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch * 1.4, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, now + 0.035);

      // Bandpass shaping for physical switch click timbre
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(4, now);

      // Snappy micro-envelope
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Audio execution failure fallback
    }
  }

  /**
   * Resonant 85ms harmonic tone for modal open/close actions.
   */
  public playHum(frequency: number = 340): void {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(frequency, now);
      osc.frequency.exponentialRampToValueAtTime(frequency * 0.8, now + 0.085);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Audio execution failure fallback
    }
  }

  /**
   * Gentle two-tone confirmation chime when activating sound.
   */
  public playChime(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      [
        { f: 523.25, time: 0 },
        { f: 659.25, time: 0.06 },
      ].forEach(({ f, time }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + time);

        gain.gain.setValueAtTime(0.0001, now + time);
        gain.gain.linearRampToValueAtTime(0.08, now + time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + time + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + time);
        osc.stop(now + time + 0.13);
      });
    } catch {
      // Audio failure fallback
    }
  }
}

export const sound = new SoundSystem();
