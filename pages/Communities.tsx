import React, { useState } from 'react';
import { Users, Search, Lock, UserPlus, Star, DollarSign, X, Check, Plus } from 'lucide-react';
import { Community, Post, SocialPlatform } from '../types';
import PostCard from '../components/PostCard';
import PaymentModal from '../components/PaymentModal';

const INITIAL_COMMUNITIES: Community[] = [
  { id: 'c1', name: 'Devs Brasil', description: 'Tudo sobre programação e tecnologia.', memberCount: 15400, image: 'https://picsum.photos/seed/devs/400/200', isPremium: false },
  { id: 'c2', name: 'Gamer Elite VIP', description: 'Dicas pro-player, sorteios e campeonatos.', memberCount: 2300, image: 'https://picsum.photos/seed/gamers/400/200', isPremium: true, subscriptionPrice: 19.90 },
  { id: 'c3', name: 'Cinema & Pipoca', description: 'Discussions sobre os últimos lançamentos.', memberCount: 8900, image: 'https://picsum.photos/seed/cinema/400/200', isPremium: false },
  { id: 'c4', name: 'Investidores Crypto', description: 'Análises de mercado em tempo real.', memberCount: 5600, image: 'https://picsum.photos/seed/crypto/400/200', isPremium: true, subscriptionPrice: 49.90 },
];

const COMMUNITY_POSTS: Post[] = [
  { id: '101', userId: 'u10', userName: 'Tech Lead', userAvatar: 'https://picsum.photos/seed/u10/100', platform: SocialPlatform.Facebook, content: 'Alguém já testou a nova biblioteca de IA do Google?', likes: 45, comments: 12, timestamp: '10min atrás' },
  { id: '102', userId: 'u11', userName: 'Junior Dev', userAvatar: 'https://picsum.photos/seed/u11/100', platform: SocialPlatform.Twitter, content: 'Finalmente consegui meu primeiro emprego! 🚀', likes: 230, comments: 56, timestamp: '1h atrás' }
];

const Communities: React.FC = () => {
  const [communities, setCommunities] = useState<Community[]>(INITIAL_COMMUNITIES);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentType, setPaymentType] = useState<'donation' | 'subscription'>('donation');
  const [joinedCommunities, setJoinedCommunities] = useState<Set<string>>(new Set());
  
  // Create Community State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newComName, setNewComName] = useState('');
  const [newComDesc, setNewComDesc] = useState('');
  const [newComPremium, setNewComPremium] = useState(false);

  const openPayment = (type: 'donation' | 'subscription') => {
    setPaymentType(type);
    setShowPayment(true);
  };

  const handleJoin = (id: string) => {
    setJoinedCommunities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleCreateCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    const newCommunity: Community = {
      id: `c-${Date.now()}`,
      name: newComName,
      description: newComDesc,
      memberCount: 1,
      image: `https://picsum.photos/seed/${newComName}/400/200`,
      isPremium: newComPremium,
      subscriptionPrice: newComPremium ? 29.90 : undefined
    };

    setCommunities([newCommunity, ...communities]);
    setJoinedCommunities(prev => new Set(prev).add(newCommunity.id));
    setShowCreateModal(false);
    setNewComName('');
    setNewComDesc('');
    setNewComPremium(false);
  };

  if (selectedCommunity) {
    const isJoined = joinedCommunities.has(selectedCommunity.id);

    return (
      <div className="max-w-4xl mx-auto pb-24">
        {/* Community Header */}
        <div className="relative h-64 w-full">
          <img src={selectedCommunity.image} className="w-full h-full object-cover" alt="Cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
             <button onClick={() => setSelectedCommunity(null)} className="text-sm text-slate-300 hover:text-white mb-2">← Voltar para Comunidades</button>
             <div className="flex justify-between items-end">
               <div>
                 <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                   {selectedCommunity.name}
                   {selectedCommunity.isPremium && <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />}
                 </h1>
                 <p className="text-slate-300 mt-1 max-w-xl">{selectedCommunity.description}</p>
                 <p className="text-sm text-slate-400 mt-2 flex items-center gap-1">
                   <Users className="w-4 h-4" /> {selectedCommunity.memberCount.toLocaleString()} membros
                 </p>
               </div>
               <div className="flex gap-2">
                 <button 
                  onClick={() => handleJoin(selectedCommunity.id)}
                  className={`px-6 py-2 rounded-xl font-bold shadow-lg transition-colors flex items-center gap-2 ${
                    isJoined 
                      ? 'bg-slate-700 text-green-400 border border-green-500/50' 
                      : 'bg-primary hover:bg-primary/90 text-white'
                  }`}
                 >
                   {isJoined ? (
                     <>
                       <Check className="w-4 h-4" /> Participando
                     </>
                   ) : 'Participar'}
                 </button>
                 
                 {selectedCommunity.isPremium ? (
                   <button 
                    onClick={() => openPayment('subscription')}
                    className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
                   >
                     <Lock className="w-4 h-4" /> Assinar (R$ {selectedCommunity.subscriptionPrice})
                   </button>
                 ) : (
                    <button 
                      onClick={() => openPayment('donation')}
                      className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg transition-colors flex items-center gap-2"
                    >
                      <DollarSign className="w-4 h-4 text-green-400" /> Apoiar
                    </button>
                 )}
               </div>
             </div>
          </div>
        </div>

        {/* Feed */}
        <div className="max-w-2xl mx-auto p-4 space-y-6 mt-4">
          <h2 className="text-xl font-bold text-white mb-4">Discussões Recentes</h2>
          {isJoined && (
            <div className="bg-surface rounded-xl p-4 border border-slate-700 mb-6 flex gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-white">V</div>
              <input type="text" placeholder="Comece uma discussão..." className="flex-1 bg-dark border border-slate-600 rounded-lg px-4 focus:outline-none focus:border-primary text-white" />
            </div>
          )}
          {COMMUNITY_POSTS.map(post => (
            <PostCard key={post.id} post={post} onDonate={() => openPayment('donation')} />
          ))}
        </div>

        <PaymentModal 
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          recipientName={selectedCommunity.name}
          type={paymentType}
          price={selectedCommunity.subscriptionPrice}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto pb-24">
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-2">
            <Users className="text-pink-500" /> Comunidades
          </h1>
          <p className="text-slate-400">Encontre sua tribo e conecte-se com pessoas como você.</p>
        </div>
        <div className="relative w-full md:w-auto flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-slate-500 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Buscar grupos..." 
              className="w-full md:w-64 bg-surface border border-slate-700 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:border-pink-500"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center text-center hover:border-white/20 transition-all cursor-pointer group h-full min-h-[250px]"
        >
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Criar Comunidade</h3>
          <p className="text-sm text-slate-300">Comece seu próprio grupo e monetise seu conteúdo.</p>
        </div>

        {communities.map((community) => (
          <div 
            key={community.id} 
            onClick={() => setSelectedCommunity(community)}
            className="bg-surface rounded-2xl overflow-hidden border border-slate-700 hover:border-pink-500/50 transition-all cursor-pointer group shadow-lg flex flex-col h-full"
          >
            <div className="h-32 overflow-hidden relative flex-shrink-0">
              <img src={community.image} alt={community.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {community.isPremium && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                  <Star className="w-3 h-3 fill-black" /> VIP
                </div>
              )}
              {joinedCommunities.has(community.id) && (
                 <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                  <Check className="w-3 h-3" /> Membro
                </div>
              )}
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{community.name}</h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">{community.description}</p>
              <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-700 pt-3 mt-auto">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" /> {community.memberCount.toLocaleString()}
                </span>
                <span className="text-primary group-hover:underline">Ver comunidade →</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Community Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-surface border border-slate-700 w-full max-w-md rounded-2xl p-6 relative shadow-2xl animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowCreateModal(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Users className="text-primary" /> Nova Comunidade
            </h2>

            <form onSubmit={handleCreateCommunity} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Nome da Comunidade</label>
                <input 
                  type="text" 
                  required
                  value={newComName}
                  onChange={(e) => setNewComName(e.target.value)}
                  className="w-full bg-dark border border-slate-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary"
                  placeholder="Ex: Fãs de Tecnologia"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Descrição</label>
                <textarea 
                  required
                  value={newComDesc}
                  onChange={(e) => setNewComDesc(e.target.value)}
                  className="w-full bg-dark border border-slate-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary h-24 resize-none"
                  placeholder="Sobre o que é este grupo?"
                />
              </div>

              <div className="flex items-center gap-3 bg-dark/50 p-3 rounded-xl border border-slate-700">
                <input 
                  type="checkbox" 
                  id="premium"
                  checked={newComPremium}
                  onChange={(e) => setNewComPremium(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="premium" className="text-sm text-slate-300 flex-1 cursor-pointer">
                  <span className="font-bold text-white block">Comunidade Premium</span>
                  Cobrar assinatura para acesso (simulado)
                </label>
                <Star className={`w-5 h-5 ${newComPremium ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} />
              </div>

              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-primary/25 hover:opacity-90 transition-all mt-4"
              >
                Criar Comunidade
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Communities;