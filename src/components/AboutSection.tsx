import React, { useState } from 'react';
import { HITESH_INFO, FAVORITE_MOVIES, FAVORITE_GAMES, FAVORITE_SONGS } from '../data/profileData';
import { MovieItem, GameItem, SongItem } from '../types';
import {
  Film,
  Gamepad2,
  Music,
  UserCheck,
  X,
  Sparkles,
  Play,
  Pause,
  Disc3,
  Award,
  BookOpen,
  Volume2,
  Tv,
  Sword,
  Target,
  Car,
  ChevronRight,
  Flame,
  Radio,
} from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';

interface AboutSectionProps {
  onClose: () => void;
  onGoToFriends: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onClose, onGoToFriends }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'bio' | 'movies' | 'games' | 'music'>('all');
  const [playingSongId, setPlayingSongId] = useState<string | null>('s1');
  const [filterMovieCat, setFilterMovieCat] = useState<string>('all');

  const handleSongPlayToggle = (songId: string) => {
    if (playingSongId === songId) {
      setPlayingSongId(null);
      playCyberBeep(450, 0.08);
    } else {
      setPlayingSongId(songId);
      playCyberBeep(850, 0.1);
    }
  };

  const selectedSong = FAVORITE_SONGS.find((s) => s.id === playingSongId) || FAVORITE_SONGS[0];

  const filteredMovies =
    filterMovieCat === 'all'
      ? FAVORITE_MOVIES
      : FAVORITE_MOVIES.filter((m) => m.category.toLowerCase().includes(filterMovieCat.toLowerCase()));

  return (
    <section className="relative min-h-[calc(100vh-5rem)] py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Header Bar with Title & Close Button */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-900/60 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-cyan-500/10 border-l-4 border-cyan-500 text-cyan-300 font-mono-tech text-xs tracking-widest uppercase">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>BIO-DATA & ENTERTAINMENT DATABASE</span>
          </div>
          <h2 className="font-orbitron text-2xl sm:text-3xl font-black text-white mt-2">
            ABOUT <span className="text-cyan-400">HITESH</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick tab filter */}
          <div className="flex items-center gap-1 bg-[#0f172a] border border-cyan-900/60 p-1 rounded font-mono-tech text-xs">
            <button
              onClick={() => {
                playCyberBeep(600, 0.05);
                setActiveTab('all');
              }}
              className={`px-3 py-1 rounded transition-all ${
                activeTab === 'all' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]' : 'text-slate-300 hover:text-white'
              }`}
            >
              01_ALL
            </button>
            <button
              onClick={() => {
                playCyberBeep(600, 0.05);
                setActiveTab('movies');
              }}
              className={`px-3 py-1 rounded transition-all ${
                activeTab === 'movies' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]' : 'text-slate-300 hover:text-white'
              }`}
            >
              02_MOVIES
            </button>
            <button
              onClick={() => {
                playCyberBeep(600, 0.05);
                setActiveTab('games');
              }}
              className={`px-3 py-1 rounded transition-all ${
                activeTab === 'games' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]' : 'text-slate-300 hover:text-white'
              }`}
            >
              03_GAMES
            </button>
            <button
              onClick={() => {
                playCyberBeep(600, 0.05);
                setActiveTab('music');
              }}
              className={`px-3 py-1 rounded transition-all ${
                activeTab === 'music' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]' : 'text-slate-300 hover:text-white'
              }`}
            >
              04_MUSIC
            </button>
          </div>

          {/* Close / Return Button */}
          <button
            id="about-close-btn"
            onClick={() => {
              playCyberBeep(500, 0.08);
              onClose();
            }}
            className="p-1.5 rounded bg-red-950/40 border border-red-500/50 text-red-300 hover:bg-red-900/60 hover:text-white transition-all shadow-[0_0_12px_rgba(239,68,68,0.2)]"
            title="Close About View"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

        {/* 1. PERSONAL PROFILE / CORE IDENTITY BOX */}
        {(activeTab === 'all' || activeTab === 'bio') && (
          <div className="p-6 sm:p-7 rounded-lg bg-[#0f172a]/90 border border-cyan-900/60 border-l-4 border-l-cyan-500 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.1)] relative overflow-hidden">
            
            {/* Immersive Section Badge */}
            <div className="absolute -top-0.5 right-4 bg-cyan-500 text-slate-950 text-[10px] px-2 py-0.5 font-bold uppercase tracking-wider font-mono-tech rounded-b">
              IDENTITY_MATRIX
            </div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              {/* Left Identity Highlights */}
              <div className="space-y-3 md:border-r md:border-cyan-900/60 md:pr-6">
                <div className="inline-block px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-mono-tech text-xs uppercase border border-cyan-500/30">
                  CORE CANDIDATE DATA
                </div>
                <h3 className="font-orbitron text-2xl sm:text-3xl font-bold text-white">
                  {HITESH_INFO.name}
                </h3>
                <div className="flex items-center gap-2 text-cyan-400 font-semibold font-mono-tech text-sm">
                  <BookOpen className="w-4 h-4" />
                  <span>Class: {HITESH_INFO.education}</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {HITESH_INFO.bioSnippet}
                </p>
              </div>

              {/* Middle: Cyber Persona Roles */}
              <div className="space-y-3 md:border-r md:border-cyan-900/60 md:pr-6">
                <div className="text-xs font-mono-tech text-cyan-400 uppercase tracking-wider">
                  CYBER ARCHETYPES
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {HITESH_INFO.roles.map((role, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded bg-[#020617] border border-cyan-900/80 flex items-center gap-2 text-xs font-mono-tech text-slate-200"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Telemetry & Next Action */}
              <div className="space-y-3">
                <div className="text-xs font-mono-tech text-cyan-400 uppercase tracking-wider">
                  SYSTEM SECURITY PROFILE
                </div>
                <div className="space-y-1.5 font-mono-tech text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Neural Sync Rate:</span>
                    <span className="text-cyan-400 font-bold">{HITESH_INFO.neuralSync}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Power Reactor:</span>
                    <span className="text-emerald-400 font-bold">{HITESH_INFO.powerCore}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Security Rating:</span>
                    <span className="text-cyan-300 font-bold">{HITESH_INFO.securityLevel}</span>
                  </div>
                </div>

                <button
                  id="about-open-friends-btn"
                  onClick={onGoToFriends}
                  className="w-full mt-2 py-2.5 px-4 rounded bg-cyan-950/60 border border-cyan-500/50 hover:bg-cyan-900/80 text-cyan-300 hover:text-white font-orbitron font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                >
                  <span>[ VIEW_FRIENDS_DATABASE ]</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* 2. FAVORITE MOVIES SECTION */}
        {(activeTab === 'all' || activeTab === 'movies') && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-400">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-orbitron text-xl sm:text-2xl font-bold text-white">
                    FAVORITE MOVIES & SCI-FI
                  </h3>
                  <p className="text-xs font-mono-tech text-cyan-400/80">
                    Selected Cinema & Epic Fantasy Universe Collection
                  </p>
                </div>
              </div>

              {/* Category tags */}
              <div className="flex flex-wrap gap-1.5 text-xs font-mono-tech">
                {['all', 'Blockbuster', 'Sci-Fi', 'Thriller', 'Horror'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      playCyberBeep(650, 0.05);
                      setFilterMovieCat(cat);
                    }}
                    className={`px-2.5 py-1 rounded transition-all uppercase ${
                      filterMovieCat === cat
                        ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_8px_rgba(6,182,212,0.5)]'
                        : 'bg-[#0f172a] text-slate-400 border border-cyan-900/60 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Movies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMovies.map((movie) => (
                <div
                  key={movie.id}
                  className="p-5 rounded-lg bg-[#0f172a]/90 border border-cyan-900/60 hover:border-cyan-400/80 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">
                      {movie.category}
                    </span>
                    <span className="text-xs font-mono-tech font-bold text-yellow-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {movie.rating}
                    </span>
                  </div>

                  <h4 className="font-orbitron font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                    {movie.title}
                  </h4>

                  <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                    {movie.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-cyan-900/40 flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
                    <span className="text-cyan-400/80">STATUS: APPROVED BY HITESH</span>
                    <span className="text-emerald-400 font-bold">TOP TIER</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. FAVORITE GAMES SECTION */}
        {(activeTab === 'all' || activeTab === 'games') && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded bg-[#0f172a] border border-cyan-500/40 text-cyan-400">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-orbitron text-xl sm:text-2xl font-bold text-white">
                  FAVORITE GAMES BATTLEFIELD
                </h3>
                <p className="text-xs font-mono-tech text-cyan-400/80">
                  Combat Arenas, Open-World Heists & SSS-Rank Combos
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FAVORITE_GAMES.map((game) => (
                <div
                  key={game.id}
                  className="p-5 rounded-lg bg-[#0f172a]/90 border border-cyan-900/60 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {game.title.includes('GTA') ? (
                        <Car className="w-5 h-5" />
                      ) : game.title.includes('Call of Duty') ? (
                        <Target className="w-5 h-5" />
                      ) : (
                        <Sword className="w-5 h-5" />
                      )}
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-[#020617] text-cyan-300 border border-cyan-500/40">
                      {game.status}
                    </span>
                  </div>

                  <h4 className="font-orbitron font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                    {game.title}
                  </h4>

                  <div className="flex items-center gap-2 text-xs font-mono-tech text-cyan-400/90 my-2">
                    <span>{game.genre}</span>
                    <span>•</span>
                    <span>{game.platform}</span>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed mt-2">
                    {game.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-cyan-900/40 flex items-center justify-between text-xs font-mono-tech">
                    <span className="text-slate-400">Time Logged:</span>
                    <span className="text-emerald-400 font-bold">{game.hoursPlayed}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. FAVORITE SONGS & CYBER MUSIC PLAYER */}
        {(activeTab === 'all' || activeTab === 'music') && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded bg-[#0f172a] border border-cyan-500/40 text-cyan-400">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-orbitron text-xl sm:text-2xl font-bold text-white">
                  FAVORITE SONGS & CYBER TRACKS
                </h3>
                <p className="text-xs font-mono-tech text-cyan-400/80">
                  Desi Hip-Hop, Sufi Classics, Bass Anthems & Bollywood Melodies
                </p>
              </div>
            </div>

            {/* Active Song Cyber Player Bar */}
            <div className="p-5 rounded-lg bg-[#0f172a]/90 border border-cyan-500/60 shadow-[0_0_20px_rgba(6,182,212,0.15)] relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                
                {/* Left Track Info */}
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="relative w-12 h-12 rounded bg-[#020617] border border-cyan-400/50 flex items-center justify-center overflow-hidden">
                    <Disc3 className={`w-7 h-7 text-cyan-400 ${playingSongId ? 'animate-spin' : ''}`} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono-tech text-cyan-400 uppercase">
                        {playingSongId ? 'NOW STREAMING' : 'SELECTED TRACK'}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <h4 className="font-orbitron font-bold text-base sm:text-lg text-white">
                      {selectedSong.title}
                    </h4>
                    <p className="text-xs text-slate-300 font-mono-tech">
                      {selectedSong.artist} • <span className="text-cyan-300">{selectedSong.mood}</span>
                    </p>
                  </div>
                </div>

                {/* Animated Waveform Visualizer */}
                <div className="flex items-end gap-1 h-7 px-3 py-1 bg-[#020617] rounded border border-cyan-900/60">
                  {[40, 75, 100, 50, 90, 60, 80, 45, 95, 70, 85, 30, 90, 60, 80, 50].map((h, i) => (
                    <div
                      key={i}
                      style={{
                        height: playingSongId ? `${h}%` : '20%',
                        transition: 'height 0.2s ease-in-out',
                      }}
                      className="w-1 bg-gradient-to-t from-cyan-500 to-emerald-400 rounded-full"
                    />
                  ))}
                </div>

                {/* Play/Pause Simulator */}
                <button
                  onClick={() => handleSongPlayToggle(selectedSong.id)}
                  className="px-4 py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-orbitron font-bold text-xs flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] focus:outline-none"
                >
                  {playingSongId === selectedSong.id ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>PAUSE TRACK</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>PLAY TRACK</span>
                    </>
                  )}
                </button>
              </div>

              {/* Selected Song Lyric Snippet */}
              <div className="mt-3 pt-3 border-t border-cyan-900/50 text-center font-mono-tech text-xs text-cyan-200 italic">
                "{selectedSong.favoriteLine}"
              </div>
            </div>

            {/* Songs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FAVORITE_SONGS.map((song) => {
                const isCurrent = playingSongId === song.id;
                return (
                  <div
                    key={song.id}
                    onClick={() => handleSongPlayToggle(song.id)}
                    className={`p-4 rounded-lg border transition-all cursor-pointer group ${
                      isCurrent
                        ? 'bg-[#0f172a] border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                        : 'bg-[#0f172a]/70 border-cyan-900/60 hover:border-cyan-500/50 hover:bg-[#0f172a]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-mono-tech px-1.5 py-0.5 rounded bg-[#020617] text-cyan-400 border border-cyan-900/60">
                        {song.genre}
                      </span>
                      <button
                        className={`p-1.5 rounded transition-colors ${
                          isCurrent ? 'bg-cyan-500 text-slate-950' : 'bg-[#020617] text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950'
                        }`}
                      >
                        {isCurrent ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      </button>
                    </div>

                    <h5 className="font-orbitron font-bold text-sm text-white group-hover:text-cyan-300 transition-colors truncate">
                      {song.title}
                    </h5>
                    <p className="text-xs text-slate-400 font-mono-tech truncate mt-0.5">
                      {song.artist}
                    </p>

                    <p className="text-[11px] text-slate-300 italic mt-2 line-clamp-2">
                      {song.favoriteLine}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

    </section>
  );
};
