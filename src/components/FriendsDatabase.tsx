import React, { useState, useEffect } from 'react';
import { FriendEntry } from '../types';
import {
  Users,
  Lock,
  Unlock,
  KeyRound,
  Sparkles,
  Heart,
  Flower2,
  Eye,
  EyeOff,
  X,
  AlertTriangle,
  Send,
  Edit3,
  Check,
  MessageCircle,
} from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { bgMusic } from '../utils/backgroundMusic';
import { FallingParticles } from './FallingParticles';
import { HimanshiShayariModal } from './HimanshiShayariModal';
import { AnjuCelebrationModal } from './AnjuCelebrationModal';
import { PinkiCelebrationModal } from './PinkiCelebrationModal';
import { DivyaCelebrationModal } from './DivyaCelebrationModal';
import { ReplyToHiteshModal } from './ReplyToHiteshModal';
import confetti from 'canvas-confetti';

interface FriendsDatabaseProps {
  friends: FriendEntry[];
  onAddFriend: (friend: Omit<FriendEntry, 'id' | 'dateAdded'>) => void;
  onDeleteFriend: (id: string) => void;
  onEditFriend: (friend: FriendEntry) => void;
}

export const FriendsDatabase: React.FC<FriendsDatabaseProps> = ({
  friends,
  onEditFriend,
}) => {
  // State for unlocked friend IDs
  const [unlockedFriendIds, setUnlockedFriendIds] = useState<string[]>([]);
  
  // State for password modal
  const [targetFriend, setTargetFriend] = useState<FriendEntry | null>(null);
  const [enteredPasscode, setEnteredPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // State for active unlocked modal/detail view
  const [viewingFriend, setViewingFriend] = useState<FriendEntry | null>(null);

  // State for Himanshi dedicated shayari modal
  const [showHimanshiShayari, setShowHimanshiShayari] = useState(false);

  // State for Anju (Khattacwal), Pinki (BSP), and Divya dedicated celebration modals
  const [showAnjuModal, setShowAnjuModal] = useState(false);
  const [showPinkiModal, setShowPinkiModal] = useState(false);
  const [showDivyaModal, setShowDivyaModal] = useState(false);

  // State for Reply to Hitesh Modal
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyContext, setReplyContext] = useState<{ name: string; passcode: string; id?: string }>({
    name: '',
    passcode: '',
  });

  const handleOpenReplyModal = (name: string, passcode: string, id?: string) => {
    playCyberBeep(700, 0.08);
    setReplyContext({ name, passcode, id });
    setShowReplyModal(true);
  };

  // Editing message state
  const [isEditingMessage, setIsEditingMessage] = useState(false);
  const [editedMessageText, setEditedMessageText] = useState('');

  // Background music is controlled seamlessly by AudioPlayerWidget

  // Handle clicking a friend button
  const handleFriendClick = (friend: FriendEntry) => {
    playCyberBeep(600, 0.08);
    setAuthError(null);
    setEnteredPasscode('');

    if (unlockedFriendIds.includes(friend.id)) {
      // Already unlocked - directly open full view
      setViewingFriend(friend);
      triggerCelebration();
    } else {
      // Prompt for password
      setTargetFriend(friend);
    }
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 50,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#ec4899', '#06b6d4', '#f43f5e', '#a855f7', '#fbbf24', '#ffffff'],
    });
  };

  // Verify password submission
  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetFriend) return;

    setIsVerifying(true);
    setAuthError(null);

    const cleanInput = enteredPasscode.trim().toLowerCase();
    const cleanExpected = targetFriend.passcode.trim().toLowerCase();

    setTimeout(() => {
      setIsVerifying(false);
      if (cleanInput === cleanExpected) {
        // Success
        playSuccessChime();
        triggerCelebration();
        
        if (!unlockedFriendIds.includes(targetFriend.id)) {
          setUnlockedFriendIds((prev) => [...prev, targetFriend.id]);
        }

        const unlockedObj = targetFriend;
        setTargetFriend(null);
        setViewingFriend(unlockedObj);
        setEnteredPasscode('');
      } else {
        // Failed
        playCyberBeep(250, 0.2);
        setAuthError(`INVALID PASSCODE! Access denied.`);
      }
    }, 300);
  };

  // Lock a friend again
  const handleRelockFriend = (friendId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playCyberBeep(450, 0.08);
    setUnlockedFriendIds((prev) => prev.filter((id) => id !== friendId));
    if (viewingFriend?.id === friendId) {
      setViewingFriend(null);
    }
  };

  // Save customized message
  const handleSaveMessage = () => {
    if (!viewingFriend || !editedMessageText.trim()) return;
    const updated = {
      ...viewingFriend,
      secretMessage: editedMessageText.trim(),
    };
    onEditFriend(updated);
    setViewingFriend(updated);
    setIsEditingMessage(false);
    playSuccessChime();
  };

  return (
    <div className="relative py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto font-sans">
      
      {/* Top Header */}
      <div className="mb-10 text-center flex flex-col items-center justify-center gap-3 border-b border-cyan-900/60 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono-tech text-cyan-400">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span>[ ENCRYPTED_FRIENDS_CHANNELS // BIO_PASSCODE ]</span>
        </div>
        
        <h2 className="font-orbitron text-2xl sm:text-4xl font-bold tracking-wider text-slate-100 flex items-center justify-center gap-3">
          <Users className="w-8 h-8 text-cyan-400" />
          <span>FRIENDS <span className="text-cyan-400">ACCESS</span></span>
        </h2>
        
        <p className="font-mono-tech text-xs sm:text-sm text-slate-400 max-w-xl text-center">
          Click on any friend&apos;s <span className="text-cyan-300 font-bold">[+] USER_ACCESS</span> button below and enter their passcode to open their full photo and personal message.
        </p>
      </div>

      {/* 5 Clean User Access Buttons List */}
      <div className="space-y-4 max-w-3xl mx-auto">
        {friends.map((friend, idx) => {
          const isUnlocked = unlockedFriendIds.includes(friend.id);

          return (
            <div
              key={friend.id}
              className={`group relative rounded-xl border transition-all duration-300 overflow-hidden ${
                isUnlocked
                  ? 'bg-gradient-to-r from-[#0f172a] via-[#2d1238]/40 to-[#0f172a] border-pink-500/70 shadow-[0_0_25px_rgba(244,63,94,0.25)]'
                  : 'bg-[#0b1120]/90 border-cyan-900/80 hover:border-cyan-500/70 hover:shadow-[0_0_20px_rgba(6,182,212,0.18)]'
              }`}
            >
              {/* Corner Cyber Markers */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-cyan-400 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-cyan-400 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-cyan-400 pointer-events-none" />

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Friend Info & Thumbnail */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  {/* Photo Thumbnail */}
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-cyan-500/60 flex-shrink-0 bg-slate-900 shadow-md">
                    <img
                      src={friend.image}
                      alt={friend.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                        isUnlocked ? 'brightness-100' : 'brightness-75'
                      }`}
                    />
                    {!isUnlocked && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Lock className="w-4 h-4 text-cyan-400" />
                      </div>
                    )}
                    {isUnlocked && (
                      <div className="absolute bottom-0 inset-x-0 bg-pink-950/90 text-[8px] text-pink-300 font-mono-tech text-center py-0.5 font-bold">
                        UNLOCKED
                      </div>
                    )}
                  </div>

                  {/* Friend Meta */}
                  <div className="text-left">
                    <div className="text-[10px] font-mono-tech text-cyan-400">
                      CHANNEL_0{idx + 1}
                    </div>
                    <h3 className="font-orbitron text-xl font-bold text-white tracking-wide flex items-center gap-2">
                      <span>{friend.name}</span>
                      {isUnlocked && <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono-tech mt-0.5">
                      {isUnlocked ? (
                        <span className="text-pink-300 font-medium">✓ Unlocked • Click button to view photo & message</span>
                      ) : (
                        <span className="text-slate-400">🔒 Protected by Password</span>
                      )}
                    </p>
                  </div>
                </div>

                {/* USER_ACCESS Button */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                  <button
                    id={`btn-access-${friend.name.toLowerCase()}`}
                    onClick={() => handleFriendClick(friend)}
                    className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-orbitron font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg focus:outline-none ${
                      isUnlocked
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-400 hover:to-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.4)]'
                        : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <Unlock className="w-4 h-4" />
                        <span>[ OPEN_MESSAGE: {friend.name.toUpperCase()} ]</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 fill-slate-950" />
                        <span>[+] USER_ACCESS: {friend.name.toUpperCase()}</span>
                      </>
                    )}
                  </button>

                  {isUnlocked && (
                    <button
                      onClick={(e) => handleRelockFriend(friend.id, e)}
                      title="Lock this channel again"
                      className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500 transition-all text-xs"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* PASSWORD PROMPT MODAL */}
      {targetFriend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-md bg-[#090e1a] border-2 border-cyan-500 rounded-2xl p-6 sm:p-7 shadow-[0_0_50px_rgba(6,182,212,0.4)] font-sans">
            
            <button
              onClick={() => {
                playCyberBeep(400, 0.05);
                setTargetFriend(null);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-2xl mx-auto mb-3 p-1 border-2 border-cyan-400 overflow-hidden bg-slate-900 relative shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <img
                  src={targetFriend.image}
                  alt={targetFriend.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <KeyRound className="w-7 h-7 text-cyan-300 animate-bounce" />
                </div>
              </div>

              <div className="text-[11px] font-mono-tech text-cyan-400 tracking-widest uppercase">
                SECURITY CLEARANCE
              </div>
              <h3 className="font-orbitron text-2xl font-bold text-white mt-1">
                ACCESS: {targetFriend.name.toUpperCase()}
              </h3>
              <p className="text-xs text-slate-400 font-mono-tech mt-1">
                Enter passcode to view {targetFriend.name}&apos;s full photo & message
              </p>
            </div>

            <form onSubmit={handleVerifyPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-mono-tech text-slate-300 mb-1.5">
                  ENTER PASSCODE FOR <span className="text-cyan-400 font-bold">{targetFriend.name}</span>:
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={enteredPasscode}
                    onChange={(e) => {
                      setEnteredPasscode(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="Enter password..."
                    autoFocus
                    className="w-full px-4 py-3.5 rounded-xl bg-[#020617] border border-cyan-500/70 text-cyan-100 font-mono-tech text-base focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30 placeholder:text-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-300 p-1.5"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-rose-950/90 border border-rose-500/70 text-rose-300 text-xs font-mono-tech flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifying || !enteredPasscode.trim()}
                className="w-full py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-orbitron font-bold text-xs tracking-wider hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isVerifying ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>AUTHENTICATING...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>UNLOCK FILE & VIEW</span>
                  </>
                )}
              </button>
            </form>

          </div>
        </div>
      )}

      {/* FULL-SCREEN UNLOCKED MODAL: FULL PHOTO + SPECIAL MESSAGE + FALLING HEARTS & FLOWERS */}
      {viewingFriend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-3 sm:p-6 overflow-y-auto animate-in fade-in">
          
          {/* Falling Particles (Hearts & Flowers) */}
          <FallingParticles count={38} />

          <div className="relative w-full max-w-2xl bg-[#090e1a] border-2 border-pink-500/80 rounded-3xl p-5 sm:p-8 shadow-[0_0_60px_rgba(244,63,94,0.4)] font-sans z-30 my-auto">
            
            {/* Close Button */}
            <button
              onClick={() => {
                playCyberBeep(400, 0.05);
                setViewingFriend(null);
                setIsEditingMessage(false);
              }}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800/90 text-slate-300 hover:text-white hover:bg-pink-600 transition-all z-40 border border-slate-700 shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Friend Header with Name & Flower/Heart Badge */}
            <div className="text-center mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-950/80 border border-pink-500/60 text-pink-300 text-xs font-mono-tech mb-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                <span>UNLOCKED FRIEND FILE</span>
              </div>
              <h2 className="font-orbitron text-2xl sm:text-4xl font-bold text-white tracking-wide flex items-center justify-center gap-2">
                <span>{viewingFriend.name}</span>
                <Heart className="w-6 h-6 text-pink-400 fill-pink-400 animate-bounce" />
              </h2>
            </div>

            {/* FULL PHOTO CONTAINER (PROPER FULL DISPLAY WITHOUT CROPPING) */}
            <div className="relative w-full max-w-md mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-pink-400/90 shadow-[0_0_35px_rgba(244,63,94,0.4)] bg-slate-950">
              <img
                src={viewingFriend.image}
                alt={viewingFriend.name}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[55vh] object-contain mx-auto transition-transform duration-500 hover:scale-[1.02]"
              />
              
              {/* Corner Cyber Accent Borders */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-pink-400 pointer-events-none" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-pink-400 pointer-events-none" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-pink-400 pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-pink-400 pointer-events-none" />
            </div>

            {/* SPECIAL PERSONAL MESSAGE */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono-tech text-pink-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Flower2 className="w-4 h-4 text-pink-400" />
                  <span>SPECIAL MESSAGE FOR {viewingFriend.name.toUpperCase()}</span>
                </span>

                <button
                  onClick={() => {
                    setEditedMessageText(viewingFriend.secretMessage);
                    setIsEditingMessage(!isEditingMessage);
                  }}
                  className="text-xs font-mono-tech text-cyan-400 hover:text-cyan-200 flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800/80 border border-cyan-500/40"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isEditingMessage ? 'CANCEL' : 'EDIT MESSAGE'}</span>
                </button>
              </div>

              {isEditingMessage ? (
                <div className="space-y-3 bg-[#020617] p-4 rounded-2xl border border-pink-500/60">
                  <textarea
                    value={editedMessageText}
                    onChange={(e) => setEditedMessageText(e.target.value)}
                    rows={4}
                    className="w-full bg-slate-900 border border-pink-500/40 rounded-xl p-3 text-sm text-slate-100 font-sans focus:outline-none focus:border-pink-400"
                    placeholder="Write a custom message for this friend..."
                  />
                  <button
                    onClick={handleSaveMessage}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-orbitron font-bold text-xs flex items-center gap-1.5 hover:from-pink-400 hover:to-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.4)]"
                  >
                    <Check className="w-4 h-4" />
                    <span>SAVE MESSAGE</span>
                  </button>
                </div>
              ) : (
                <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-pink-950/50 via-purple-950/30 to-slate-900 border border-pink-500/60 shadow-[0_0_25px_rgba(244,63,94,0.2)]">
                  <div className="absolute top-2 right-3 text-3xl opacity-25 select-none">🌸</div>
                  <p className="text-base sm:text-lg leading-relaxed text-pink-100 font-medium tracking-wide text-center italic">
                    {viewingFriend.secretMessage}
                  </p>
                </div>
              )}

              {/* Special Button for Himanshi Ji */}
              {(viewingFriend.name.toLowerCase().includes('himanshi') || viewingFriend.id === 'f2') && (
                <div className="mt-5 text-center">
                  <button
                    id="btn-himanshi-shayari-open"
                    onClick={() => {
                      playSuccessChime();
                      setShowHimanshiShayari(true);
                    }}
                    className="w-full sm:w-auto px-6 sm:px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-orbitron font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-3 mx-auto hover:from-pink-400 hover:to-purple-500 transition-all duration-300 shadow-[0_0_35px_rgba(244,63,94,0.7)] border-2 border-pink-300/60 animate-bounce cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                    <span>🌸 PLEASE HIMANSHI JI CLICK THIS 💖</span>
                    <Heart className="w-5 h-5 text-pink-200 fill-pink-200 animate-pulse" />
                  </button>
                </div>
              )}

              {/* Special Button for Anju (Khattacwal) */}
              {(viewingFriend.name.toLowerCase().includes('anju') || viewingFriend.name.toLowerCase().includes('anjali') || viewingFriend.id === 'f5') && (
                <div className="mt-5 text-center">
                  <button
                    id="btn-anju-celebration-open"
                    onClick={() => {
                      playSuccessChime();
                      setShowAnjuModal(true);
                    }}
                    className="w-full sm:w-auto px-6 sm:px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-amber-500 to-pink-500 text-slate-950 font-orbitron font-extrabold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-3 mx-auto hover:from-yellow-300 hover:to-pink-400 transition-all duration-300 shadow-[0_0_35px_rgba(250,204,21,0.7)] border-2 border-yellow-300 animate-bounce cursor-pointer"
                  >
                    <span className="text-lg">🍋</span>
                    <span>PLEASE KHATTACHWAL CLICK THIS ✨</span>
                    <Sparkles className="w-5 h-5 text-slate-950 animate-spin" />
                  </button>
                </div>
              )}

              {/* Special Button for Pinki (BSP) */}
              {(viewingFriend.name.toLowerCase().includes('pinki') || viewingFriend.id === 'f1') && (
                <div className="mt-5 text-center">
                  <button
                    id="btn-pinki-celebration-open"
                    onClick={() => {
                      playSuccessChime();
                      setShowPinkiModal(true);
                    }}
                    className="w-full sm:w-auto px-6 sm:px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-orbitron font-extrabold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-3 mx-auto hover:from-rose-500 hover:to-amber-400 transition-all duration-300 shadow-[0_0_35px_rgba(244,63,94,0.75)] border-2 border-rose-300 animate-bounce cursor-pointer"
                  >
                    <span className="text-lg">👑</span>
                    <span>CLICK PINKI PLEASE ❤️</span>
                    <Heart className="w-5 h-5 text-pink-200 fill-pink-200 animate-pulse" />
                  </button>
                </div>
              )}

              {/* Special Button for Divya (Devi & Don) */}
              {(viewingFriend.name.toLowerCase().includes('divya') || viewingFriend.id === 'f3') && (
                <div className="mt-5 text-center">
                  <button
                    id="btn-divya-celebration-open"
                    onClick={() => {
                      playSuccessChime();
                      setShowDivyaModal(true);
                    }}
                    className="w-full sm:w-auto px-6 sm:px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 text-white font-orbitron font-extrabold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-3 mx-auto hover:from-purple-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_35px_rgba(168,85,247,0.75)] border-2 border-purple-300 animate-bounce cursor-pointer"
                  >
                    <span className="text-lg">👑</span>
                    <span>PLEASE DIVYA DEVI CLICK THIS ✨</span>
                    <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                  </button>
                </div>
              )}

              {/* PROMINENT "REPLY IS HITESH" BUTTON IN UNLOCKED MODAL */}
              <div className="mt-6 pt-5 border-t-2 border-pink-500/40 text-center space-y-2">
                <button
                  id={`btn-reply-is-hitesh-${viewingFriend.name.toLowerCase()}`}
                  onClick={() => {
                    handleOpenReplyModal(viewingFriend.name, viewingFriend.passcode, viewingFriend.id);
                  }}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-pink-500 to-rose-500 text-white font-orbitron font-extrabold text-sm sm:text-base tracking-wider flex items-center justify-center gap-3 shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:shadow-[0_0_45px_rgba(244,63,94,0.8)] hover:scale-[1.02] active:scale-[0.98] transition-all border-2 border-cyan-300 animate-pulse cursor-pointer"
                >
                  <Send className="w-5 h-5 text-yellow-300 animate-bounce" />
                  <span>💌 REPLY IS HITESH / REPLY TO HITESH 🚀</span>
                  <Heart className="w-5 h-5 text-pink-200 fill-pink-200" />
                </button>
                <p className="text-[11px] font-mono-tech text-cyan-300">
                  Password daal kar Hitesh ko apna reply message bhejein (Hitesh ke private Admin Panel par deliver hoga 🚀)
                </p>
              </div>

            </div>

            {/* Bottom Celebration Button */}
            <div className="flex items-center justify-center gap-3 pt-3">
              <button
                onClick={() => {
                  triggerCelebration();
                  playSuccessChime();
                }}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-orbitron font-bold text-xs flex items-center gap-2 hover:from-pink-400 hover:to-rose-400 transition-all shadow-[0_0_20px_rgba(244,63,94,0.5)] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>SHOWER LOVE & FLOWERS 🌸💖</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DEDICATED EXCLUSIVE SHAYARI MODAL FOR HIMANSHI JI */}
      <HimanshiShayariModal
        isOpen={showHimanshiShayari}
        onClose={() => setShowHimanshiShayari(false)}
      />

      {/* DEDICATED EXCLUSIVE CELEBRATION MODAL FOR ANJU (KHATTACHWAL) */}
      <AnjuCelebrationModal
        isOpen={showAnjuModal}
        onClose={() => setShowAnjuModal(false)}
      />

      {/* DEDICATED EXCLUSIVE CELEBRATION MODAL FOR PINKI (BSP) */}
      <PinkiCelebrationModal
        isOpen={showPinkiModal}
        onClose={() => setShowPinkiModal(false)}
      />

      {/* DEDICATED EXCLUSIVE CELEBRATION MODAL FOR DIVYA (GOOD SISTER & FRIEND) */}
      <DivyaCelebrationModal
        isOpen={showDivyaModal}
        onClose={() => setShowDivyaModal(false)}
      />

      {/* GLOBAL REPLY TO HITESH MODAL */}
      <ReplyToHiteshModal
        isOpen={showReplyModal}
        onClose={() => setShowReplyModal(false)}
        defaultFriendName={replyContext.name}
        defaultPasscode={replyContext.passcode}
        friendId={replyContext.id}
      />

    </div>
  );
};
