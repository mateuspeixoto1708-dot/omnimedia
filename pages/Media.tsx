import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Tv, PlayCircle, Trophy, Film, Video, Play } from 'lucide-react';
import { Channel } from '../types';

const SAMPLE_VIDEOS = [
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
];

const generateChannels = (countPerCategory: number): Channel[] => {
  const categories: ('Sports' | 'Variety' | 'Movies' | 'News')[] = ['Sports', 'Variety', 'Movies', 'News'];
  const names = ['Cine', 'Sport', 'News', 'Mega', 'Hyper', 'Super', 'Global', 'Prime', 'Max', 'Ultra'];
  
  let allChannels: Channel[] = [];
  let globalIndex = 0;

  // Generate 500 items FOR EACH category
  categories.forEach(category => {
    for(let i = 0; i < countPerCategory; i++) {
        const baseVideo = SAMPLE_VIDEOS[i % SAMPLE_VIDEOS.length];
        allChannels.push({
            id: `ch-${category}-${i}`,
            name: `${names[i % names.length]} ${category} ${i + 1}`,
            category: category,
            image: `https://picsum.photos/seed/${category}${i}/300/200`,
            isLive: Math.random() > 0.85,
            streamUrl: `${baseVideo}?uid=${globalIndex}`
        });
        globalIndex++;
    }
  });

  return allChannels;
};

const Media: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'Sports' | 'Movies'>('all');
  const [currentStream, setCurrentStream] = useState<Channel | null>(null);
  
  // Pagination / Scroll
  const [visibleCount, setVisibleCount] = useState(24);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Generate 500 items per category (Total 2000+)
  const allChannels = useMemo(() => generateChannels(500), []);

  const handleChannelClick = (channel: Channel) => {
    setCurrentStream(channel);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredChannels = useMemo(() => {
    return allChannels.filter(c => activeTab === 'all' || c.category === activeTab);
  }, [allChannels, activeTab]);

  useEffect(() => {
    setVisibleCount(24);
  }, [activeTab]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => prev + 24);
      }
    }, { rootMargin: '200px' });

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  const displayedChannels = filteredChannels.slice(0, visibleCount);

  return (
    <div className="p-6 pb-24 max-w-7xl mx-auto">
      {/* Featured Player */}
      <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl mb-8 relative border border-slate-800 group">
        {currentStream ? (
          <video 
            src={currentStream.streamUrl} 
            controls 
            autoPlay 
            className="w-full h-full object-contain"
          />
        ) : (
          <>
            <img src="https://picsum.photos/seed/stadium/1280/720" className="w-full h-full object-cover opacity-60" alt="Main Stream" />
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="w-20 h-20 text-white/80 group-hover:text-white group-hover:scale-110 transition-all cursor-pointer" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent">
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block animate-pulse">AO VIVO</span>
              <h2 className="text-3xl font-bold text-white">Grande Final: Time A vs Time B</h2>
              <p className="text-slate-300">Selecione um canal abaixo para assistir.</p>
            </div>
          </>
        )}
      </div>

      {/* Categories */}
      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all ${activeTab === 'all' ? 'bg-yellow-500 border-yellow-500 text-black font-bold' : 'border-slate-700 text-slate-400 hover:border-slate-500'}`}
        >
          <Tv className="w-4 h-4" /> Todos
        </button>
        <button 
          onClick={() => setActiveTab('Sports')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all ${activeTab === 'Sports' ? 'bg-yellow-500 border-yellow-500 text-black font-bold' : 'border-slate-700 text-slate-400 hover:border-slate-500'}`}
        >
          <Trophy className="w-4 h-4" /> Esportes (500+)
        </button>
        <button 
          onClick={() => setActiveTab('Movies')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all ${activeTab === 'Movies' ? 'bg-yellow-500 border-yellow-500 text-black font-bold' : 'border-slate-700 text-slate-400 hover:border-slate-500'}`}
        >
          <Film className="w-4 h-4" /> Filmes e Posters (500+)
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedChannels.map((channel) => (
          <div 
            key={channel.id} 
            onClick={() => handleChannelClick(channel)}
            className="bg-surface rounded-xl overflow-hidden border border-slate-700 hover:border-yellow-400/50 cursor-pointer transition-all group shadow-lg"
          >
            <div className="relative aspect-video">
              <img 
                src={channel.image} 
                loading="lazy"
                className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" 
                alt={channel.name} 
              />
              {channel.isLive && (
                <div className="absolute top-2 left-2 bg-red-600 px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> Live
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="w-12 h-12 text-white drop-shadow-lg fill-white" />
              </div>
            </div>
            <div className="p-3">
              <h3 className={`text-white font-bold truncate ${currentStream?.id === channel.id ? 'text-yellow-400' : ''}`}>
                {channel.name}
              </h3>
              <p className="text-xs text-slate-400">{channel.category}</p>
              <div className="mt-2 text-xs text-primary font-semibold">
                 Clique para assistir
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {displayedChannels.length < filteredChannels.length && (
         <div ref={loaderRef} className="py-8 text-center text-slate-500">
           <div className="inline-block w-6 h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
         </div>
      )}
    </div>
  );
};

export default Media;