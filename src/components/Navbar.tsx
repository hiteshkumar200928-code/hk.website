import React, { useState, useEffect } from 'react';
import { ActiveTab } from '../types';
import { Shield, Volume2, VolumeX, Cpu, Users, User, Home, Activity } from 'lucide-react';
import { playCyberBeep, isSoundEnabled, setSoundEnabled } from '../utils/audioSynth';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  friendsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, friendsCount }) => {
  const [soundOn, setSoundOn] = useState(true);
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    const newState = !soundOn;
    setSoundOn(newState);
    setSoundEnabled(newState);
    if (newState) {
      playCyberBeep(700, 0.1);
    }
  };

  const handleNavClick = (tab: ActiveTab) => {
    playCyberBeep(tab === activeTab ? 500 : 900, 0.08);
    setActiveTab(tab);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyan-900/60 bg-[#020617]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Robotic Identity Badge */}
          <button
            id="nav-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 border border-cyan-500/80 bg-cyan-950/40 rotate-45 flex items-center justify-center group-hover:border-cyan-400 group-hover:bg-cyan-500/20 transition-all">
              <Cpu className="w-4 h-4 text-cyan-400 -rotate-45 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-orbitron font-bold text-base sm:text-lg tracking-wider text-white group-hover:text-cyan-300 transition-colors">
                  HITESH
                </span>
                <span className="text-[9px] uppercase font-mono-tech px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/40">
                  v2.8 OS
                </span>
              </div>
              <p className="text-[10px] font-mono-tech text-cyan-400/70 tracking-widest uppercase">
                DIGITAL IDENTITY HUD
              </p>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-[#0f172a]/90 border border-cyan-900/60">
            <button
              id="nav-tab-home"
              onClick={() => handleNavClick('home')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded text-xs font-semibold tracking-wider font-mono-tech transition-all ${
                activeTab === 'home'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-800/60'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>01_HOME</span>
            </button>

            <button
              id="nav-tab-about"
              onClick={() => handleNavClick('about')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded text-xs font-semibold tracking-wider font-mono-tech transition-all ${
                activeTab === 'about'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-800/60'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>02_ABOUT</span>
            </button>

            <button
              id="nav-tab-friends"
              onClick={() => handleNavClick('friends')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded text-xs font-semibold tracking-wider font-mono-tech transition-all relative ${
                activeTab === 'friends'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-800/60'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>03_FRIENDS</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono-tech ${
                activeTab === 'friends' ? 'bg-slate-950 text-cyan-300' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              }`}>
                {friendsCount}
              </span>
            </button>

            <button
              id="nav-tab-admin"
              onClick={() => handleNavClick('admin')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded text-xs font-semibold tracking-wider font-mono-tech transition-all ${
                activeTab === 'admin'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.6)]'
                  : 'text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10 border border-amber-500/30'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>04_ADMIN</span>
            </button>
          </nav>

          {/* Right HUD Controls: Status, Live Clock, SFX Toggle */}
          <div className="flex items-center gap-2.5">
            {/* Live Clock & Latency */}
            <div className="hidden lg:flex flex-col items-end font-mono-tech text-xs text-cyan-400/90 border-r border-cyan-900/60 pr-3">
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>SYNC: {timeString || '00:00:00'}</span>
              </div>
              <span className="text-[10px] text-slate-400">LATENCY: 0.04ms</span>
            </div>

            {/* Audio SFX Toggle */}
            <button
              id="audio-toggle-btn"
              onClick={toggleAudio}
              title={soundOn ? 'Mute Cyber Audio' : 'Enable Cyber Audio'}
              className="p-2 rounded bg-[#0f172a] border border-cyan-500/40 text-cyan-400 hover:text-white hover:border-cyan-300 transition-all hover:shadow-[0_0_10px_rgba(6,182,212,0.3)] focus:outline-none"
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            {/* Security Clearance Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-500/40 text-cyan-300 text-xs font-mono-tech">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>SEC_ALPHA</span>
            </div>
          </div>

        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-cyan-900/60 font-mono-tech text-xs">
          <button
            onClick={() => handleNavClick('home')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded ${
              activeTab === 'home' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>HOME</span>
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded ${
              activeTab === 'about' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>ABOUT</span>
          </button>
          <button
            onClick={() => handleNavClick('friends')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded ${
              activeTab === 'friends' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>FRIENDS</span>
          </button>
          <button
            onClick={() => handleNavClick('admin')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded ${
              activeTab === 'admin'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-amber-400 border border-amber-500/30'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>ADMIN</span>
          </button>
        </div>

      </div>
    </header>
  );
};
