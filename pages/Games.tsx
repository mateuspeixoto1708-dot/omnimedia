import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Gamepad2, Download, Play, Star } from 'lucide-react';
import { Game } from '../types';

const generateGames = (count: number): Game[] => {
  const categories = ['Ação', 'Corrida', 'RPG', 'Puzzle', 'Estratégia', 'Esportes'];
  const titles = ['Cyber', 'Space', 'Super', 'Mega', 'Hyper', 'Ultra', 'Dragon', 'Zombie', 'Pixel', 'Neon'];
  const suffixes = ['Racer', 'Warrior', 'Quest', 'Legend', 'Fighter', 'Storm', 'Dash', 'Craft', 'Saga', 'Battle'];

  return Array.from({ length: count }, (_, i) => {
    const title = `${titles[i % titles.length]} ${suffixes[i % suffixes.length]} ${i + 1}`;
    return {
      id: `game-${i}`,
      title,
      category: categories[i % categories.length],
      rating: Number((3.5 + Math.random() * 1.5).toFixed(1)),
      image: `https://picsum.photos/seed/game${i}/400/300`,
      downloadSize: `${(Math.random() * 5).toFixed(1)}GB`,
      playUrl: 'https://poki.com/br' // Placeholder for free games hub
    };
  });
};

const Games: React.FC = () => {
  // Generate 500 games
  const allGames = useMemo(() => generateGames(500), []);
  
  // Pagination State
  const [visibleCount, setVisibleCount] = useState(24);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => prev + 24);
      }
    }, { rootMargin: '200px' });

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  const displayedGames = allGames.slice(0, visibleCount);

  const handlePlay = (url?: string) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      alert("Iniciando jogo...");
    }
  };

  return (
    <div className="p-6 pb-24 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Gamepad2 className="text-purple-400 w-8 h-8" /> Omni Arcade
          </h1>
          <p className="text-slate-400 mt-2">Mais de 500 jogos grátis para jogar agora.</p>
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2">
          <button className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-lg border border-purple-500/30 whitespace-nowrap">Top Grátis</button>
          <button className="px-4 py-2 bg-dark border border-slate-700 text-slate-400 rounded-lg hover:text-white transition-colors whitespace-nowrap">Ação</button>
          <button className="px-4 py-2 bg-dark border border-slate-700 text-slate-400 rounded-lg hover:text-white transition-colors whitespace-nowrap">Esportes</button>
          <button className="px-4 py-2 bg-dark border border-slate-700 text-slate-400 rounded-lg hover:text-white transition-colors whitespace-nowrap">RPG</button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedGames.map((game) => (
          <div key={game.id} className="bg-surface rounded-2xl overflow-hidden border border-slate-700 group hover:border-purple-500/50 transition-all shadow-xl">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={game.image} 
                alt={game.title} 
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold text-white">{game.rating}</span>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors truncate w-full">{game.title}</h3>
                  <span className="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">{game.category}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button 
                  onClick={() => handlePlay(game.playUrl)}
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Play className="w-4 h-4 fill-white" /> Jogar
                </button>
                {game.downloadSize && (
                  <button className="flex-1 bg-dark border border-slate-600 hover:bg-slate-700 text-slate-300 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <Download className="w-4 h-4" /> 
                    <span className="text-xs">{game.downloadSize}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {displayedGames.length < allGames.length && (
         <div ref={loaderRef} className="py-8 text-center text-slate-500">
           <div className="inline-block w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
         </div>
      )}
    </div>
  );
};

export default Games;