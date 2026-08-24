import React, { useState, useEffect, useCallback } from 'react';
import {
  Shield,
  ShieldCheck,
  Lock,
  KeyRound,
  Trash2,
  CheckCheck,
  RefreshCw,
  Search,
  MessageSquare,
  Sparkles,
  Copy,
  Check,
  Clock,
  X,
  AlertTriangle,
  Download,
  Cloud,
} from 'lucide-react';
import { playCyberBeep, playSuccessChime } from '../utils/audioSynth';
import { FriendReply } from '../types';
import confetti from 'canvas-confetti';
import { db } from '../lib/firebase';
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  getDocs,
} from 'firebase/firestore';

interface AdminHiteshPanelProps {
  onClose?: () => void;
}

const LOCAL_STORAGE_KEY = 'hitesh_all_replies_store';

export const AdminHiteshPanel: React.FC<AdminHiteshPanelProps> = ({ onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('hk_admin_session') === 'true';
  });
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Replies State
  const [replies, setReplies] = useState<FriendReply[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<string>('');

  // Real-time Firestore sync & fallback merge
  const fetchReplies = useCallback(async () => {
    setIsLoading(true);
    let combinedReplies: FriendReply[] = [];

    // 1. Get from LocalStorage
    try {
      const localData: FriendReply[] = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_KEY) || '[]'
      );
      if (Array.isArray(localData)) {
        combinedReplies = [...localData];
      }
    } catch {}

    // 2. Fetch from Cloud Firestore
    try {
      const querySnapshot = await getDocs(collection(db, 'replies'));
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data() as FriendReply;
        const index = combinedReplies.findIndex((r) => r.id === data.id);
        if (index >= 0) {
          combinedReplies[index] = data;
        } else {
          combinedReplies.push(data);
        }
      });
    } catch (fsErr) {
      console.log('Firestore fetch notice:', fsErr);
    }

    // 3. Fetch from Backend API (if local dev server active)
    try {
      const res = await fetch('/api/replies');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.replies)) {
          const existingIds = new Set(combinedReplies.map((r) => r.id));
          for (const sReply of data.replies) {
            if (!existingIds.has(sReply.id)) {
              combinedReplies.push(sReply);
              existingIds.add(sReply.id);
            }
          }
        }
      }
    } catch (err) {
      console.log('Backend sync notice (offline mode active):', err);
    }

    // Sort by latest first
    combinedReplies.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    setReplies(combinedReplies);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(combinedReplies));
    setIsLoading(false);
    setLastRefreshed(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' }));
  }, []);

  // Initial load and Realtime Firestore onSnapshot Listener
  useEffect(() => {
    if (!isAuthenticated) return;

    fetchReplies();

    // Listen to real-time additions/deletions on Firestore
    const unsubscribe = onSnapshot(
      collection(db, 'replies'),
      (snapshot) => {
        const cloudReplies: FriendReply[] = [];
        snapshot.forEach((d) => {
          cloudReplies.push(d.data() as FriendReply);
        });

        if (cloudReplies.length > 0) {
          cloudReplies.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          setReplies(cloudReplies);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cloudReplies));
          setLastRefreshed(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' }));
        }
      },
      (error) => {
        console.warn('Real-time listener notice:', error);
      }
    );

    const handleReplyEvent = () => fetchReplies();
    window.addEventListener('hitesh_reply_updated', handleReplyEvent);

    return () => {
      unsubscribe();
      window.removeEventListener('hitesh_reply_updated', handleReplyEvent);
    };
  }, [isAuthenticated, fetchReplies]);

  // Handle Admin Login (Password: 'hk', kept secret without showing to user)
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setAuthError(null);

    const cleanPass = adminPassword.trim().toLowerCase();

    setTimeout(() => {
      setIsVerifying(false);
      if (cleanPass === 'hk') {
        playSuccessChime();
        setIsAuthenticated(true);
        sessionStorage.setItem('hk_admin_session', 'true');
        confetti({
          particleCount: 60,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#06b6d4', '#f59e0b', '#10b981', '#ffffff'],
        });
      } else {
        playCyberBeep(250, 0.2);
        setAuthError('ACCESS DENIED: Invalid Password.');
      }
    }, 200);
  };

  const handleLogout = () => {
    playCyberBeep(400, 0.08);
    setIsAuthenticated(false);
    sessionStorage.removeItem('hk_admin_session');
    setAdminPassword('');
  };

  // Mark reply as read
  const handleMarkAsRead = async (id: string) => {
    playCyberBeep(650, 0.05);
    const updated = replies.map((r) => (r.id === id ? { ...r, read: true } : r));
    setReplies(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

    // Update Firestore
    try {
      await updateDoc(doc(db, 'replies', id), { read: true });
    } catch {}

    try {
      await fetch(`/api/replies/${id}/read`, { method: 'PATCH' });
    } catch {}
  };

  // Delete a single reply
  const handleDeleteReply = async (id: string) => {
    if (!window.confirm('Kya aap is reply message ko permanent delete karna chahte hain?')) return;
    playCyberBeep(350, 0.1);

    const updated = replies.filter((r) => r.id !== id);
    setReplies(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

    // Delete from Firestore
    try {
      await deleteDoc(doc(db, 'replies', id));
    } catch (fsErr) {
      console.warn('Firestore delete notice:', fsErr);
    }

    try {
      await fetch(`/api/replies/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.log('Delete notice:', err);
    }
  };

  // Clear all replies
  const handleClearAll = async () => {
    if (!window.confirm('Warning: Kya aap saare replies permanent delete karna chahte hain?')) return;
    playCyberBeep(300, 0.2);

    const oldReplies = [...replies];
    setReplies([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);

    // Delete all from Firestore
    try {
      for (const r of oldReplies) {
        await deleteDoc(doc(db, 'replies', r.id));
      }
    } catch {}

    try {
      await fetch('/api/admin/clear-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: 'hk' }),
      });
    } catch {}
  };

  // Copy single message text
  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    playCyberBeep(800, 0.05);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Export all replies as JSON file backup
  const handleExportBackup = () => {
    playCyberBeep(700, 0.08);
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(replies, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `hitesh_friends_replies_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Filtered replies
  const filteredReplies = replies.filter((reply) => {
    const matchesSearch =
      reply.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reply.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reply.passcodeUsed.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilter === 'unread') return !reply.read;
    if (selectedFilter === 'read') return reply.read;
    if (selectedFilter !== 'all') {
      return (
        reply.senderName.toLowerCase().includes(selectedFilter.toLowerCase()) ||
        reply.passcodeUsed.toLowerCase().includes(selectedFilter.toLowerCase())
      );
    }
    return true;
  });

  const unreadCount = replies.filter((r) => !r.read).length;

  // -------------------------------------------------------------
  // 1. SECRET LOGIN GATE (Password kept private, NOT shown on screen)
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="py-12 px-4 max-w-lg mx-auto font-sans">
        <div className="relative rounded-3xl bg-[#090e1a] border-2 border-cyan-500 p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.4)] text-slate-100">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400 mx-auto mb-3 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <Shield className="w-8 h-8 animate-pulse" />
            </div>
            <div className="text-[11px] font-mono-tech text-cyan-400 tracking-widest uppercase">
              CONFIDENTIAL // ROOT CONTROL
            </div>
            <h2 className="font-orbitron text-2xl sm:text-3xl font-bold text-white mt-1">
              HITESH <span className="text-cyan-400">ADMIN PORTAL</span>
            </h2>
            <p className="text-xs font-mono-tech text-slate-400 mt-1">
              Enter master password to access received friends&apos; replies &amp; inbox.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono-tech text-slate-300 mb-1.5 flex items-center justify-between">
                <span>ENTER ADMIN PASSWORD:</span>
                <span className="text-cyan-400/80 font-mono text-[11px]">MASTER KEY REQUIRED</span>
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    if (authError) setAuthError(null);
                  }}
                  placeholder="Enter secret passcode..."
                  autoFocus
                  className="w-full px-4 py-3.5 rounded-xl bg-[#020617] border border-cyan-500/70 text-cyan-100 font-mono-tech text-base focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30 placeholder:text-slate-600"
                />
                <KeyRound className="w-5 h-5 text-cyan-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-950/90 border border-rose-500/80 text-rose-300 text-xs font-mono-tech flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isVerifying || !adminPassword.trim()}
              className="w-full py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-orbitron font-bold text-xs sm:text-sm tracking-wider hover:bg-cyan-400 transition-all shadow-[0_0_25px_rgba(6,182,212,0.5)] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isVerifying ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>VERIFYING CREDENTIALS...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>UNLOCK ADMIN DASHBOARD</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <span className="text-[11px] font-mono-tech text-slate-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Permanent Database // Local &amp; Server Storage Active</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 2. AUTHENTICATED ADMIN DASHBOARD
  // -------------------------------------------------------------
  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-sans">
      
      {/* Top Banner */}
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#09152b] via-[#111c38] to-[#09152b] border-2 border-cyan-500/80 p-5 sm:p-6 shadow-[0_0_40px_rgba(6,182,212,0.3)] flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shrink-0 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <ShieldCheck className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-400 text-cyan-300 font-mono-tech text-[10px] font-bold">
                ROOT_ADMIN: HITESH
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono-tech text-emerald-400">AUTO-SAVED INBOX</span>
            </div>
            <h2 className="font-orbitron text-xl sm:text-2xl font-bold text-white mt-1">
              FRIENDS REPLIES &amp; INBOX CENTER
            </h2>
            <p className="text-xs font-mono-tech text-slate-300 mt-0.5 flex items-center gap-1.5 justify-center md:justify-start">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>All replies are securely saved directly in this Admin panel.</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center">
          <button
            onClick={fetchReplies}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-cyan-500/50 text-cyan-300 font-mono-tech text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            title="Refresh messages"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleExportBackup}
            disabled={replies.length === 0}
            className="px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 font-mono-tech text-xs flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
            title="Export Backup"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>

          <button
            onClick={handleClearAll}
            disabled={replies.length === 0}
            className="px-3.5 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-rose-300 font-mono-tech text-xs flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-mono-tech text-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Lock Admin</span>
          </button>
        </div>

      </div>

      {/* Stats Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-mono-tech">
        <div className="p-4 rounded-xl bg-[#090e1a] border border-cyan-900/80">
          <span className="text-[10px] text-slate-400 uppercase block">TOTAL REPLIES:</span>
          <span className="text-2xl font-orbitron font-bold text-cyan-400">{replies.length}</span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-pink-900/80">
          <span className="text-[10px] text-slate-400 uppercase block">UNREAD MESSAGES:</span>
          <span className="text-2xl font-orbitron font-bold text-pink-400">{unreadCount}</span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-emerald-900/80">
          <span className="text-[10px] text-slate-400 uppercase block">CLOUD DATABASE:</span>
          <span className="text-xs text-emerald-300 font-bold mt-1 block flex items-center gap-1.5">
            <Cloud className="w-3.5 h-3.5 text-emerald-400" />
            <span>FIRESTORE LIVE</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase block">LAST CHECKED:</span>
          <span className="text-xs text-slate-300 font-mono-tech mt-1 block">{lastRefreshed || 'Just now'}</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, passcode or text..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0b1120] border border-cyan-900/80 text-xs font-mono-tech text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Friend Tags */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1">
          {['all', 'unread', 'Pinki', 'Himanshi', 'Divya', 'Akash', 'Anju'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedFilter(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech whitespace-nowrap transition-all cursor-pointer ${
                selectedFilter.toLowerCase() === tag.toLowerCase()
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tag === 'all' ? 'All Replies' : tag === 'unread' ? 'Unread' : tag}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List */}
      {filteredReplies.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-[#090e1a]/80 border border-cyan-900/60 font-mono-tech space-y-3">
          <MessageSquare className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-300">Abhi tak koi reply nahi aaya hai</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Jab bhi aapke dost &quot;Reply to Hitesh&quot; par click karke apna reply bhejenge, vo yahan real-time live save ho jayega aur aap yahan se padh aur delete bhi kar sakte hain!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReplies.map((reply) => {
            const isUnread = !reply.read;

            return (
              <div
                key={reply.id}
                className={`relative rounded-2xl border transition-all p-5 ${
                  isUnread
                    ? 'bg-gradient-to-r from-[#170e28] via-[#0d1428] to-[#090e1a] border-pink-500/70 shadow-[0_0_25px_rgba(244,63,94,0.25)]'
                    : 'bg-[#090e1a] border-cyan-900/80 hover:border-cyan-700/80'
                }`}
              >
                {/* Unread Ping Badge */}
                {isUnread && (
                  <span className="absolute top-4 right-4 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500" />
                  </span>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-orbitron font-bold text-sm shadow-md shrink-0">
                      {reply.senderName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-orbitron text-lg font-bold text-white tracking-wide">
                          {reply.senderName}
                        </h4>
                        <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                          Passcode: {reply.passcodeUsed}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono-tech text-slate-400 flex items-center gap-1.5 mt-0.5">
                        <Clock className="w-3 h-3 text-slate-500" />
                        {new Date(reply.createdAt).toLocaleString('en-IN', {
                          timeZone: 'Asia/Kolkata',
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {isUnread && (
                      <button
                        onClick={() => handleMarkAsRead(reply.id)}
                        className="px-3 py-1 rounded-lg bg-pink-950/80 hover:bg-pink-900 border border-pink-500/50 text-pink-300 text-[11px] font-mono-tech flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Mark Read</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleCopyMessage(reply.id, reply.message)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-xs font-mono-tech"
                      title="Copy message"
                    >
                      {copiedId === reply.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    {/* Delete Message Button */}
                    <button
                      onClick={() => handleDeleteReply(reply.id)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-300 border border-slate-700/60 hover:border-rose-500/60 transition-all cursor-pointer flex items-center gap-1 text-xs font-mono-tech"
                      title="Delete this message"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                      <span className="text-rose-400">Delete</span>
                    </button>
                  </div>
                </div>

                {/* Message Content */}
                <div className="p-4 rounded-xl bg-[#020617] border border-slate-800 font-sans text-sm sm:text-base text-slate-100 leading-relaxed whitespace-pre-wrap">
                  {reply.message}
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono-tech text-slate-500">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Saved in Hitesh Private Storage</span>
                  </span>
                  <span>ID: {reply.id.substring(0, 12)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
