import React from 'react';
import { Heart, MessageCircle, UserPlus, DollarSign, Bell } from 'lucide-react';
import { Notification } from '../types';

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'like', text: 'Ana Silva curtiu sua foto.', timestamp: '2 min atrás', read: false, avatar: 'https://picsum.photos/seed/u1/50' },
  { id: '2', type: 'payment', text: 'Você recebeu uma doação de R$ 50,00 de GamerPro!', timestamp: '15 min atrás', read: false, avatar: 'https://picsum.photos/seed/u2/50' },
  { id: '3', type: 'follow', text: 'Carlos Humor começou a seguir você.', timestamp: '1h atrás', read: true, avatar: 'https://picsum.photos/seed/u3/50' },
  { id: '4', type: 'comment', text: 'Maria Vlogs comentou: "Adorei o vídeo!"', timestamp: '2h atrás', read: true, avatar: 'https://picsum.photos/seed/u5/50' },
  { id: '5', type: 'system', text: 'Bem-vindo ao OmniMedia! Complete seu perfil.', timestamp: '1d atrás', read: true },
];

const Notifications: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart className="w-5 h-5 text-red-500 fill-red-500" />;
      case 'comment': return <MessageCircle className="w-5 h-5 text-blue-400 fill-blue-400" />;
      case 'payment': return <DollarSign className="w-5 h-5 text-yellow-400" />;
      case 'follow': return <UserPlus className="w-5 h-5 text-green-400" />;
      default: return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 pb-24 md:pb-4">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Bell className="text-primary" /> Notificações
        </h1>
        <button className="text-sm text-slate-400 hover:text-white">Marcar todas como lidas</button>
      </header>

      <div className="space-y-2">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div 
            key={notif.id} 
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
              notif.read 
                ? 'bg-transparent border-transparent hover:bg-slate-800/50' 
                : 'bg-surface border-slate-700 shadow-md'
            }`}
          >
            <div className="relative">
              {notif.avatar ? (
                <img src={notif.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-slate-400" />
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 bg-surface rounded-full p-1 border border-slate-700">
                {getIcon(notif.type)}
              </div>
            </div>
            
            <div className="flex-1">
              <p className={`text-sm ${notif.read ? 'text-slate-400' : 'text-white font-medium'}`}>
                {notif.text}
              </p>
              <p className="text-xs text-slate-500 mt-1">{notif.timestamp}</p>
            </div>

            {!notif.read && (
              <div className="w-3 h-3 bg-primary rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;