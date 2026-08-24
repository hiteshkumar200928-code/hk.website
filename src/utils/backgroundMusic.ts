/**
 * Background Music Engine (Disabled per user request)
 * No background songs will play.
 */

export type MusicMode = 'halka' | 'avengers' | 'custom';

class BackgroundMusicEngine {
  private isPlaying = false;
  private currentMode: MusicMode = 'halka';
  private volume = 0;
  private isMuted = true;
  private listeners: Array<() => void> = [];
  private customAudioName = 'None';

  constructor() {
    // Disabled - no audio playing
  }

  public subscribe(callback: () => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => cb());
  }

  public getState() {
    return {
      isPlaying: false,
      currentMode: this.currentMode,
      volume: 0,
      isMuted: true,
      customAudioName: 'Disabled',
      isAudioElementPlaying: false,
    };
  }

  public setMode(mode: MusicMode) {
    this.currentMode = mode;
    this.notify();
  }

  public loadCustomAudio(_file: File) {
    this.notify();
  }

  public setVolume(_val: number) {
    this.notify();
  }

  public toggleMute() {
    this.notify();
  }

  public async start() {
    this.isPlaying = false;
    this.notify();
  }

  public stop() {
    this.isPlaying = false;
    this.notify();
  }

  public togglePlay() {
    this.stop();
  }
}

// Singleton global background music engine
export const bgMusic = new BackgroundMusicEngine();
