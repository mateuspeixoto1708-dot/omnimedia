import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { Post, SocialPlatform } from '../types';

interface FeedContextType {
  posts: Post[];
  addPost: (post: Post) => void;
}

const FeedContext = createContext<FeedContextType | undefined>(undefined);

export const useFeed = () => {
  const context = useContext(FeedContext);
  if (!context) {
    throw new Error('useFeed must be used within a FeedProvider');
  }
  return context;
};

const generateInitialPosts = (count: number): Post[] => {
  const users = [
    'Ana Silva', 'Tech Gaming', 'Carlos Humor', 'Dev Community', 'Maria Vlogs', 'João Paulo', 'Gamer Pro', 
    'Influencer Top', 'Chef Cozinha', 'Viajante 360', 'Beatriz Lifestyle', 'Lucas Fitness', 'Fernanda Beauty',
    'Rafael Music', 'Julia Dance', 'Pedro Photographer', 'Amanda Arts', 'Bruno Tech', 'Carla News', 'Diego Sports',
    'Elena Yoga', 'Felipe Skate', 'Gabriela Make', 'Hugo Comedy', 'Isabela Student', 'Jorge Teacher'
  ];
  
  const platforms = Object.values(SocialPlatform);
  
  const contents = [
    'Dia incrível com os amigos! 🏖️', 
    'Confiram esse novo vídeo! 🎥', 
    'Alguém viu isso? 😂', 
    'Notícia urgente do mundo tech! 💻', 
    'Fim de semana perfeito ❤️',
    'Simplesmente épico!',
    'Não acredito que isso aconteceu 😱',
    'Bom dia galera! ☀️',
    'Novo setup de trabalho 🖥️',
    'Receita nova no canal 🍳',
    'Treino pago! 💪',
    'Show inesquecível ontem a noite 🎸',
    'Olha essa vista! 🏔️',
    'Almoço de domingo em família 🍝',
    'Meu novo pet 🐶',
    'Dica rápida de produtividade ⚡',
    'Bastidores da gravação 🎬',
    'Café e código ☕',
    'Feliz aniversário para mim! 🎂',
    'Amei esse look novo 👗'
  ];

  return Array.from({ length: count }, (_, i) => {
    const uniqueId = `v-${i}-${Math.random().toString(36).substring(7)}`;
    const hasVideo = Math.random() > 0.8; // 20% video chance
    const platform = platforms[i % platforms.length];
    
    // Attempt to make images look more like "people" by using specific seeds or logic, 
    // although picsum is random, changing seeds per user helps consistency.
    const userIndex = i % users.length;

    return {
      id: `post-${i}-${Date.now()}`,
      userId: `u-${userIndex}`,
      userName: users[userIndex],
      userAvatar: `https://picsum.photos/seed/user${userIndex}/100`,
      platform: platform,
      content: contents[i % contents.length],
      // Using 'people' in seed might not work with picsum directly, but unique seeds ensure variety
      image: `https://picsum.photos/seed/post_people_${i}/600/600`, 
      video: hasVideo ? `https://www.youtube.com/watch?v=VIDEO_ID_${uniqueId}` : undefined,
      isShort: platform === SocialPlatform.Tiktok || (platform === SocialPlatform.Youtube && Math.random() > 0.5),
      likes: Math.floor(Math.random() * 5000) + 50,
      comments: Math.floor(Math.random() * 500) + 10,
      timestamp: `${Math.floor(Math.random() * 24)}h atrás`
    };
  });
};

export const FeedProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Generate 800 posts initially (500 prev + 300 new)
  const [posts, setPosts] = useState<Post[]>(() => generateInitialPosts(800));

  const addPost = (newPost: Post) => {
    // Add to the TOP of the feed
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  return (
    <FeedContext.Provider value={{ posts, addPost }}>
      {children}
    </FeedContext.Provider>
  );
};