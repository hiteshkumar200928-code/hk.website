import React from 'react';
import { Sparkles, Heart, Crown, X, Smile, Star, Shield, Handshake, Zap } from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FallingParticles } from './FallingParticles';
import confetti from 'canvas-confetti';

interface DivyaCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DivyaCelebrationModal: React.FC<DivyaCelebrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const triggerDivyaConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 105,
      origin: { y: 0.4 },
      colors: ['#a855f7', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#ffffff'],
    });
    playSuccessChime();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      {/* Falling Sparkles & Stars */}
      <FallingParticles count={50} />

      <div className="relative w-full max-w-3xl bg-[#0d0a1a] border-2 border-purple-500 rounded-3xl p-5 sm:p-8 shadow-[0_0_80px_rgba(168,85,247,0.5)] font-sans z-30 my-auto max-h-[92vh] flex flex-col">
        
        {/* Cyber Neon Accents */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-purple-400 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-purple-400 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-purple-400 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-purple-400 pointer-events-none" />

        {/* Close Button */}
        <button
          id="btn-divya-modal-close"
          onClick={() => {
            playCyberBeep(400, 0.05);
            onClose();
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-purple-600 transition-all z-40 border border-purple-500/50 shadow-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center mb-6 flex-shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/70 text-purple-300 text-xs font-mono-tech mb-2 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <Crown className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
            <span>EXCLUSIVE SPECIAL VAULT • DIVYA DEVI & DON</span>
            <Crown className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
          </div>

          <h2 className="font-orbitron text-2xl sm:text-3xl font-extrabold text-white tracking-wide flex items-center justify-center gap-2">
            <span>Special For</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Divya (Devi & Don)
            </span>
            <span className="text-2xl animate-bounce">👑</span>
          </h2>
          <p className="font-mono-tech text-xs sm:text-sm text-purple-200/80 mt-1">
            ✨ Forever Supporter, True Friend & Good Sister • Bonded by Hitesh 🤝
          </p>
        </div>

        {/* Big High-Energy Animated Hero Box */}
        <div className="mb-6 p-6 rounded-2xl bg-gradient-to-br from-purple-950/80 via-[#1f1033] to-pink-950/70 border-2 border-purple-500/80 shadow-[0_0_40px_rgba(168,85,247,0.35)] text-center relative overflow-hidden flex-shrink-0">
          
          <div className="absolute -right-6 -bottom-6 text-8xl opacity-15 pointer-events-none select-none">
            🦖
          </div>
          <div className="absolute -left-6 -top-6 text-8xl opacity-15 pointer-events-none select-none">
            👑
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-400/60 text-purple-200 text-[11px] font-mono-tech mb-3 shadow-[0_0_12px_rgba(168,85,247,0.4)]">
            <Zap className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
            <span>UNBREAKABLE SUPPORT & FRIENDSHIP 100%</span>
          </div>

          {/* Grand Pulsating Text */}
          <h1 className="font-orbitron text-2xl sm:text-3xl md:text-5xl font-black tracking-wider leading-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 drop-shadow-[0_0_25px_rgba(168,85,247,0.8)] animate-pulse">
            YOU GOOD SISTER & GOOD FRIEND 💖🤝
          </h1>

          <p className="mt-3 text-sm sm:text-base text-purple-100 font-medium tracking-wide max-w-xl mx-auto italic">
            “Tu kabhi apne aap ko bura mat socha kar! Tu sach me ek bohot achhi female friend aur good sister hai! Aur mai hamesha tere support me rahunga!”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-purple-900/70 border border-purple-500/60 text-purple-200 text-xs font-mono-tech">
              #GoodSister 💖
            </span>
            <span className="px-3 py-1 rounded-full bg-pink-900/70 border border-pink-500/60 text-pink-200 text-xs font-mono-tech">
              #GoodFriend 🤝
            </span>
            <span className="px-3 py-1 rounded-full bg-cyan-900/70 border border-cyan-500/60 text-cyan-300 text-xs font-mono-tech">
              #DivyaDevi_Don 👑
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-900/70 border border-amber-500/60 text-amber-300 text-xs font-mono-tech">
              #ForeverSupport 🛡️
            </span>
          </div>
        </div>

        {/* Scrollable Cute Notes Container */}
        <div className="flex-1 overflow-y-auto pr-1 sm:pr-2 space-y-4 custom-scrollbar">
          
          {/* Card 1: Sister & Friend Value */}
          <div className="p-5 rounded-2xl bg-[#17102b] border border-purple-500/40 hover:border-purple-400 transition-all shadow-[0_0_20px_rgba(168,85,247,0.15)]">
            <div className="flex items-center gap-3 border-b border-purple-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-purple-950 border border-purple-500/50 text-purple-400">
                <Heart className="w-5 h-5 fill-purple-400 text-purple-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-purple-400 font-bold">CORE IDENTITY #01</span>
                <h3 className="font-orbitron text-base font-bold text-white">Good Sister & Good Friend 🌸✨</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed font-sans">
              "Divya, tu merko itna achha dost maani aur bhai jaise treat ki, iske liye dil se thanks! Tu hamesha meri tareef aur mera side leti hai... tu ek super good friend aur sister hai!"
            </p>
          </div>

          {/* Card 2: 100% Lifetime Support Promise */}
          <div className="p-5 rounded-2xl bg-[#17102b] border border-cyan-500/40 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <div className="flex items-center gap-3 border-b border-cyan-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-500/50 text-cyan-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-cyan-400 font-bold">SUPPORT PROMISE #02</span>
                <h3 className="font-orbitron text-base font-bold text-white">Always Standing By You 🫡💪</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed font-sans">
              "Kuch bhi ho jaye, chahe tu galat bhi hogi to bhi mai hamesha tere support me khada rahunga samjhi! Kabhi apne aap ko kam ya bura mat samajhna, tu bohot achhi hai!"
            </p>
          </div>

          {/* Card 3: Nicknames & Laughter */}
          <div className="p-5 rounded-2xl bg-[#17102b] border border-pink-500/40 hover:border-pink-400 transition-all shadow-[0_0_20px_rgba(236,72,153,0.15)]">
            <div className="flex items-center gap-3 border-b border-pink-500/20 pb-2 mb-3">
              <div className="p-2 rounded-xl bg-pink-950 border border-pink-500/50 text-pink-400">
                <Smile className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono-tech text-pink-400 font-bold">FUN NICKNAMES #03</span>
                <h3 className="font-orbitron text-base font-bold text-white">Divya Devi, Don, Chani & Dainosor 🦖😜</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-pink-100/90 leading-relaxed font-sans">
              "Divya Devi bolo ya Divya Don bolo ya Chani... sab terpe suit karta hai! D se dainosor bol ke chidha bhi nahi paata mai terko! Hamari aisi dosti hamesha bani rahegi! 🤝✨"
            </p>
          </div>

        </div>

        {/* Modal Bottom Actions */}
        <div className="pt-5 border-t border-purple-500/30 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-purple-300">
            <Heart className="w-4 h-4 text-purple-400 fill-purple-400 animate-pulse" />
            <span>Stay awesome Divya Devi! Umeed hai dosti hamesha rahegi! 👑🌸</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-divya-celebrate-confetti"
              onClick={triggerDivyaConfetti}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 text-white font-orbitron font-bold text-xs flex items-center gap-2 hover:from-purple-400 hover:to-cyan-300 transition-all shadow-[0_0_25px_rgba(168,85,247,0.6)] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>SHOWER SISTER & FRIEND BOND 💖🤝</span>
            </button>

            <button
              onClick={() => {
                playCyberBeep(300, 0.05);
                onClose();
              }}
              className="px-4 py-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white font-mono-tech text-xs border border-slate-700 hover:border-purple-500 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
