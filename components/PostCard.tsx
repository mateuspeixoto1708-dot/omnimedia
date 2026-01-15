import React, { useState, useMemo } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Play, DollarSign, Send, ShieldAlert, Ban, Flag, CheckCircle } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onDonate?: (userName: string) => void;
}

const generateRandomComments = () => {
  const users = [
    'GamerPro', 'Ana_Vlogs', 'DevMaster', 'CryptoKing', 'ChefMaria', 'TravelGuy', 'MusicLover', 
    'PedroTech', 'LuizaFit', 'JoaoGame', 'BeatrizArt', 'RafaCode', 'CarlaNews', 'LucasFilm'
  ];
  const phrases = [
    'Incrível! 🤩', 'Muito bom!', 'Adorei isso', 'Top demais 🚀', 'Que legal!', 
    'Parabéns pelo conteúdo', 'Manda salve!', 'Isso aí!', 'Sensacional', 'Quero mais!',
    'Arrasou!', 'Conteúdo de qualidade 👏👏', 'Uau 😮', 'Melhor post do dia', 'Compartilhei!'
  ];
  
  const count = Math.floor(Math.random() * 20) + 5; // 5 to 25 comments
  
  return Array.from({ length: count }, () => ({
    user: users[Math.floor(Math.random() * users.length)],
    text: phrases[Math.floor(Math.random() * phrases.length)]
  }));
};

const PostCard: React.FC<PostCardProps> = ({ post, onDonate }) => {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showSecurityMenu, setShowSecurityMenu] = useState(false);
  const [isQuarantined, setIsQuarantined] = useState(false);
  
  // Initialize with many comments
  const [comments, setComments] = useState<{user: string, text: string}[]>(() => generateRandomComments());
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setIsLiked(true);
    }
  };

  const handleShare = () => {
    const text = `Confira este post de ${post.userName} no OmniMedia!`;
    if (navigator.share) {
      navigator.share({
        title: 'OmniMedia Share',
        text: text,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert('Link copiado para a área de transferência!');
    }
  };

  const handleComment = () => {
    if (!newComment.trim()) return;
    setComments([...comments, { user: 'Você', text: newComment }]);
    setNewComment('');
  };

  const handleReport = (reason: string) => {
    if (window.confirm(`Tem certeza que deseja denunciar este conteúdo por: ${reason}? O sistema antivírus irá analisar.`)) {
      setIsQuarantined(true);
      setShowSecurityMenu(false);
    }
  };

  if (isQuarantined) {
    return (
      <div className="bg-surface/50 border border-red-900/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-2">
        <ShieldAlert className="w-12 h-12 text-red-500" />
        <h3 className="text-red-400 font-bold">Conteúdo em Quarentena</h3>
        <p className="text-slate-500 text-sm">Esta publicação foi removida pelo sistema de segurança para análise de atividade suspeita.</p>
        <button onClick={() => setIsQuarantined(false)} className="text-xs text-slate-600 hover:text-slate-400 underline">
          Desfazer (Modo Debug)
        </button>
      </div>
    );
  }

  return (
    <article className="bg-surface rounded-2xl border border-slate-700 overflow-hidden shadow-lg hover:border-slate-600 transition-colors relative">
      {/* Security Menu Overlay */}
      {showSecurityMenu && (
        <div className="absolute top-12 right-4 z-20 bg-dark border border-slate-600 rounded-xl shadow-2xl w-64 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          <div className="p-3 border-b border-slate-700 bg-slate-800/50">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-3 h-3" /> Central de Segurança
            </h4>
          </div>
          <button onClick={() => handleReport('Spam ou Vírus')} className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2 transition-colors">
            <Ban className="w-4 h-4 text-red-400" /> Reportar Malware/Vírus
          </button>
          <button onClick={() => handleReport('Atividade Criminosa')} className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2 transition-colors">
            <Flag className="w-4 h-4 text-orange-400" /> Denunciar Criminoso
          </button>
          <button onClick={() => setShowSecurityMenu(false)} className="w-full text-center p-2 text-xs text-slate-500 hover:bg-slate-800 border-t border-slate-700">
            Cancelar
          </button>
        </div>
      )}

      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={post.userAvatar} alt={post.userName} className="w-10 h-10 rounded-full object-cover border-2 border-slate-600" />
          <div>
            <h3 className="font-semibold text-white flex items-center gap-1">
              {post.userName}
              {Math.random() > 0.5 && <CheckCircle className="w-3 h-3 text-blue-400 fill-blue-400/20" />}
            </h3>
            <p className="text-xs text-slate-400">{post.timestamp} • {post.platform}</p>
          </div>
        </div>
        <button 
          onClick={() => setShowSecurityMenu(!showSecurityMenu)}
          className={`transition-colors ${showSecurityMenu ? 'text-red-400' : 'text-slate-400 hover:text-white'}`}
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content Text */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-slate-200">{post.content}</p>
        </div>
      )}

      {/* Media */}
      {post.image && (
        <div className={`relative bg-black w-full ${post.isShort ? 'aspect-[9/16] max-w-sm mx-auto rounded-xl mb-4' : 'aspect-video'}`}>
          <img src={post.image} alt="Content" className="w-full h-full object-cover" />
          {(post.video || post.isShort) && (
            <div 
              className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer" 
              onClick={() => post.video && window.open(post.video, '_blank')}
            >
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="p-4 border-t border-slate-700 flex flex-col gap-4">
        <div className="flex items-center justify-between text-slate-400">
          <div className="flex gap-6">
            <button 
              onClick={handleLike}
              className={`flex items-center gap-2 transition-colors ${isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
            >
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-red-500' : ''}`} />
              <span className="text-sm font-medium">{likes}</span>
            </button>
            <button 
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 hover:text-blue-400 transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-sm font-medium">{comments.length}</span>
            </button>
            {onDonate && (
              <button 
                onClick={() => onDonate(post.userName)}
                className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors bg-yellow-500/10 px-3 py-1 rounded-full"
              >
                <DollarSign className="w-4 h-4" />
                <span className="text-sm font-bold">Apoiar</span>
              </button>
            )}
          </div>
          <button onClick={handleShare} className="hover:text-green-400 transition-colors">
            <Share2 className="w-6 h-6" />
          </button>
        </div>

        {/* Comment Section */}
        {showComments && (
          <div className="pt-2 border-t border-slate-700/50 animate-in fade-in slide-in-from-top-2">
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto custom-scrollbar pr-2">
              {comments.map((c, i) => (
                <div key={i} className="bg-dark/30 p-3 rounded-lg flex flex-col gap-1">
                  <span className="text-xs font-bold text-primary block">{c.user}</span>
                  <p className="text-sm text-slate-200">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2 border-t border-slate-700/30">
              <input 
                type="text" 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escreva um comentário..."
                className="flex-1 bg-dark border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
                onKeyDown={(e) => e.key === 'Enter' && handleComment()}
              />
              <button 
                onClick={handleComment}
                className="bg-primary hover:bg-primary/90 text-white p-2 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default PostCard;