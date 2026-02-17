import { AudioContext } from 'react-native-audio-api';
import { CLICK_DURATION } from '../constants';

// Normal beat: 1000Hz square wave, moderate volume
// Accent beat (every 4th): 1500Hz sine wave, louder, slightly longer — a "ping"
const NORMAL_FREQ = 1000;
const ACCENT_FREQ = 1500;
const ACCENT_DURATION = 0.05; // slightly longer for the ping

export type BeatCallback = (isAccent: boolean) => void;

export class MetronomeEngine {
  private audioContext: AudioContext | null = null;
  private nextClickTime: number = 0;
  private timerId: ReturnType<typeof setTimeout> | null = null;
  private _isPlaying: boolean = false;
  private _spm: number = 180;
  private _volume: number = 0.8;
  private beatCount: number = 0;
  private _onBeat: BeatCallback | null = null;

  // For firing haptics in real-time (not scheduled ahead)
  private nextHapticBeat: number = 0;
  private hapticTimerId: ReturnType<typeof setTimeout> | null = null;

  // Lookahead scheduler constants
  private readonly LOOKAHEAD_MS = 25;
  private readonly SCHEDULE_AHEAD_S = 0.1;

  get isPlaying(): boolean {
    return this._isPlaying;
  }

  set spm(value: number) {
    this._spm = value;
  }

  get spm(): number {
    return this._spm;
  }

  set volume(value: number) {
    this._volume = Math.max(0, Math.min(1, value));
  }

  get volume(): number {
    return this._volume;
  }

  set onBeat(callback: BeatCallback | null) {
    this._onBeat = callback;
  }

  start(): void {
    if (this._isPlaying) return;

    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }

    this._isPlaying = true;
    this.beatCount = 0;
    this.nextHapticBeat = 0;
    this.nextClickTime = this.audioContext.currentTime;
    this.scheduler();
    this.hapticScheduler();
  }

  stop(): void {
    this._isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.hapticTimerId !== null) {
      clearTimeout(this.hapticTimerId);
      this.hapticTimerId = null;
    }
  }

  destroy(): void {
    this.stop();
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }

  private scheduler(): void {
    if (!this._isPlaying || !this.audioContext) return;

    const currentTime = this.audioContext.currentTime;

    while (this.nextClickTime < currentTime + this.SCHEDULE_AHEAD_S) {
      const isAccent = this.beatCount % 4 === 0;
      this.scheduleClick(this.nextClickTime, isAccent);
      this.beatCount++;
      const secondsPerBeat = 60.0 / this._spm;
      this.nextClickTime += secondsPerBeat;
    }

    this.timerId = setTimeout(() => this.scheduler(), this.LOOKAHEAD_MS);
  }

  private hapticScheduler(): void {
    if (!this._isPlaying) return;

    // Fire haptic callback right now
    if (this._onBeat) {
      const isAccent = this.nextHapticBeat % 4 === 0;
      this._onBeat(isAccent);
    }
    this.nextHapticBeat++;

    const intervalMs = (60.0 / this._spm) * 1000;
    this.hapticTimerId = setTimeout(() => this.hapticScheduler(), intervalMs);
  }

  private scheduleClick(time: number, isAccent: boolean): void {
    if (!this.audioContext) return;

    if (isAccent) {
      this.scheduleAccent(time);
    } else {
      this.scheduleNormal(time);
    }
  }

  private scheduleNormal(time: number): void {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    oscillator.type = 'square';
    oscillator.frequency.value = NORMAL_FREQ;

    const gainNode = this.audioContext.createGain();
    gainNode.gain.setValueAtTime(this._volume * 0.25, time);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + CLICK_DURATION);

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.start(time);
    oscillator.stop(time + CLICK_DURATION);
  }

  private scheduleAccent(time: number): void {
    if (!this.audioContext) return;

    // Higher-pitched sine wave "ping" — distinct from the normal click
    const oscillator = this.audioContext.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = ACCENT_FREQ;

    const gainNode = this.audioContext.createGain();
    // Accent is louder than normal beats
    const accentVolume = Math.min(1, this._volume * 1.2);
    gainNode.gain.setValueAtTime(accentVolume, time);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + ACCENT_DURATION);

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.start(time);
    oscillator.stop(time + ACCENT_DURATION);
  }
}
