import React from 'react';
import { Sparkles, Heart, Flower2, X, Crown, Shield, Smile, Star, Citrus } from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FallingParticles } from './FallingParticles';
import confetti from 'canvas-confetti';

interface AnjuCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AnjuCelebrationModal: React.FC<AnjuCelebrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const triggerAnjuConfetti = () => {
    confetti({
      particleCount: 75,
      spread: 100,
      origin: { y: 0.4 },
      colors: ['#facc15', '#ec4899', '#f43f5e', '#38bdf8', '#a855f7', '#fbbf24', '#ffffff'],
    });
    playSuccessChime();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      {/* Falling Flowers & Lemon Sparkles */}
      <FallingParticles count={50} />

      <div className="relative w-full max-w-3xl bg-[#0b0c16] border-2 border-yellow-400/80 rounded-3xl p-5 sm:p-8 shadow-[0_0_75px_rgba(250,204,21,0.4)] font-sans z-30 my-auto max-h-[92vh] flex flex-col">
        
        {/* Cyber Neon Accents */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-yellow-400 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-yellow-400 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-yellow-400 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-yellow-400 pointer-events-none" />

        {/* Close Button */}
        <button
          id="btn-anju-modal-close"
          onClick={() => {
            playCyberBeep(400, 0.05);
            onClose();
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-yellow-500 hover:text-slate-950 transition-all z-40 border border-yellow-500/50 shadow-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center mb-6 flex-shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-950/80 border border-yellow-400/70 text-yellow-300 text-xs font-mono-tech mb-2 shadow-[0_0_20px_rgba(250,204,21,0.3)]">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-spin" />
            <span>EXCLUSIVE SPECIAL VAULT FOR KHATTACHWAL</span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-spin" />
          </div>

          <h2 className="font-orbitron text-2xl sm:text-3xl font-extrabold text-white tracking-wide flex items-center justify-center gap-2">
            <span>Special For</span>
            <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-rose-400 bg-clip-text text-transparent">
              Anjali (Khattacwal)
            </span>
            <span className="text-2xl animate-bounce">🍋</span>
          </h2>
          <p className="font-mono-tech text-xs sm:text-sm text-yellow-200/80 mt-1">
            🌸 Dedicated with love & sisterly bond from brother Hitesh ✨
          </p>
        </div>

        {/* Big High-Energy Animated Hero Box */}
        <div className="mb-6 p-6 rounded-2xl bg-gradient-to-br from-yellow-950/60 via-purple-950/40 to-pink-950/60 border-2 border-yellow-400/60 shadow-[0_0_35px_rgba(250,204,21,0.25)] text-center relative overflow-hidden flex-shrink-0">
          
          <div className="absolute -right-6 -bottom-6 text-7xl opacity-20 pointer-events-none select-none">
            🍋
          </div>
          <div className="absolute -left-6 -top-6 text-7xl opacity-20 pointer-events-none select-none">
            🌸
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-950/80 border border-pink-500/50 text-pink-300 text-[11px] font-mono-tech mb-3">
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 animate-pulse" />
            <span>SISTER POWER 100% UNLOCKED</span>
          </div>

          {/* Glowing Animated Grand Text */}
          <h1 className="font-orbitron text-3xl sm:text-4xl md:text-5xl font-black tracking-wider leading-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-amber-200 drop-shadow-[0_0_25px_rgba(250,204,21,0.8)] animate-pulse">
            YOU MY CUTE SISTER 💖
          </h1>

          <p className="mt-3 text-sm sm:text-base text-yellow-100 font-medium tracking-wide max-w-xl mx-auto italic">
            “Tu ek achhi female friend aur good sister hai, cute friend bhi... gold hai tu! 🌸✨ Stay smiling always khattacwal!”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-yellow-900/60 border border-yellow-500/50 text-yellow-300 text-xs font-mono-tech">
              #CuteSister 🌸
            </span>
            <span className="px-3 py-1 rounded-full bg-pink-900/60 border border-pink-500/50 text-pink-300 text-xs font-mono-tech">
              #KhattacwalSpecial 🍋
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/50 text-purple-300 text-xs font-mono-tech">
              #SambharAnju 🍛
            </span>
            <span className="px-3 py-1 rounded-full bg-cyan-900/60 border border-cyan-500/50 text-cyan-300 text-xs font-mono-tech">
              #SisterPromise2026 🤝
            </span>
          </div>
        </div>

        {/* Scrollable Cute Notes Container */}
        <div className="flex-1 overflow-y-auto pr-1 sm:pr-2 space-y-4 custom-scrollbar">
          
          {/* Card 1: Cute Sister Identity */}
          <div className="p-5 rounded-2xl bg-[#141528] border border-yellow-400/40 hover:border-yellow-300 transition-all shadow-[0_0_20px_rgba(250,204,21,0.15)]">
            <div className="flex items-center gap-3 border-b border-yellow-400/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-yellow-950 border border-yellow-400/50 text-yellow-400">
                <Smile className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-yellow-400 font-bold">SPECIAL BOND #01</span>
                <h3 className="font-orbitron text-base font-bold text-white">Pure & Cute Sister Vibes 🌷</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-yellow-100/90 leading-relaxed font-sans">
              "Anjali, tu dil se itni achhi aur cute hai ki sach me ek gold friend aur sister hai! 🌟 Jab tu kehti thi bio vale sab bekar hai tab merko bohot achha lagta tha! Always stay cute, happy & blessed!"
            </p>
          </div>

          {/* Card 2: Fun Nicknames & Memories */}
          <div className="p-5 rounded-2xl bg-[#141528] border border-pink-500/40 hover:border-pink-400 transition-all shadow-[0_0_20px_rgba(244,63,94,0.15)]">
            <div className="flex items-center gap-3 border-b border-pink-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-pink-950 border border-pink-500/50 text-pink-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-pink-400 font-bold">NICKNAME VAULT #02</span>
                <h3 className="font-orbitron text-base font-bold text-white">Khattacwal, Sambhar & Jalebi Anju 🍋</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-pink-100/90 leading-relaxed font-sans">
              "Khattacwal, khattacwal, khattacwal... tu kitni bhi chidh jaye par tu khattacwal hi rahegi! 🍋 Sambhar anju, jadugarni 🪄, ya jalebi anjali... tu chahe kitne bhi name se bulayi jaye, tu hamesha meri favorite cute sister rahegi! 😁"
            </p>
          </div>

          {/* Card 3: Unbreakable Sister-Brother Promise */}
          <div className="p-5 rounded-2xl bg-[#141528] border border-cyan-500/40 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <div className="flex items-center gap-3 border-b border-cyan-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-500/50 text-cyan-400">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-cyan-400 font-bold">PROMISE 2026 #03</span>
                <h3 className="font-orbitron text-base font-bold text-white">Forever Friends & Siblings 🎒🔐</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed font-sans">
              "School khatam ho jaye par hamari dosti aur brother-sister bond kabhi khatam nahi hoga! Ye hamara promise tha aur hamesha rahega! 🤝❤️ Yaad rakhna aur kabhi bhoolna mat!"
            </p>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="pt-5 border-t border-yellow-400/30 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-yellow-300">
            <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />
            <span>Smile khattacwal, smile karo abhi! 😄🍋</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-anju-celebrate-confetti"
              onClick={triggerAnjuConfetti}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-yellow-400 via-amber-500 to-pink-500 text-slate-950 font-orbitron font-bold text-xs flex items-center gap-2 hover:from-yellow-300 hover:to-pink-400 transition-all shadow-[0_0_20px_rgba(250,204,21,0.5)] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>SHOWER SISTER LOVE 🍋🌸</span>
            </button>

            <button
              onClick={() => {
                playCyberBeep(300, 0.05);
                onClose();
              }}
              className="px-4 py-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white font-mono-tech text-xs border border-slate-700 hover:border-yellow-400 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
