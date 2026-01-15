export enum SocialPlatform {
  General = 'General',
  Youtube = 'Youtube',
  Instagram = 'Instagram',
  Tiktok = 'Tiktok',
  Twitter = 'Twitter',
  Facebook = 'Facebook',
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPremium?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  platform: SocialPlatform;
  content: string;
  image?: string;
  video?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isShort?: boolean;
}

export interface Game {
  id: string;
  title: string;
  image: string;
  category: string;
  rating: number;
  downloadSize?: string;
  playUrl?: string; // Link to play the game
}

export interface Channel {
  id: string;
  name: string;
  category: 'Sports' | 'Variety' | 'Movies' | 'News';
  image: string;
  isLive: boolean;
  streamUrl?: string; // Link to watch
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isAi?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'message' | 'system' | 'payment';
  text: string;
  timestamp: string;
  read: boolean;
  avatar?: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  image: string;
  isPremium: boolean;
  subscriptionPrice?: number;
}
