import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Youtube, 
  Instagram, 
  Twitter, 
  Facebook, 
  Video, 
  Gamepad2, 
  Tv, 
  MessageCircle, 
  PenTool,
  LogOut,
  Users,
  Bell,
  Camera,
  Radio,
  Clock,
  Search
} from 'lucide-react';

interface NavigationProps {
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ onLogout }) => {
  const navItems = [
    { name: 'Feed Geral', path: '/feed', icon: Home, color: 'text-blue-400' },
    { name: 'Pesquisar Pessoas', path: '/search', icon: Search, color: 'text-indigo-400' },
    { name: 'TV Ao Vivo', path: '/live', icon: Radio, color: 'text-yellow-400', badge: 'AO VIVO' },
    { name: 'Estúdio', path: '/studio', icon: Camera, color: 'text-purple-500' },
    { name: 'Histórico', path: '/history', icon: Clock, color: 'text-slate-300' },
    { name: 'Comunidades', path: '/communities', icon: Users, color: 'text-pink-500' },
    { name: 'Notificações', path: '/notifications', icon: Bell, color: 'text-yellow-400', badge: 2 },
    { name: 'Bloggers', path: '/blog', icon: PenTool, color: 'text-orange-400' },
    { name: 'YouTube', path: '/social/youtube', icon: Youtube, color: 'text-red-500' },
    { name: 'Instagram', path: '/social/instagram', icon: Instagram, color: 'text-pink-500' },
    { name: 'TikTok', path: '/social/tiktok', icon: Video, color: 'text-cyan-400' },
    { name: 'Twitter', path: '/social/twitter', icon: Twitter, color: 'text-sky-400' },
    { name: 'Facebook', path: '/social/facebook', icon: Facebook, color: 'text-blue-600' },
    { name: 'Chat', path: '/chat', icon: MessageCircle, color: 'text-green-400' },
    { name: 'Jogos', path: '/games', icon: Gamepad2, color: 'text-purple-400' },
    { name: 'Canais & VOD', path: '/tv', icon: Tv, color: 'text-slate-400' },
  ];

  return (
    <nav className="hidden md:flex flex-col w-64 bg-surface border-r border-slate-700 h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          OmniMedia
        </h1>
      </div>
      
      <div className="flex-1 overflow-y-auto px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative
              ${isActive ? 'bg-slate-700/50 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-700/30 hover:text-slate-200'}
            `}
          >
            <item.icon className={`w-5 h-5 ${item.color}`} />
            <span className="font-medium">{item.name}</span>
            {item.badge && (
              <span className={`absolute right-4 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ${item.badge === 'AO VIVO' ? 'bg-red-600 animate-pulse' : 'bg-red-500'}`}>
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-700">
        <button 
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;