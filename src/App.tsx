import React, { useState, useEffect } from 'react';
import { ActiveTab, FriendEntry } from './types';
import { INITIAL_FRIENDS, HITESH_INFO } from './data/profileData';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FriendsDatabase } from './components/FriendsDatabase';
import { AdminHiteshPanel } from './components/AdminHiteshPanel';
import { AudioPlayerWidget } from './components/AudioPlayerWidget';
import { playCyberBeep } from './utils/audioSynth';
import { Shield } from 'lucide-react';

const FRIENDS_STORAGE_KEY = 'hitesh_cyber_friends_v7_all_heartfelt_notes';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [friends, setFriends] = useState<FriendEntry[]>(() => {
    try {
      const saved = localStorage.getItem(FRIENDS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].passcode) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_FRIENDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(FRIENDS_STORAGE_KEY, JSON.stringify(friends));
    } catch {
      // ignore
    }
  }, [friends]);

  const handleAddFriend = (newFriendData: Omit<FriendEntry, 'id' | 'dateAdded'>) => {
    const entry: FriendEntry = {
      ...newFriendData,
      id: 'f_' + Date.now(),
      dateAdded: new Date().toISOString().split('T')[0],
    };
    setFriends((prev) => [entry, ...prev]);
  };

  const handleEditFriend = (updatedFriend: FriendEntry) => {
    setFriends((prev) =>
      prev.map((f) => (f.id === updatedFriend.id ? updatedFriend : f))
    );
  };

  const handleDeleteFriend = (id: string) => {
    setFriends((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans relative selection:bg-cyan-500 selection:text-black">
      {/* Sci-Fi Canvas Background */}
      <CyberBackground />

      {/* Main Top Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        friendsCount={friends.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {activeTab === 'home' && (
          <HeroSection
            onEnterProfile={() => {
              setActiveTab('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenFriends={() => {
              setActiveTab('friends');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'about' && (
          <AboutSection
            onClose={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToFriends={() => {
              setActiveTab('friends');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'friends' && (
          <FriendsDatabase
            friends={friends}
            onAddFriend={handleAddFriend}
            onEditFriend={handleEditFriend}
            onDeleteFriend={handleDeleteFriend}
          />
        )}

        {activeTab === 'admin' && (
          <AdminHiteshPanel onClose={() => setActiveTab('home')} />
        )}
      </main>

      {/* Futuristic Cyber Footer */}
      <footer className="relative z-10 border-t border-cyan-900/60 bg-[#020617] py-5 px-4 font-mono-tech text-xs text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-white font-orbitron font-semibold text-xs tracking-wider">
              HITESH DIGITAL IDENTITY MATRIX
            </span>
            <span className="text-cyan-400/80">| CLASS 12TH COMMERCE</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>GAMER • CREATOR • DEVELOPER • HACKER</span>
            <button
              onClick={() => {
                playCyberBeep(700, 0.08);
                setActiveTab('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-amber-400/90 hover:text-amber-300 flex items-center gap-1 px-2 py-0.5 rounded bg-amber-950/40 border border-amber-500/30 transition-all cursor-pointer"
            >
              <Shield className="w-3 h-3 text-amber-400" />
              <span>ADMIN_PORTAL</span>
            </button>
            <span className="text-emerald-400 font-bold">NEURAL LINK: 99.8%</span>
          </div>
        </div>
      </footer>

      {/* Interactive Background Music Player & Visualizer - Visible strictly on HOME tab only */}
      {activeTab === 'home' && <AudioPlayerWidget activeTab={activeTab} />}
    </div>
  );
}
