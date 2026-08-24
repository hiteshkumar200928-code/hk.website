import React from 'react';
import { Sparkles, Heart, Crown, Flame, X, Smile, Star, Shield, Gift } from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FallingParticles } from './FallingParticles';
import confetti from 'canvas-confetti';

interface PinkiCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PinkiCelebrationModal: React.FC<PinkiCelebrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const triggerPinkiCelebration = () => {
    // Double fireworks celebration
    confetti({
      particleCount: 90,
      spread: 110,
      origin: { y: 0.4 },
      colors: ['#f43f5e', '#ec4899', '#fb7185', '#e11d48', '#fbbf24', '#ffffff', '#a855f7'],
    });
    playSuccessChime();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      {/* Falling Hearts, Roses & Crowns */}
      <FallingParticles count={55} />

      <div className="relative w-full max-w-3xl bg-[#0e0712] border-2 border-rose-500 rounded-3xl p-5 sm:p-8 shadow-[0_0_85px_rgba(244,63,94,0.55)] font-sans z-30 my-auto max-h-[92vh] flex flex-col">
        
        {/* Cyber Neon Accents */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-rose-400 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-rose-400 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-rose-400 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-rose-400 pointer-events-none" />

        {/* Close Button */}
        <button
          id="btn-pinki-modal-close"
          onClick={() => {
            playCyberBeep(400, 0.05);
            onClose();
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-rose-600 transition-all z-40 border border-rose-500/50 shadow-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center mb-6 flex-shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/80 border border-rose-500/70 text-rose-300 text-xs font-mono-tech mb-2 shadow-[0_0_20px_rgba(244,63,94,0.3)]">
            <Crown className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>ROYAL BSP VAULT • BEST SISTER PINKI</span>
            <Crown className="w-4 h-4 text-amber-400 animate-bounce" />
          </div>

          <h2 className="font-orbitron text-2xl sm:text-3xl font-extrabold text-white tracking-wide flex items-center justify-center gap-2">
            <span>Special For</span>
            <span className="bg-gradient-to-r from-rose-400 via-pink-300 to-amber-300 bg-clip-text text-transparent">
              Pinki Behna (BSP)
            </span>
            <Crown className="w-6 h-6 text-amber-400 fill-amber-400 animate-pulse" />
          </h2>
          <p className="font-mono-tech text-xs sm:text-sm text-rose-200/80 mt-1">
            ❤️ Only one best sister in the world • Love You 3000 ✨
          </p>
        </div>

        {/* Grand High-Impact Pulsing Hero Box */}
        <div className="mb-6 p-6 rounded-2xl bg-gradient-to-br from-rose-950/80 via-[#260a1c] to-purple-950/70 border-2 border-rose-500/80 shadow-[0_0_40px_rgba(244,63,94,0.35)] text-center relative overflow-hidden flex-shrink-0">
          
          <div className="absolute -right-6 -bottom-6 text-8xl opacity-15 pointer-events-none select-none">
            👑
          </div>
          <div className="absolute -left-6 -top-6 text-8xl opacity-15 pointer-events-none select-none">
            ❤️
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900/80 border border-rose-400/60 text-rose-200 text-[11px] font-mono-tech mb-3 shadow-[0_0_12px_rgba(244,63,94,0.4)]">
            <Flame className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
            <span>UNCONDITIONAL SISTERLY LOVE 99999%</span>
          </div>

          {/* Grand Text 1 */}
          <h1 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-black tracking-wider leading-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-200 to-amber-200 drop-shadow-[0_0_20px_rgba(244,63,94,0.7)] animate-pulse">
            YOU MY BEST SISTER IN THE WORLD 👑
          </h1>

          {/* Grand Text 2 */}
          <div className="mt-3 py-2 px-4 rounded-xl bg-rose-950/90 border border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.3)] inline-block">
            <h2 className="font-orbitron text-lg sm:text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-rose-300 to-pink-400 tracking-wide">
              LOVE U LOVE U LOVE U 99999 BEHENA LOVE U ❤️🔥✨
            </h2>
          </div>

          <p className="mt-3 text-sm sm:text-base text-rose-100 font-medium tracking-wide max-w-xl mx-auto italic">
            “Pinki is my only one best sister... ye vo hai jise mai kabhi khona nahi chahta 🔒! Love you 3000 behna! 🥰💖”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-rose-900/70 border border-rose-500/60 text-rose-200 text-xs font-mono-tech">
              #BestSisterInTheWorld 👑
            </span>
            <span className="px-3 py-1 rounded-full bg-pink-900/70 border border-pink-500/60 text-pink-200 text-xs font-mono-tech">
              #BSP_BestSisterPinki 💖
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-900/70 border border-amber-500/60 text-amber-300 text-xs font-mono-tech">
              #LoveYou3000Behna 🔥
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-900/70 border border-purple-500/60 text-purple-200 text-xs font-mono-tech">
              #BrotherHiteshBond 🤝
            </span>
          </div>
        </div>

        {/* Scrollable Cute Notes Container */}
        <div className="flex-1 overflow-y-auto pr-1 sm:pr-2 space-y-4 custom-scrollbar">
          
          {/* Card 1: Sister Crown & Value */}
          <div className="p-5 rounded-2xl bg-[#180b19] border border-rose-500/40 hover:border-rose-400 transition-all shadow-[0_0_20px_rgba(244,63,94,0.15)]">
            <div className="flex items-center gap-3 border-b border-rose-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-rose-950 border border-rose-500/50 text-rose-400">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-rose-400 font-bold">ROYAL BOND #01</span>
                <h3 className="font-orbitron text-base font-bold text-white">She's Good Heart & Special Sister 🌟</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed font-sans">
              "Pinki is my only one best sister! ❤️👑 Ye bahut khaas hai meri zindagi me aur hamesha rahegi! Jab mai chup rehta hu ya jhooth bolta hu, tu sab samajh jati hai! She has a pure golden heart! 🤗"
            </p>
          </div>

          {/* Card 2: 99999 Love & Cute Fights */}
          <div className="p-5 rounded-2xl bg-[#180b19] border border-pink-500/40 hover:border-pink-400 transition-all shadow-[0_0_20px_rgba(236,72,153,0.15)]">
            <div className="flex items-center gap-3 border-b border-pink-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-pink-950 border border-pink-500/50 text-pink-400">
                <Heart className="w-5 h-5 fill-pink-400 text-pink-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-pink-400 font-bold">UNLIMITED LOVE #02</span>
                <h3 className="font-orbitron text-base font-bold text-white">99999 x Infinite Sister Love 🔥</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-pink-100/90 leading-relaxed font-sans">
              "Ham chahe kitni bhi baar lad lein, duster fek ke chali ja ya ghussa ho jaye, par ladai se kayi guna zyada hamara brother-sister ka pyar hai! Love u love u love u 99999 behna love u! ❤️🔥"
            </p>
          </div>

          {/* Card 3: Smile Generator */}
          <div className="p-5 rounded-2xl bg-[#180b19] border border-amber-500/40 hover:border-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.15)]">
            <div className="flex items-center gap-3 border-b border-amber-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-amber-950 border border-amber-500/50 text-amber-400">
                <Smile className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-amber-400 font-bold">SMILE MISSION #03</span>
                <h3 className="font-orbitron text-base font-bold text-white">Always Keep Smiling Behna 🥰✨</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed font-sans">
              "Ab apna mood happy kar lena ha! 🥰 Ye dekh ke happy ho gayi hogi tu merko pata hai... abhi tu smile kar rahi hai ekdam hi! Mai wahi to chahta tha! Always keep that million-dollar smile! 💫 — From your brother, Hitesh 😊💖"
            </p>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="pt-5 border-t border-rose-500/30 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-rose-300">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
            <span>Love you 3000 behna! Stay happy always! 🌸👑</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-pinki-celebrate-fireworks"
              onClick={triggerPinkiCelebration}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-orbitron font-bold text-xs flex items-center gap-2 hover:from-rose-400 hover:to-amber-300 transition-all shadow-[0_0_25px_rgba(244,63,94,0.6)] cursor-pointer"
            >
              <Crown className="w-4 h-4 text-amber-300" />
              <span>LOVE YOU 3000 CELEBRATE ❤️🔥</span>
            </button>

            <button
              onClick={() => {
                playCyberBeep(300, 0.05);
                onClose();
              }}
              className="px-4 py-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white font-mono-tech text-xs border border-slate-700 hover:border-rose-500 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
