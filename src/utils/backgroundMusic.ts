/**
 * Dual-Track Cinematic & Bollywood Background Music Engine:
 * 1. 💖 HALKA HALKA (Rahat Fateh Ali Khan Feat. Ayushmann Khurrana - /halka_halka.mp3) - PRIMARY DEFAULT
 * 2. 🦸‍♂️ AVENGERS ENDGAME (Official Theme - /sssssssss.mp3)
 * 3. 📂 CUSTOM USER AUDIO (Upload/select any local audio file)
 */

export type MusicMode = 'halka' | 'avengers' | 'custom';

const TRACK_SOURCES: Record<'halka' | 'avengers', string[]> = {
  halka: [
    '/halka_halka.mp3',
    'halka_halka.mp3',
    '/HALKA_HALKA_Full_Audio_Song_Rahat_Fateh_Ali_Khan_Feat._Ayushmann_Khurrana_Amy_Jackson_T-Series_480P.mp3'
  ],
  avengers: [
    '/sssssssss.mp3',
    'sssssssss.mp3',
    'https://ia801503.us.archive.org/15/items/TheAvengersThemeSong_201904/The%20Avengers%20Theme%20Song.mp3'
  ]
};

class BackgroundMusicEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private currentMode: MusicMode = 'halka';
  private masterGain: GainNode | null = null;
  private volume = 0.8;
  private isMuted = false;
  private listeners: Array<() => void> = [];

  // HTML5 Audio Element for high-fidelity soundtrack playback
  private audioElement: HTMLAudioElement | null = null;
  private isAudioElementPlaying = false;
  private customAudioName = 'Halka Halka (Rahat Fateh Ali Khan)';
  private customAudioUrl = '';

  constructor() {
    if (typeof window !== 'undefined') {
      this.initAudioElement();
    }
  }

  private initAudioElement() {
    try {
      this.audioElement = new Audio();
      this.audioElement.crossOrigin = 'anonymous';
      this.audioElement.loop = true;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
      this.audioElement.src = TRACK_SOURCES.halka[0];

      this.audioElement.addEventListener('playing', () => {
        this.isAudioElementPlaying = true;
        this.notify();
      });

      this.audioElement.addEventListener('pause', () => {
        this.isAudioElementPlaying = false;
        this.notify();
      });

      this.audioElement.addEventListener('ended', () => {
        if (this.audioElement) {
          this.audioElement.currentTime = 0;
          this.audioElement.play().catch(() => {});
        }
      });

      // Fallback
      this.audioElement.addEventListener('error', () => {
        console.warn('Audio stream fallback check...');
        if (this.currentMode === 'halka' && this.audioElement) {
          this.audioElement.src = TRACK_SOURCES.halka[1] || TRACK_SOURCES.halka[0];
          if (this.isPlaying) {
            this.audioElement.play().catch(() => {});
          }
        }
      });
    } catch (e) {
      console.warn('HTML Audio Init notice:', e);
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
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
      isPlaying: this.isPlaying,
      currentMode: this.currentMode,
      volume: this.volume,
      isMuted: this.isMuted,
      customAudioName: this.customAudioName,
      isAudioElementPlaying: this.isAudioElementPlaying,
    };
  }

  public setMode(mode: MusicMode) {
    if (this.currentMode === mode) return;
    this.currentMode = mode;

    if (this.audioElement) {
      if (mode === 'halka') {
        this.customAudioName = 'Halka Halka (Rahat Fateh Ali Khan)';
        this.audioElement.src = TRACK_SOURCES.halka[0];
        if (this.isPlaying) {
          this.audioElement.play().catch(() => {});
        }
      } else if (mode === 'avengers') {
        this.customAudioName = 'Avengers Endgame (sssssssss.mp3)';
        this.audioElement.src = TRACK_SOURCES.avengers[0];
        if (this.isPlaying) {
          this.audioElement.play().catch(() => {});
        }
      } else if (mode === 'custom' && this.customAudioUrl) {
        this.audioElement.src = this.customAudioUrl;
        if (this.isPlaying) {
          this.audioElement.play().catch(() => {});
        }
      }
    }

    this.notify();
  }

  public loadCustomAudio(file: File) {
    const url = URL.createObjectURL(file);
    this.customAudioUrl = url;
    this.customAudioName = file.name;
    this.currentMode = 'custom';

    if (this.audioElement) {
      this.audioElement.src = url;
      this.audioElement.load();
      if (this.isPlaying) {
        this.audioElement.play().catch(() => {});
      } else {
        this.start();
      }
    }
    this.notify();
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
    this.notify();
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
    this.notify();
  }

  public async start() {
    this.initContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.isPlaying = true;

    // Start Audio Element (plays /halka_halka.mp3 or /sssssssss.mp3)
    if (this.audioElement) {
      if (!this.audioElement.src || this.audioElement.src.endsWith('/')) {
        this.audioElement.src = this.currentMode === 'avengers' ? TRACK_SOURCES.avengers[0] : TRACK_SOURCES.halka[0];
      }
      this.audioElement.play().then(() => {
        this.isAudioElementPlaying = true;
        this.notify();
      }).catch((e) => {
        console.log('Audio autoplay prevented, will start on next tap:', e);
        this.isAudioElementPlaying = false;
      });
    }

    this.notify();
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.audioElement) {
      this.audioElement.pause();
    }

    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }
}

// Singleton global background music engine
export const bgMusic = new BackgroundMusicEngine();
