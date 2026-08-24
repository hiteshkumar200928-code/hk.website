import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Shield,
  Heart,
  ChevronUp,
  ChevronDown,
  Flame,
  Music2,
  Upload,
  Disc3,
  Radio,
  X,
} from 'lucide-react';
import { bgMusic, MusicMode } from '../utils/backgroundMusic';
import { playCyberBeep } from '../utils/audioSynth';

interface AudioPlayerWidgetProps {
  activeTab: string;
}

export const AudioPlayerWidget: React.FC<AudioPlayerWidgetProps> = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMode, setCurrentMode] = useState<MusicMode>('halka');
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [customAudioName, setCustomAudioName] = useState('Halka Halka (Rahat Fateh Ali Khan)');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClosed, setIsClosed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync state from bgMusic engine
  useEffect(() => {
    const unsubscribe = bgMusic.subscribe(() => {
      const state = bgMusic.getState();
      setIsPlaying(state.isPlaying);
      setCurrentMode(state.currentMode as MusicMode);
      setIsMuted(state.isMuted);
      setVolume(state.volume);
      setCustomAudioName(state.customAudioName);
    });

    const state = bgMusic.getState();
    setIsPlaying(state.isPlaying);
    setCurrentMode(state.currentMode as MusicMode);
    setIsMuted(state.isMuted);
    setVolume(state.volume);
    setCustomAudioName(state.customAudioName);

    return () => unsubscribe();
  }, []);

  // First interaction auto-start audio on click anywhere
  useEffect(() => {
    const handleFirstClick = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        bgMusic.start();
      }
    };

    window.addEventListener('click', handleFirstClick, { once: true });
    window.addEventListener('keydown', handleFirstClick, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstClick);
      window.removeEventListener('keydown', handleFirstClick);
    };
  }, [hasInteracted]);

  const handleTogglePlay = () => {
    playCyberBeep(600, 0.04);
    bgMusic.togglePlay();
  };

  const handleToggleMute = () => {
    playCyberBeep(500, 0.04);
    bgMusic.toggleMute();
  };

  const handleModeChange = (mode: MusicMode) => {
    playCyberBeep(700, 0.05);
    bgMusic.setMode(mode);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      playCyberBeep(850, 0.08);
      bgMusic.loadCustomAudio(file);
    }
  };

  if (isClosed) {
    return (
      <div className="fixed bottom-4 right-4 z-40 font-sans">
        <button
          id="btn-reopen-music-player"
          onClick={() => {
            playCyberBeep(600, 0.04);
            setIsClosed(false);
          }}
          className={`p-3 rounded-full border shadow-lg flex items-center justify-center transition-all hover:scale-110 cursor-pointer ${
            isPlaying
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 border-rose-300 text-white shadow-[0_0_20px_rgba(244,63,94,0.6)] animate-pulse'
              : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:text-white'
          }`}
          title="Open Music Player"
        >
          <Music2 className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 font-sans">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="audio/*"
        className="hidden"
      />

      <div
        className={`relative transition-all duration-300 rounded-2xl border ${
          currentMode === 'halka'
            ? 'bg-[#150a14]/95 border-rose-500/70 shadow-[0_0_30px_rgba(244,63,94,0.45)]'
            : currentMode === 'avengers'
            ? 'bg-[#0b0714]/95 border-amber-500/70 shadow-[0_0_30px_rgba(245,158,11,0.45)]'
            : 'bg-[#0d1117]/95 border-emerald-500/70 shadow-[0_0_30px_rgba(16,185,129,0.45)]'
        } backdrop-blur-md p-3 text-slate-100 flex flex-col`}
      >
        {/* Top Mini Bar */}
        <div className="flex items-center gap-2.5">
          {/* Main Play / Pause Disc Button */}
          <button
            id="btn-bgmusic-toggle-play"
            onClick={handleTogglePlay}
            className={`p-2.5 rounded-xl transition-all flex items-center justify-center cursor-pointer ${
              isPlaying
                ? currentMode === 'halka'
                  ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-slate-950 font-bold shadow-[0_0_20px_rgba(244,63,94,0.75)] animate-pulse'
                  : currentMode === 'avengers'
                  ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.7)] animate-pulse'
                  : 'bg-gradient-to-r from-emerald-400 to-teal-600 text-slate-950 font-bold shadow-[0_0_20px_rgba(16,185,129,0.7)] animate-pulse'
                : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
            }`}
            title={isPlaying ? 'Pause Music' : 'Play Music'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-slate-950" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Equalizer Wave / Mode Display */}
          <div
            className="flex-1 cursor-pointer select-none min-w-[170px]"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-tech tracking-wider uppercase font-bold text-slate-200 flex items-center gap-1.5 truncate max-w-[190px]">
                {currentMode === 'halka' ? (
                  <>
                    <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 shrink-0 animate-pulse" />
                    <span className="truncate text-rose-300 font-semibold">HALKA HALKA</span>
                  </>
                ) : currentMode === 'avengers' ? (
                  <>
                    <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate text-amber-300 font-semibold">AVENGERS THEME</span>
                  </>
                ) : (
                  <>
                    <Disc3 className="w-3.5 h-3.5 text-emerald-400 shrink-0 animate-spin" />
                    <span className="truncate text-emerald-300">
                      {customAudioName || 'CUSTOM TRACK'}
                    </span>
                  </>
                )}
              </span>

              {isPlaying && (
                <span
                  className={`w-1.5 h-1.5 rounded-full animate-ping shrink-0 ${
                    currentMode === 'halka'
                      ? 'bg-rose-400'
                      : currentMode === 'avengers'
                      ? 'bg-amber-400'
                      : 'bg-emerald-400'
                  }`}
                />
              )}
            </div>

            {/* Live Audio Visualizer Bars */}
            <div className="flex items-end gap-1 h-3 mt-1">
              {[85, 100, 60, 95, 75, 100, 65, 90, 50, 85, 95, 70].map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all ${
                    currentMode === 'halka'
                      ? 'bg-gradient-to-t from-rose-500 via-pink-400 to-amber-300'
                    : currentMode === 'avengers'
                    ? 'bg-gradient-to-t from-amber-500 to-rose-400'
                    : 'bg-gradient-to-t from-emerald-500 to-teal-300'
                  }`}
                  style={{
                    height: isPlaying && !isMuted ? `${(h * ((i % 4) + 1)) % 100}%` : '20%',
                    animationDuration: `${0.35 + (i % 4) * 0.12}s`,
                    animationIterationCount: 'infinite',
                    animationName: isPlaying && !isMuted ? 'pulse' : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Mute Button */}
          <button
            id="btn-bgmusic-toggle-mute"
            onClick={handleToggleMute}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer border border-slate-700"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-pink-300" />
            )}
          </button>

          {/* Expand / Collapse Settings */}
          <button
            id="btn-bgmusic-expand"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Music Settings"
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>

          {/* Close / Hide Button */}
          <button
            id="btn-bgmusic-close"
            onClick={() => {
              playCyberBeep(400, 0.05);
              setIsClosed(true);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 transition-all cursor-pointer"
            title="Hide Player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Expanded Controller Panel */}
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-3 animate-in fade-in">
            {/* Soundtrack Mode Selector */}
            <div>
              <span className="text-[10px] font-mono-tech text-slate-400 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
                <span>SELECT TRACK:</span>
                <Radio className="w-3 h-3 text-rose-400 animate-pulse" />
              </span>
              <div className="grid grid-cols-2 gap-2">
                {/* Track 1: Halka Halka */}
                <button
                  id="btn-switch-halka"
                  onClick={() => handleModeChange('halka')}
                  className={`px-2.5 py-2.5 rounded-xl text-xs font-mono-tech flex flex-col items-start gap-0.5 transition-all cursor-pointer ${
                    currentMode === 'halka'
                      ? 'bg-rose-950/90 border-2 border-rose-500 text-rose-200 font-bold shadow-[0_0_18px_rgba(244,63,94,0.5)]'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-rose-300 font-semibold">
                    <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                    <span>Halka Halka</span>
                  </div>
                  <span className="text-[9px] text-rose-300/70 truncate w-full">Rahat Fateh Ali Khan</span>
                </button>

                {/* Track 2: Avengers (sssssssss.mp3) */}
                <button
                  id="btn-switch-avengers"
                  onClick={() => handleModeChange('avengers')}
                  className={`px-2.5 py-2.5 rounded-xl text-xs font-mono-tech flex flex-col items-start gap-0.5 transition-all cursor-pointer ${
                    currentMode === 'avengers'
                      ? 'bg-amber-950/90 border-2 border-amber-400 text-amber-200 font-bold shadow-[0_0_18px_rgba(245,158,11,0.5)]'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                    <Shield className="w-3.5 h-3.5 text-amber-400" />
                    <span>Avengers Theme</span>
                  </div>
                  <span className="text-[9px] text-amber-300/70 truncate w-full">sssssssss.mp3</span>
                </button>
              </div>
            </div>

            {/* Custom File Upload Option */}
            <div>
              <button
                id="btn-upload-custom-audio"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-mono-tech bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-emerald-300 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-emerald-400" />
                <span>Upload Another Audio File (.mp3)</span>
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-tech text-slate-400">VOL</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  if (isMuted) bgMusic.toggleMute();
                  bgMusic.setVolume(parseFloat(e.target.value));
                }}
                className="w-full accent-rose-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <span className="text-[10px] font-mono-tech text-slate-300 w-7 text-right">
                {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>

            <div className="text-[10px] font-mono-tech text-rose-200 text-center flex items-center justify-center gap-1.5 bg-rose-950/40 py-1.5 rounded-lg border border-rose-500/20">
              <Music2 className="w-3.5 h-3.5 text-rose-400 animate-spin" />
              <span>
                {currentMode === 'halka'
                  ? '🎵 Currently Playing: Halka Halka Song (Full Audio)'
                  : currentMode === 'avengers'
                  ? '🦸‍♂️ Playing: Avengers Endgame Theme (sssssssss.mp3)'
                  : `📂 Playing Custom: ${customAudioName}`}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
