import React from 'react';
import { Sparkles, Heart, Flower2, X, Crown, Shield, Smile, Star, PartyPopper, Award } from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FallingParticles } from './FallingParticles';
import confetti from 'canvas-confetti';

interface PoojaCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PoojaCelebrationModal: React.FC<PoojaCelebrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const triggerPoojaConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.4 },
      colors: ['#06b6d4', '#ec4899', '#f43f5e', '#a855f7', '#fbbf24', '#10b981', '#ffffff'],
    });
    playSuccessChime();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      {/* Falling Flowers & Neon Cyber Confetti */}
      <FallingParticles count={50} />

      <div className="relative w-full max-w-3xl bg-[#0b0c16] border-2 border-cyan-400/80 rounded-3xl p-5 sm:p-8 shadow-[0_0_80px_rgba(6,182,212,0.45)] font-sans z-30 my-auto max-h-[92vh] flex flex-col">
        
        {/* Cyber Neon Corner Accents */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-pink-400 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-cyan-400 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-pink-400 pointer-events-none" />

        {/* Close Button */}
        <button
          id="btn-pooja-modal-close"
          onClick={() => {
            playCyberBeep(400, 0.05);
            onClose();
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-cyan-500 hover:text-slate-950 transition-all z-40 border border-cyan-500/50 shadow-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center mb-5 flex-shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/70 text-cyan-300 text-xs font-mono-tech mb-2 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>EXCLUSIVE CYBER VAULT FOR POOJA</span>
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" />
          </div>

          <h2 className="font-orbitron text-2xl sm:text-3xl font-extrabold text-white tracking-wide flex items-center justify-center gap-2">
            <span>Special For</span>
            <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              Pooja (PJ)
            </span>
            <span className="text-2xl animate-bounce">🦾👑</span>
          </h2>
          <p className="font-mono-tech text-xs sm:text-sm text-cyan-200/80 mt-1">
            🌸 Dedicated with infinite respect, happiness & brotherly bond from Hitesh ✨
          </p>
        </div>

        {/* Big High-Energy Animated Hero Box */}
        <div className="mb-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-cyan-950/70 via-purple-950/50 to-pink-950/70 border-2 border-cyan-400/60 shadow-[0_0_40px_rgba(6,182,212,0.3)] text-center relative overflow-hidden flex-shrink-0">
          
          <div className="absolute -right-6 -bottom-6 text-7xl opacity-20 pointer-events-none select-none">
            🦾
          </div>
          <div className="absolute -left-6 -top-6 text-7xl opacity-20 pointer-events-none select-none">
            👑
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-950/80 border border-pink-500/50 text-pink-300 text-[11px] font-mono-tech mb-3">
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 animate-pulse" />
            <span>SUPPORT SYSTEM 100% SECURED</span>
          </div>

          {/* Glowing Animated Grand Text 1 */}
          <h1 className="font-orbitron text-2xl sm:text-4xl md:text-5xl font-black tracking-wider leading-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-pink-400 to-amber-300 drop-shadow-[0_0_30px_rgba(6,182,212,0.9)] animate-pulse">
            MY SUPPORTED SISTER POOJA 🦾👑
          </h1>

          {/* Animated Subtitle 2 */}
          <div className="mt-3 inline-block px-4 py-1.5 rounded-xl bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 border border-pink-400/50 shadow-[0_0_20px_rgba(236,72,153,0.35)]">
            <h3 className="font-orbitron text-lg sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 flex items-center justify-center gap-2">
              <Smile className="w-5 h-5 text-yellow-300 animate-bounce" />
              <span>SMILE EVERYTIME ✨😊</span>
              <Smile className="w-5 h-5 text-yellow-300 animate-bounce" />
            </h3>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-cyan-100 font-medium tracking-wide max-w-xl mx-auto italic">
            “Tu hamesha haste huye aur masti karte hi achhi lagti hai... choti choti baat pe muh mat fulaya kar! Hamesha smile karti reh meri Supported Sister! 🦾💖”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-cyan-900/60 border border-cyan-500/50 text-cyan-300 text-xs font-mono-tech flex items-center gap-1">
              <Crown className="w-3.5 h-3.5 text-yellow-400" /> #SupportedSister
            </span>
            <span className="px-3 py-1 rounded-full bg-pink-900/60 border border-pink-500/50 text-pink-300 text-xs font-mono-tech flex items-center gap-1">
              <Smile className="w-3.5 h-3.5 text-yellow-300" /> #SmileEverytime
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/50 text-purple-300 text-xs font-mono-tech flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-300" /> #GoodSisterPJ
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-500/50 text-emerald-300 text-xs font-mono-tech flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-emerald-400" /> #SupportLevelInfinite
            </span>
          </div>
        </div>

        {/* Scrollable Fun Features & Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-slate-200">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Sisterly Feature 1 */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-cyan-500/30 flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-cyan-300 font-orbitron text-xs font-bold">24/7 SUPPORT SISTER 🦾</h4>
                <p className="text-[12px] text-slate-300 mt-1 leading-relaxed">
                  Jab bhi zarurat ho "kya hua?" puch ke sahi salha dena aur full support me khade rehna!
                </p>
              </div>
            </div>

            {/* Sisterly Feature 2 */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-pink-500/30 flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-pink-950 text-pink-400 border border-pink-500/40">
                <Smile className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-pink-300 font-orbitron text-xs font-bold">NO SAD VIBES ALLOWED 🚫🥺</h4>
                <p className="text-[12px] text-slate-300 mt-1 leading-relaxed">
                  Sad face bilkul ban hai! Pooja sirf masti aur khilkhilati hui smile ke sath hi best lagti hai.
                </p>
              </div>
            </div>

            {/* Sisterly Feature 3 */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-purple-500/30 flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-purple-950 text-purple-400 border border-purple-500/40">
                <PartyPopper className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-purple-300 font-orbitron text-xs font-bold">BHABHI DANCE DUTY 💃🕺</h4>
                <p className="text-[12px] text-slate-300 mt-1 leading-relaxed">
                  Future me favorite bhabhi se milna bhi hai aur shaadi me full dance performance dena hai!
                </p>
              </div>
            </div>

            {/* Sisterly Feature 4 */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-amber-500/30 flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-amber-950 text-amber-400 border border-amber-500/40">
                <Heart className="w-5 h-5 text-amber-400 fill-amber-400" />
              </div>
              <div>
                <h4 className="text-amber-300 font-orbitron text-xs font-bold">UNBREAKABLE DOSTI 🤝♾️</h4>
                <p className="text-[12px] text-slate-300 mt-1 leading-relaxed">
                  Hamari dosti kabhi nahi tutegi. Hamesha aise hi special dost aur supported sister bane rehna!
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Live Confetti Trigger Button */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-pink-950/60 border border-cyan-400/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🎉</span>
              <div>
                <div className="text-sm font-bold text-white font-orbitron">POOJA SMILE SHOWER 💖</div>
                <div className="text-xs text-cyan-300 font-mono-tech">Trigger live digital flowers & party blasts</div>
              </div>
            </div>
            <button
              onClick={triggerPoojaConfetti}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-400 hover:to-pink-400 text-white font-orbitron font-bold text-xs tracking-wider shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all cursor-pointer flex items-center gap-2"
            >
              <Flower2 className="w-4 h-4 text-pink-200 animate-spin" />
              <span>SEND HAPPINESS ✨</span>
            </button>
          </div>

        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-cyan-900/50 flex items-center justify-between text-[11px] text-cyan-400/70 font-mono-tech flex-shrink-0">
          <span>IDENTITY: POOJA // ROLE: SUPPORTED SISTER 🦾</span>
          <span className="text-pink-400">ENCRYPTED & CHERISHED FOREVER ❤️</span>
        </div>

      </div>
    </div>
  );
};
