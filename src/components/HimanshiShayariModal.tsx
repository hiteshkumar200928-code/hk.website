import React, { useState } from 'react';
import { Sparkles, Heart, Flower2, X, Moon, Stars, BookOpen, Smile, Music } from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FallingParticles } from './FallingParticles';
import confetti from 'canvas-confetti';

interface HimanshiShayariModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShayariItem {
  id: number;
  title: string;
  badge: string;
  icon: React.ReactNode;
  content: string[];
}

export const HIMANSHI_SHAYARIS: ShayariItem[] = [
  {
    id: 1,
    title: 'Aapki Aankhein ✨',
    badge: 'SHAYARI_01',
    icon: <Stars className="w-5 h-5 text-amber-300" />,
    content: [
      'Sitaro se bhari rate psand he 🌌',
      'Dur se suni teri bate psand he',
      'Tarif ke qabil to hai aapke zulfe bhi',
      'Magar mujhe to aapki ankhe psand he 👀✨',
    ],
  },
  {
    id: 2,
    title: 'Saadgi & Dua 🌻',
    badge: 'SHAYARI_02',
    icon: <Flower2 className="w-5 h-5 text-yellow-300" />,
    content: [
      '“Tumhari woh bikhri hui zulfein',
      'Aur chehre par ek pyaari si hansi,,”',
      '“Tumhari baaton ka apna-pan',
      'Aur dil mein utar jaane wali saadgi,,”',
      '“Kaise na hoti mohabbat usme woh sab tha',
      'Jo maine kabhi dua\'on me manga tha..!!” 🤍🌻',
    ],
  },
  {
    id: 3,
    title: 'Meri Himanshi Ji (Unique Flower) 🌼',
    badge: 'SHAYARI_03',
    icon: <Heart className="w-5 h-5 text-pink-400" />,
    content: [
      'tu na bilkul',
      '🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌼🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺',
      '',
      '🌺 = athor log',
      '🌼 = meri himanshi ji',
      '',
      'bilkul aisi hai tu meri najro me',
      'tu bahut pyari he Rajdulari he 💯',
      'Cute he ❤',
      'Sweet hai 🌼',
      'Beautifull he 🌹',
      'Baut hi jyada 💯',
      'Or gorgeous he 🧿💌',
      'Ye Meri himanshi ji he 👩‍⚕️✨',
    ],
  },
  {
    id: 4,
    title: 'Tum Ho Isliye Duniya Achhi Lagti Hai 🏔️',
    badge: 'SHAYARI_04',
    icon: <Sparkles className="w-5 h-5 text-cyan-300" />,
    content: [
      'PED PARINDE PARVAT NADIYA JHARNE ACHHI LAGTI HE 🏔️',
      'PED PARINDE PARVAT NADIYA JHARNE ACHHI LAGTI HE 🍃',
      'TERE GHAR TAK ANE VALI GALIYA ACHHII LAGTI HE 🏡',
      'VAISE TO MERI DUNIYA ME KUCH BHI ACHAA NHI HAI PAR 💫',
      'TUM HO ISLIYE MUJHE YE DINIYA ACHHI LAGTI HE ... 💖',
    ],
  },
  {
    id: 5,
    title: 'Khamosh Dua 🤲',
    badge: 'SHAYARI_05',
    icon: <Moon className="w-5 h-5 text-purple-300" />,
    content: [
      'Tujhe dekh kar har baar, kuch kehna chahta hoon... 🥺',
      'Par tere saamne aate hi, khamosh reh jaata hoon... 🤫',
      'Shayad tujhe kabhi ehsaas bhi na ho,',
      'Kitni duaon mein tera naam sajata hoon... 🤲✨',
      'Tu bas ek shakhs nahi, meri aadat sa ban gaya hai...',
      'Aur main har roz tujhe chah kar bhi, na bata paata hoon... ❤️',
    ],
  },
  {
    id: 6,
    title: 'Ek Taraf 👑',
    badge: 'SHAYARI_06',
    icon: <Smile className="w-5 h-5 text-rose-300" />,
    content: [
      'Chand, Sitare, Phool, Parinde 🌙⭐🌸🕊️',
      'Sham, Savera, Ek Taraf...',
      '',
      'Tera Hasna, Teri Baaten, Tera Chehra, Ek Taraf..!! 💖✨',
    ],
  },
  {
    id: 7,
    title: 'Vo Ladki Pure Kaynat Si He 🌌',
    badge: 'SHAYARI_07',
    icon: <BookOpen className="w-5 h-5 text-pink-300" />,
    content: [
      'Vo ladki khule aasman si he ☁',
      'haseen itni jaise koi khvaab 💭 si he',
      'sirf dekh ke use smajh na hai muskil 👀',
      'vo ladki Urdu ki kitab si he 📖',
      'narm itni ki pal bhar me me rode 😭',
      'ghusse me kisi tufan si he 😠⚡',
      'use jarurat hi nahi kisi khusboo ki',
      'vo khile gulab si he 🌹',
      'Mai use dekhta hu or dekhte hi reh jata hu 👀',
      'vo ladki pure kaynat si 🌌 he....',
      '',
      'Or ladki koi or nahi Meri khass friend himanshi he.... ♥️✨',
    ],
  },
];

export const HimanshiShayariModal: React.FC<HimanshiShayariModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeShayariIndex, setActiveShayariIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const triggerSparkles = () => {
    confetti({
      particleCount: 65,
      spread: 90,
      origin: { y: 0.4 },
      colors: ['#ec4899', '#f43f5e', '#a855f7', '#fbbf24', '#38bdf8', '#ffffff'],
    });
    playSuccessChime();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto animate-in fade-in">
      
      {/* Falling Hearts & Petals */}
      <FallingParticles count={45} />

      <div className="relative w-full max-w-3xl bg-[#090b14] border-2 border-pink-500 rounded-3xl p-5 sm:p-8 shadow-[0_0_70px_rgba(244,63,94,0.5)] font-sans z-30 my-auto max-h-[92vh] flex flex-col">
        
        {/* Header cyber corners */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-pink-400 pointer-events-none" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-pink-400 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-pink-400 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-pink-400 pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={() => {
            playCyberBeep(400, 0.05);
            onClose();
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-pink-600 transition-all z-40 border border-slate-700 shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Title */}
        <div className="text-center mb-6 flex-shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-950/90 border border-pink-500/70 text-pink-300 text-xs font-mono-tech mb-2 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
            <span>EXCLUSIVE SHAYARI VAULT FOR HIMANSHI JI</span>
          </div>

          <h2 className="font-orbitron text-2xl sm:text-3xl font-bold text-white tracking-wide flex items-center justify-center gap-2">
            <span>Khaas Shayariyaan for</span>
            <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">Himanshi Ji</span>
            <Flower2 className="w-6 h-6 text-pink-400 fill-pink-400 animate-spin-slow" />
          </h2>
          <p className="font-mono-tech text-xs sm:text-sm text-pink-200/80 mt-1">
            🌸 Likhi gayi dil se sirf meri sabse khaas dost ke liye ✨
          </p>
        </div>

        {/* Scrollable Shayari Cards Container */}
        <div className="flex-1 overflow-y-auto pr-1 sm:pr-2 space-y-5 custom-scrollbar">
          {HIMANSHI_SHAYARIS.map((shayari, index) => (
            <div
              key={shayari.id}
              className="relative rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#120f24] via-[#1b102e]/70 to-[#0c0919] border border-pink-500/50 hover:border-pink-400 transition-all duration-300 shadow-[0_0_25px_rgba(244,63,94,0.15)] group"
            >
              {/* Top Card Badge */}
              <div className="flex items-center justify-between border-b border-pink-500/30 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-pink-950/80 border border-pink-500/40 text-pink-300">
                    {shayari.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-tech text-pink-400 tracking-wider font-bold">
                      {shayari.badge}
                    </span>
                    <h3 className="font-orbitron text-base sm:text-lg font-bold text-white tracking-wide">
                      {shayari.title}
                    </h3>
                  </div>
                </div>

                <span className="text-xl select-none opacity-80 group-hover:scale-125 transition-transform">
                  🌸
                </span>
              </div>

              {/* Shayari Text */}
              <div className="space-y-1.5 text-center sm:text-left">
                {shayari.content.map((line, lIdx) => (
                  <p
                    key={lIdx}
                    className={`font-sans text-sm sm:text-base leading-relaxed tracking-wide ${
                      line.includes('🌼') || line.includes('🌺')
                        ? 'font-mono text-xs sm:text-sm text-yellow-300 font-bold break-all py-1'
                        : line.startsWith('“') || line.startsWith('PED') || line.startsWith('Vo ladki') || line.startsWith('Sitaro') || line.startsWith('Tujhe') || line.startsWith('Chand')
                        ? 'text-pink-100 font-medium'
                        : 'text-pink-200/90 italic'
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Corner mini accent */}
              <div className="absolute bottom-2 right-2 text-xs font-mono-tech text-pink-500/40">
                #HIMANSHI_SPECIAL
              </div>
            </div>
          ))}
        </div>

        {/* Modal Bottom Actions */}
        <div className="pt-5 border-t border-pink-500/30 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono-tech text-pink-300">
            <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />
            <span>Always smiling & stay blessed Himanshi ji! 🌷</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={triggerSparkles}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-orbitron font-bold text-xs flex items-center gap-2 hover:from-pink-400 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(244,63,94,0.5)]"
            >
              <Sparkles className="w-4 h-4" />
              <span>SHOWER LOVE & BLUSH 🌸💖</span>
            </button>

            <button
              onClick={() => {
                playCyberBeep(300, 0.05);
                onClose();
              }}
              className="px-4 py-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white font-mono-tech text-xs border border-slate-700 hover:border-pink-500"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
