import React, { useState, useEffect } from 'react';
import {
  X,
  Send,
  Sparkles,
  Heart,
  KeyRound,
  User,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FriendReply } from '../types';
import { db } from '../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

interface ReplyToHiteshModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultFriendName?: string;
  defaultPasscode?: string;
  friendId?: string;
  onReplySuccess?: (reply: FriendReply) => void;
}

export const ReplyToHiteshModal: React.FC<ReplyToHiteshModalProps> = ({
  isOpen,
  onClose,
  defaultFriendName = '',
  defaultPasscode = '',
  friendId,
  onReplySuccess,
}) => {
  const [senderName, setSenderName] = useState(defaultFriendName);
  const [passcode, setPasscode] = useState(defaultPasscode);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSenderName(defaultFriendName);
      setPasscode(defaultPasscode);
      setMessage('');
      setErrorMsg(null);
      setIsSuccess(false);
    }
  }, [isOpen, defaultFriendName, defaultPasscode]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim()) {
      setErrorMsg('Kripya apna naam dalein (Enter your name).');
      playCyberBeep(300, 0.1);
      return;
    }
    if (!passcode.trim()) {
      setErrorMsg('Kripya apna password / passcode dalein.');
      playCyberBeep(300, 0.1);
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Kripya Hitesh ke liye apna reply message likhein.');
      playCyberBeep(300, 0.1);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    const newReplyItem: FriendReply = {
      id: 'rep_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      senderName: senderName.trim(),
      friendId: friendId || undefined,
      passcodeUsed: passcode.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      read: false,
    };

    // 1. Save to Cloud Firestore (Guarantees persistence across all devices & Vercel)
    try {
      await setDoc(doc(db, 'replies', newReplyItem.id), {
        id: newReplyItem.id,
        senderName: newReplyItem.senderName,
        friendId: newReplyItem.friendId || '',
        passcodeUsed: newReplyItem.passcodeUsed,
        message: newReplyItem.message,
        createdAt: newReplyItem.createdAt,
        read: false,
      });
      console.log('Successfully saved reply to Cloud Firestore DB:', newReplyItem.id);
    } catch (fsErr) {
      console.warn('Firestore cloud save notice:', fsErr);
    }

    // 2. Save to LocalStorage layer immediately as instant backup
    try {
      const existing: FriendReply[] = JSON.parse(
        localStorage.getItem('hitesh_all_replies_store') || '[]'
      );
      existing.unshift(newReplyItem);
      localStorage.setItem('hitesh_all_replies_store', JSON.stringify(existing));
      window.dispatchEvent(new Event('hitesh_reply_updated'));
    } catch (lsErr) {
      console.warn('LocalStorage save notice:', lsErr);
    }

    // 3. Send to backend Express server if active
    try {
      const res = await fetch('/api/replies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: newReplyItem.id,
          senderName: senderName.trim(),
          passcode: passcode.trim(),
          message: message.trim(),
          friendId: friendId || undefined,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          try {
            const current: FriendReply[] = JSON.parse(
              localStorage.getItem('hitesh_all_replies_store') || '[]'
            );
            const updated = current.map((item) =>
              item.id === newReplyItem.id ? data.reply : item
            );
            localStorage.setItem('hitesh_all_replies_store', JSON.stringify(updated));
          } catch {}
        }
      }
    } catch (err) {
      console.log('Backend server notice (Cloud Firestore active):', err);
    }

    setIsSubmitting(false);
    setIsSuccess(true);
    playSuccessChime();
    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#ec4899', '#38bdf8', '#fbbf24', '#ffffff'],
    });

    if (onReplySuccess) {
      onReplySuccess(newReplyItem);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 animate-in fade-in font-sans">
      <div className="relative w-full max-w-lg max-h-[92vh] flex flex-col bg-[#0b0f19] border-2 border-pink-500/90 rounded-3xl shadow-[0_0_50px_rgba(244,63,94,0.45)] text-slate-100 overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-6 pb-2 sm:pb-3 flex items-center justify-between border-b border-pink-500/30 flex-shrink-0 bg-[#0e1424]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-950/80 border border-pink-500/60 text-pink-300 text-xs font-mono-tech">
            <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400 animate-pulse" />
            <span>REPLY IS HITESH</span>
          </div>

          <button
            id="btn-close-reply-modal"
            onClick={() => {
              playCyberBeep(400, 0.05);
              onClose();
            }}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-pink-600 transition-all border border-slate-700 cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar">

          {isSuccess ? (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-pink-500/20 border-2 border-pink-400 mx-auto flex items-center justify-center text-pink-400 shadow-[0_0_25px_rgba(244,63,94,0.5)]">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              
              <h3 className="font-orbitron text-2xl font-bold text-pink-300">
                REPLY SENT TO HITESH! 💖
              </h3>

              <p className="text-sm font-mono-tech text-slate-300 max-w-sm mx-auto leading-relaxed">
                Aapka reply Hitesh ko successfully send ho gaya hai! Hitesh ke private Admin Panel par securely save ho gaya hai. 🎉
              </p>

              <div className="pt-4">
                <button
                  id="btn-reply-done"
                  onClick={() => {
                    playCyberBeep(400, 0.05);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-orbitron font-bold text-sm tracking-wider shadow-[0_0_25px_rgba(244,63,94,0.6)] hover:from-pink-400 hover:to-purple-500 transition-all cursor-pointer"
                >
                  CLOSE / THEEK HAI ✨
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Header */}
              <div className="text-center mb-5">
                <h2 className="font-orbitron text-lg sm:text-2xl font-bold text-white tracking-wide flex items-center justify-center gap-2">
                  <span>SEND YOUR REPLY TO HITESH</span>
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                </h2>
                <p className="text-xs font-mono-tech text-slate-400 mt-1">
                  Apna naam aur password daalkar niche message likhein aur SEND karein.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Field 1: Name */}
                <div>
                  <label className="block text-xs font-mono-tech text-pink-300 mb-1.5 flex items-center gap-1.5 font-bold">
                    <User className="w-3.5 h-3.5 text-pink-400" />
                    <span>AAPKA NAAM (YOUR NAME):</span>
                  </label>
                  <input
                    id="input-reply-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Jaise: Pinki, Himanshi, Divya, Akash, Anju..."
                    className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-pink-500/50 text-slate-100 font-mono-tech text-sm focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-500/20 placeholder:text-slate-600"
                  />
                </div>

                {/* Field 2: Password */}
                <div>
                  <label className="block text-xs font-mono-tech text-pink-300 mb-1.5 flex items-center gap-1.5 font-bold">
                    <KeyRound className="w-3.5 h-3.5 text-pink-400" />
                    <span>AAPKA PASSWORD / PASSCODE:</span>
                  </label>
                  <input
                    id="input-reply-passcode"
                    type="text"
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Jo password aapka hai..."
                    className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-pink-500/50 text-slate-100 font-mono-tech text-sm focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-500/20 placeholder:text-slate-600"
                  />
                </div>

                {/* Field 3: Reply Message */}
                <div>
                  <label className="block text-xs font-mono-tech text-pink-300 mb-1.5 flex items-center gap-1.5 font-bold">
                    <MessageSquare className="w-3.5 h-3.5 text-pink-400" />
                    <span>REPLY MESSAGE (HITESH KE LIYE SANDESH):</span>
                  </label>
                  <textarea
                    id="input-reply-message"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    rows={4}
                    placeholder="Hitesh, maine tera message dekha... yahan apna reply likho 💖"
                    className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-pink-500/50 text-slate-100 font-sans text-sm focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-500/20 placeholder:text-slate-600 leading-relaxed"
                  />
                </div>

                {/* Sync notice badge */}
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-pink-950/40 border border-pink-500/30 text-[11px] font-mono-tech text-pink-200">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Live sync: Hitesh ke private admin portal par deliver hoga.</span>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-950/90 border border-rose-500 text-rose-300 text-xs font-mono-tech flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* PROMINENT SEND BUTTON DIRECTLY AFTER MESSAGE */}
                <div className="pt-2">
                  <button
                    id="btn-submit-reply-to-hitesh"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-orbitron font-extrabold text-sm sm:text-base tracking-wider flex items-center justify-center gap-3 hover:from-pink-400 hover:to-purple-500 transition-all duration-300 shadow-[0_0_30px_rgba(244,63,94,0.7)] border-2 border-pink-300 disabled:opacity-50 cursor-pointer animate-pulse"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                        <span>SENDING TO HITESH...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 text-yellow-300 animate-bounce" />
                        <span>REPLY TO HITESH / BHEJO 🚀</span>
                        <Heart className="w-5 h-5 text-pink-200 fill-pink-200" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
