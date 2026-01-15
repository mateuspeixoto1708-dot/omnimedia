import React, { useState } from 'react';
import { Clock, Play, Gamepad2, Heart, Search, Trash2, Camera, FileText, X } from 'lucide-react';

interface HistoryItem {
  id: string;
  type: 'video' | 'game' | 'post' | 'creation' | 'blog';
  title: string;
  details: string;
  timestamp: string;
  image: string;
}

const MOCK_HISTORY: HistoryItem[] = [
  { id: '1', type: 'video', title: 'Tutorial de React 2025', details: 'Assistido até 85%', timestamp: 'Hoje, 10:30', image: 'https://picsum.photos/seed/h1/100/60' },
  { id: '2', type: 'game', title: 'Cyber Racer 2077', details: 'Jogado por 45 min', timestamp: 'Ontem, 22:15', image: 'https://picsum.photos/seed/h2/100/60' },
  { id: '3', type: 'post', title: 'Post de Ana Silva', details: 'Você curtiu e comentou', timestamp: 'Ontem, 14:20', image: 'https://picsum.photos/seed/h3/100/60' },
  { id: '4', type: 'creation', title: 'Nova Foto de Perfil', details: 'Criado no Estúdio', timestamp: '12 Out, 09:00', image: 'https://picsum.photos/seed/h4/100/60' },
  { id: '5', type: 'blog', title: 'Dicas de Viagem', details: 'Leitura concluída', timestamp: '10 Out, 18:30', image: 'https://picsum.photos/seed/h5/100/60' },
  { id: '6', type: 'video', title: 'Melhores Gols da Rodada', details: 'Assistido completo', timestamp: '09 Out, 20:00', image: 'https://picsum.photos/seed/h6/100/60' },
];

const History: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>(MOCK_HISTORY);
  const [searchTerm, setSearchTerm] = useState('');

  const getIcon = (type: string) => {
    switch(type) {
      case 'video': return <Play className="w-4 h-4 text-red-500" />;
      case 'game': return <Gamepad2 className="w-4 h-4 text-purple-500" />;
      case 'creation': return <Camera className="w-4 h-4 text-blue-400" />;
      case 'blog': return <FileText className="w-4 h-4 text-orange-400" />;
      default: return <Heart className="w-4 h-4 text-pink-500" />;
    }
  };

  const filteredHistory = history.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
          <Clock className="text-slate-400 w-8 h-8" /> Histórico de Atividades
        </h1>
        <p className="text-slate-400">Veja tudo o que você assistiu, jogou e criou recentemente.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Pesquisar no histórico..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface border border-slate-700 rounded-xl py-2 pl-10 pr-4 text-white focus:outline-none focus:border-primary"
          />
        </div>
        <button 
          onClick={() => {
            if(window.confirm('Tem certeza que deseja limpar todo o histórico?')) setHistory([]);
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Limpar Histórico
        </button>
      </div>

      <div className="bg-surface border border-slate-700 rounded-2xl overflow-hidden">
        {filteredHistory.length > 0 ? (
          <div className="divide-y divide-slate-700">
            {filteredHistory.map((item) => (
              <div key={item.id} className="p-4 flex items-center gap-4 hover:bg-slate-700/30 transition-colors group">
                <div className="w-32 h-20 flex-shrink-0 bg-black rounded-lg overflow-hidden relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-1 left-1 bg-black/60 rounded p-1">
                    {getIcon(item.type)}
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-white group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.details}</p>
                  <p className="text-xs text-slate-500 mt-1 md:hidden">{item.timestamp}</p>
                </div>

                <div className="hidden md:block text-sm text-slate-500 text-right min-w-[100px]">
                  {item.timestamp}
                </div>

                <button 
                  onClick={() => setHistory(history.filter(h => h.id !== item.id))}
                  className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                  title="Remover do histórico"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-slate-500">
            <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Nenhum item encontrado no histórico.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;