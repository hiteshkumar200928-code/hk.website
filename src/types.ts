export interface MovieItem {
  id: string;
  title: string;
  category: 'Blockbuster' | 'Fantasy / Sci-Fi' | 'Action / Thriller' | 'Horror / Mystery';
  year?: string;
  iconName?: string;
  tagline: string;
  rating: string;
}

export interface GameItem {
  id: string;
  title: string;
  genre: string;
  platform: string;
  hoursPlayed?: string;
  status: 'Mastered' | 'Active' | 'Legendary';
  description: string;
}

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  albumOrMovie?: string;
  genre: string;
  mood: string;
  vibeColor: string;
  favoriteLine: string;
}

export interface FriendEntry {
  id: string;
  name: string;
  nickname?: string;
  passcode: string;
  image: string;
  role: string;
  friendshipLevel: number; // e.g. 100%
  favoriteGameOrActivity: string;
  secretMessage: string;
  memoryOrNote: string;
  status: 'Online' | 'In Game' | 'AFK' | 'Cyber Sync';
  dateAdded: string;
}

export interface FriendReply {
  id: string;
  senderName: string;
  friendId?: string;
  passcodeUsed: string;
  message: string;
  createdAt: string;
  read: boolean;
  emailSent?: boolean;
}

export type ActiveTab = 'home' | 'about' | 'friends' | 'admin';
