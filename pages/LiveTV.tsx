import React, { useState, useEffect, useRef } from 'react';
import { Play, Info, Clock, ChevronRight, Search, Star, Radio } from 'lucide-react';

// Mock Data Generators
const CATEGORIES = ['Destaques', 'Filmes', 'Séries', 'Notícias', 'Esportes', 'Kids', 'Música', 'Comédia', 'Documentários'];

const SAMPLE_VIDEOS = [
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
];

interface Program {
  title: string;
  start: string;
  end: string;
  durationMins: number;
  description: string;
}

interface Channel {
  id: string;
  number: number;
  name: string;
  logo: string;
  category: string;
  streamUrl: string;
  programs: Program[];
}

const generateSchedule = (): Program[] => {
  const titles = [
    'Jornal da Noite', 'A Grande Aventura', 'Culinária Radical', 'Futebol: Reprise', 
    'Os Sobreviventes', 'Desenhos Clássicos', 'O Mistério do Vale', 'Rindo Alto',
    'Tech News', 'Mundo Animal', 'Viagem Espacial', 'História Antiga'
  ];
  
  const programs: Program[] = [];
  let currentHour = new Date().getHours();
  
  for (let i = 0; i < 5; i++) {
    const duration = Math.random() > 0.5 ? 60 : 30;
    const start = `${currentHour.toString().padStart(2, '0')}:${i % 2 === 0 ? '00' : '30'}`;
    currentHour += duration === 60 || i % 2 !== 0 ? 1 : 0;
    const end = `${currentHour.toString().padStart(2, '0')}:${i % 2 === 0 && duration === 30 ? '30' : '00'}`;

    programs.push({
      title: titles[Math.floor(Math.random() * titles.length)],
      start,
      end,
      durationMins: duration,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.'
    });
  }
  return programs;
};

const generateChannels = (): Channel[] => {
  return Array.from({ length: 30 }, (_, i) => ({
    id: `live-ch-${i}`,
    number: 100 + i,
    name: `Channel ${100 + i}`,
    logo: `https://picsum.photos/seed/logo${i}/100/100`,
    category: CATEGORIES[i % CATEGORIES.length],
    streamUrl: `${SAMPLE_VIDEOS[i % SAMPLE_VIDEOS.length]}?id=${i}`,
    programs: generateSchedule()
  }));
};

const LiveTV: React.FC = () => {
  const [channels] = useState<Channel[]>(generateChannels());
  const [activeCategory, setActiveCategory] = useState('Destaques');
  const [currentChannel, setCurrentChannel] = useState<Channel>(channels[0]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const filteredChannels = activeCategory === 'Destaques' 
    ? channels 
    : channels.filter(c => c.category === activeCategory);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      
      {/* 1. Video Player Area (Top) */}
      <div className="flex-shrink-0 w-full h-[40vh] md:h-[55vh] bg-black relative border-b border-slate-800">
        <video 
          key={currentChannel.streamUrl}
          src={currentChannel.streamUrl} 
          controls 
          autoPlay 
          className="w-full h-full object-contain"
        />
        
        {/* Overlay Info (fades out) */}
        <div className="absolute top-0 left-0 p-6 bg-gradient-to-b from-black/80 to-transparent w-full pointer-events-none">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
             <span className="bg-yellow-500 text-black px-2 py-0.5 rounded text-sm font-bold">AO VIVO</span>
             {currentChannel.name}
          </h2>
          <p className="text-slate-300 mt-1 flex items-center gap-2">
            <Clock className="w-4 h-4" /> {formatTime(currentTime)} • {currentChannel.category}
          </p>
        </div>
      </div>

      {/* 2. Guide Controls & Categories */}
      <div className="flex-shrink-0 bg-surface border-b border-slate-700">
        <div className="flex items-center gap-1 overflow-x-auto p-2 scrollbar-hide">
          <div className="flex items-center bg-dark/50 rounded-lg px-3 py-2 mr-2 border border-slate-600">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Buscar canal..." className="bg-transparent border-none text-white text-sm ml-2 w-24 focus:outline-none" />
          </div>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-white text-black' 
                  : 'text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. EPG Grid (Bottom - Scrollable) */}
      <div className="flex-1 overflow-y-auto bg-dark relative custom-scrollbar">
        {/* Time Header (Sticky) */}
        <div className="sticky top-0 z-20 flex bg-surface border-b border-slate-700 h-10 items-center text-xs text-slate-400 font-medium">
          <div className="w-20 md:w-64 flex-shrink-0 pl-4 border-r border-slate-700 bg-surface">Canais</div>
          <div className="flex-1 flex">
            {/* Mock Time Slots */}
            {Array.from({length: 8}).map((_, i) => {
              const d = new Date();
              d.setMinutes(0);
              d.setHours(d.getHours() + i);
              return (
                <div key={i} className="w-64 flex-shrink-0 border-r border-slate-700/50 px-2 flex items-center">
                  {d.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
                </div>
              );
            })}
          </div>
        </div>

        {/* Channels Rows */}
        <div className="relative">
          {filteredChannels.map((channel) => (
            <div 
              key={channel.id} 
              className={`flex h-20 border-b border-slate-800 hover:bg-slate-800/50 transition-colors group ${
                currentChannel.id === channel.id ? 'bg-slate-800' : ''
              }`}
            >
              {/* Channel Info (Sticky Left) */}
              <div 
                className="w-20 md:w-64 flex-shrink-0 flex items-center gap-3 pl-4 border-r border-slate-700 cursor-pointer bg-inherit z-10 sticky left-0"
                onClick={() => setCurrentChannel(channel)}
              >
                <div className="relative">
                   <img src={channel.logo} alt={channel.name} className="w-10 h-10 rounded bg-black object-cover" />
                   {currentChannel.id === channel.id && (
                     <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse border border-black"></div>
                   )}
                </div>
                <div className="hidden md:block overflow-hidden">
                  <div className="font-bold text-white truncate">{channel.name}</div>
                  <div className="text-xs text-slate-400">CH {channel.number}</div>
                </div>
              </div>

              {/* Programs Timeline */}
              <div className="flex-1 flex overflow-hidden relative">
                {/* Current Time Line Indicator */}
                <div className="absolute top-0 bottom-0 left-[10%] w-0.5 bg-yellow-500 z-10 pointer-events-none opacity-50"></div>

                {channel.programs.map((program, idx) => {
                  const width = program.durationMins === 60 ? 'w-[32rem]' : 'w-64'; // simple sizing logic for demo
                  return (
                    <div 
                      key={idx} 
                      className={`${width} flex-shrink-0 border-r border-slate-700/50 p-2 flex flex-col justify-center cursor-pointer hover:bg-white/5 transition-colors`}
                      onClick={() => setCurrentChannel(channel)}
                    >
                      <div className="font-medium text-slate-200 text-sm truncate">{program.title}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        {program.start} - {program.end}
                        {idx === 0 && <span className="text-yellow-500 font-bold ml-2 text-[10px]">AO VIVO</span>}
                      </div>
                      <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5 hidden md:block">
                        {program.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTV;