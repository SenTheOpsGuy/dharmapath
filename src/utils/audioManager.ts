import type { MantraAudio } from '../types';
import mantrasData from '../data/mantras.json';

/**
 * Audio Manager class for handling audio playback
 */
export class AudioManager {
  private audio: HTMLAudioElement | null = null;
  private currentTrack: MantraAudio | null = null;
  private mantras: MantraAudio[] = mantrasData as MantraAudio[];
  private volume: number = 0.7;
  private onPlayCallback?: () => void;
  private onPauseCallback?: () => void;
  private onEndCallback?: () => void;
  private onTimeUpdateCallback?: (currentTime: number, duration: number) => void;

  constructor() {
    this.audio = new Audio();
    this.setupEventListeners();
  }

  /**
   * Set up audio element event listeners
   */
  private setupEventListeners(): void {
    if (!this.audio) return;

    this.audio.addEventListener('play', () => {
      this.onPlayCallback?.();
    });

    this.audio.addEventListener('pause', () => {
      this.onPauseCallback?.();
    });

    this.audio.addEventListener('ended', () => {
      this.onEndCallback?.();
    });

    this.audio.addEventListener('timeupdate', () => {
      if (this.audio) {
        this.onTimeUpdateCallback?.(this.audio.currentTime, this.audio.duration);
      }
    });

    this.audio.addEventListener('error', (e) => {
      console.error('Audio playback error:', e);
    });
  }

  /**
   * Load and play audio by mantra ID
   */
  async play(mantraId: string): Promise<void> {
    const mantra = this.mantras.find(m => m.id === mantraId);
    if (!mantra) {
      console.error('Mantra not found:', mantraId);
      return;
    }

    if (this.audio && this.currentTrack?.id === mantraId) {
      // Resume if paused
      await this.audio.play();
      return;
    }

    // Load new track
    await this.load(mantra);
    if (this.audio) {
      await this.audio.play();
    }
  }

  /**
   * Load audio track
   */
  private async load(mantra: MantraAudio): Promise<void> {
    if (!this.audio) return;

    this.currentTrack = mantra;
    this.audio.src = mantra.url;
    this.audio.volume = this.volume;

    return new Promise((resolve, reject) => {
      if (!this.audio) return reject(new Error('Audio element not initialized'));

      this.audio.addEventListener('loadeddata', () => resolve(), { once: true });
      this.audio.addEventListener('error', reject, { once: true });
      this.audio.load();
    });
  }

  /**
   * Pause audio playback
   */
  pause(): void {
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
  }

  /**
   * Stop audio playback and reset
   */
  stop(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.currentTrack = null;
  }

  /**
   * Set volume (0-1)
   */
  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.audio) {
      this.audio.volume = this.volume;
    }
  }

  /**
   * Get current volume
   */
  getVolume(): number {
    return this.volume;
  }

  /**
   * Seek to specific time
   */
  seek(time: number): void {
    if (this.audio) {
      this.audio.currentTime = time;
    }
  }

  /**
   * Get current playback time
   */
  getCurrentTime(): number {
    return this.audio?.currentTime || 0;
  }

  /**
   * Get total duration
   */
  getDuration(): number {
    return this.audio?.duration || 0;
  }

  /**
   * Check if audio is playing
   */
  isPlaying(): boolean {
    return this.audio ? !this.audio.paused : false;
  }

  /**
   * Get current track info
   */
  getCurrentTrack(): MantraAudio | null {
    return this.currentTrack;
  }

  /**
   * Get mantra by ID
   */
  getMantraById(id: string): MantraAudio | undefined {
    return this.mantras.find(m => m.id === id);
  }

  /**
   * Get all mantras
   */
  getAllMantras(): MantraAudio[] {
    return this.mantras;
  }

  /**
   * Set play callback
   */
  onPlay(callback: () => void): void {
    this.onPlayCallback = callback;
  }

  /**
   * Set pause callback
   */
  onPause(callback: () => void): void {
    this.onPauseCallback = callback;
  }

  /**
   * Set end callback
   */
  onEnd(callback: () => void): void {
    this.onEndCallback = callback;
  }

  /**
   * Set time update callback
   */
  onTimeUpdate(callback: (currentTime: number, duration: number) => void): void {
    this.onTimeUpdateCallback = callback;
  }

  /**
   * Toggle play/pause
   */
  toggle(): void {
    if (this.isPlaying()) {
      this.pause();
    } else if (this.currentTrack) {
      this.play(this.currentTrack.id);
    }
  }

  /**
   * Preload audio for better performance
   */
  async preload(mantraId: string): Promise<void> {
    const mantra = this.mantras.find(m => m.id === mantraId);
    if (!mantra) return;

    const preloadAudio = new Audio();
    preloadAudio.src = mantra.url;
    preloadAudio.load();
  }

  /**
   * Cleanup resources
   */
  destroy(): void {
    this.stop();
    if (this.audio) {
      this.audio.src = '';
      this.audio = null;
    }
    this.currentTrack = null;
  }
}

// Singleton instance
let audioManagerInstance: AudioManager | null = null;

/**
 * Get singleton audio manager instance
 */
export function getAudioManager(): AudioManager {
  if (!audioManagerInstance) {
    audioManagerInstance = new AudioManager();
  }
  return audioManagerInstance;
}

/**
 * Play audio by ID (convenience function)
 */
export async function playAudio(mantraId: string): Promise<void> {
  const manager = getAudioManager();
  await manager.play(mantraId);
}

/**
 * Pause current audio (convenience function)
 */
export function pauseAudio(): void {
  const manager = getAudioManager();
  manager.pause();
}

/**
 * Stop current audio (convenience function)
 */
export function stopAudio(): void {
  const manager = getAudioManager();
  manager.stop();
}
