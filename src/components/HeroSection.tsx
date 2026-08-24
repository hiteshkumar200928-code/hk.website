import React, { useState, useRef } from 'react';
import { HITESH_INFO } from '../data/profileData';
import { Play, Shield, Crosshair, ArrowRight, Eye, Upload } from 'lucide-react';
import { playLaserScanSound, playHologramOpenSound, playCyberBeep } from '../utils/audioSynth';
import hiteshExactPhoto from '../assets/images/hitesh.png';

interface HeroSectionProps {
  onEnterProfile: () => void;
  onOpenFriends: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onEnterProfile,
  onOpenFriends,
}) => {
  const [activePhoto, setActivePhoto] = useState<string>(hiteshExactPhoto);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string>('IDENTITY VERIFIED: HITESH (CLASS 12TH)');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleTriggerScan = () => {
    playLaserScanSound();
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult('BIOMETRIC SYNC: 100% OPERATIONAL');
      playCyberBeep(920, 0.12);
    }, 2200);
  };

  const handleEnterClick = () => {
    playHologramOpenSound();
    onEnterProfile();
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setActivePhoto(event.target.result as string);
          playCyberBeep(1100, 0.15);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Ambient Cyber Grid Highlights */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* Left Column: Futuristic Headings, Role Tags, CTAs */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          {/* Cyber Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border-l-4 border-cyan-500 text-cyan-300 text-xs font-mono-tech uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>{HITESH_INFO.status}</span>
            <span className="text-cyan-500/50">|</span>
            <span className="text-[10px] text-cyan-400/80">GRID_NODE_ACTIVE</span>
          </div>

          {/* Main Headings exactly as requested */}
          <div className="space-y-2">
            <p className="text-xs sm:text-sm md:text-base font-mono-tech tracking-[0.3em] text-cyan-400 uppercase font-semibold">
              {HITESH_INFO.digitalTitle}
            </p>
            
            <h1 className="font-orbitron text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-400 drop-shadow-[0_0_30px_rgba(6,182,212,0.4)]">
              {HITESH_INFO.name}
            </h1>

            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
              <span className="h-[2px] w-12 bg-cyan-500 hidden sm:inline-block" />
              <h2 className="font-orbitron text-xl sm:text-2xl md:text-3xl font-bold tracking-widest text-cyan-300">
                {HITESH_INFO.subheading}
              </h2>
            </div>
          </div>

          {/* Subheading Roles Tagline */}
          <div className="p-4 rounded-lg bg-[#0f172a]/90 border border-cyan-900/60 border-l-4 border-l-cyan-500 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.1)]">
            <p className="font-orbitron font-semibold text-base sm:text-lg md:text-xl text-slate-100 tracking-wide">
              {HITESH_INFO.roles.join(' • ')}
            </p>
            <p className="font-mono-tech text-xs sm:text-sm text-cyan-400/80 mt-1">
              Class: <span className="text-white font-bold">{HITESH_INFO.education}</span> | Security ID: <span className="text-cyan-300 font-bold">#CYBER-7789</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            {/* Primary ENTER PROFILE Button */}
            <button
              id="hero-enter-profile-btn"
              onClick={handleEnterClick}
              className="w-full sm:w-auto relative group overflow-hidden px-8 py-3.5 rounded bg-cyan-500 text-slate-950 font-orbitron font-bold text-sm tracking-wider hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.7)] transition-all focus:outline-none"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <Play className="w-4 h-4 fill-slate-950" />
                <span>[ ENTER_PROFILE_TERMINAL ]</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            {/* Friends Vault Quick Trigger */}
            <button
              id="hero-friends-btn"
              onClick={() => {
                playCyberBeep(750, 0.08);
                onOpenFriends();
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded bg-[#0f172a]/90 border border-cyan-500/40 text-cyan-300 font-orbitron font-semibold text-xs tracking-wider hover:bg-slate-800 hover:border-cyan-300 hover:text-white transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] flex items-center justify-center gap-2 focus:outline-none"
            >
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>[ FRIENDS_DATABASE ]</span>
            </button>
          </div>

          {/* Quick HUD Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 pt-3 font-mono-tech">
            <div className="p-3 rounded bg-[#0f172a]/80 border border-cyan-900/60 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500" />
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Neural Sync</div>
              <div className="text-cyan-300 font-bold text-base mt-0.5">{HITESH_INFO.neuralSync}</div>
            </div>
            <div className="p-3 rounded bg-[#0f172a]/80 border border-cyan-900/60 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500" />
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Power Core</div>
              <div className="text-emerald-400 font-bold text-base mt-0.5">{HITESH_INFO.powerCore}</div>
            </div>
            <div className="p-3 rounded bg-[#0f172a]/80 border border-cyan-900/60 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500" />
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Cyber Defense</div>
              <div className="text-purple-300 font-bold text-base mt-0.5">ACTIVE-SHIELD</div>
            </div>
          </div>

        </div>

        {/* Right Column: Holographic Robotic Portrait Frame */}
        <div className="lg:col-span-5 flex flex-col items-center">
          
          <div className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] p-3 rounded-lg bg-gradient-to-b from-[#0f172a] via-[#020617] to-[#0f172a] border border-cyan-500/70 shadow-[0_0_30px_rgba(6,182,212,0.25)] cyber-card-clip group">
            
            {/* Sci-Fi Corner Markers */}
            <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-cyan-400" />

            {/* HUD Status Header on top of photo */}
            <div className="absolute top-4 left-5 right-5 z-20 flex items-center justify-between font-mono-tech text-[10px] text-cyan-300 bg-[#020617]/90 px-3 py-1 rounded border border-cyan-500/40">
              <span className="flex items-center gap-1.5">
                <Crosshair className="w-3 h-3 text-cyan-400 animate-spin" />
                <span>SUBJECT: HITESH</span>
              </span>
              <span className="text-cyan-400 font-bold">12TH COMMERCE</span>
            </div>

            {/* Photo Container */}
            <div className="relative w-full h-full rounded overflow-hidden bg-[#020617] flex items-center justify-center">
              
              <img
                src={activePhoto}
                alt="Hitesh Futuristic Digital Identity Portrait"
                className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Holographic Cyan Tint & Grid Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-cyan-950/20 pointer-events-none" />

              {/* Continuous Laser Scanner Line */}
              <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] animate-cyber-scan pointer-events-none" />

              {/* Interactive Biometric Scanning overlay when triggered */}
              {isScanning && (
                <div className="absolute inset-0 bg-[#020617]/85 backdrop-blur-xs flex flex-col items-center justify-center z-30 font-mono-tech text-cyan-300 space-y-3">
                  <div className="relative w-16 h-16 border-2 border-cyan-400 rounded-full flex items-center justify-center animate-ping">
                    <Crosshair className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div className="text-xs tracking-widest text-center px-4">
                    SCANNING BIOMETRIC SIGNATURE...
                    <div className="w-32 h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden mx-auto">
                      <div className="h-full bg-cyan-400 animate-pulse w-full" />
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Biometric Target Tag */}
              <div className="absolute bottom-3 left-3 right-3 z-20 bg-[#020617]/90 backdrop-blur-md p-2.5 rounded border border-cyan-500/40 font-mono-tech text-xs text-slate-200">
                <div className="flex items-center justify-between text-[10px] text-cyan-400 pb-1">
                  <span>BIO-AUTH: CONFIRMED</span>
                  <span className="text-emerald-400">STATUS: ONLINE</span>
                </div>
                <p className="text-[10px] text-slate-300 truncate">
                  {scanResult}
                </p>
              </div>

            </div>

          </div>

          {/* Photo Controls: Scan Trigger & Photo Upload */}
          <div className="w-full max-w-sm sm:max-w-md flex items-center justify-between gap-2 mt-4">
            <button
              id="hero-scan-btn"
              onClick={handleTriggerScan}
              disabled={isScanning}
              className="flex-1 py-2 px-3 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:text-white hover:bg-cyan-900/60 font-mono-tech text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)] focus:outline-none"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isScanning ? 'SCANNING...' : 'BIOMETRIC SCAN'}</span>
            </button>

            <button
              id="hero-upload-btn"
              onClick={() => fileInputRef.current?.click()}
              className="py-2 px-3 rounded bg-[#0f172a] border border-cyan-900/80 text-cyan-300 hover:text-white hover:border-cyan-400 font-mono-tech text-xs flex items-center justify-center gap-1.5 transition-all focus:outline-none"
              title="Upload custom photo or real selfie"
            >
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              <span>CUSTOM PHOTO</span>
            </button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handlePhotoUpload}
              accept="image/*"
              className="hidden"
            />
          </div>

        </div>

      </div>

    </section>
  );
};
