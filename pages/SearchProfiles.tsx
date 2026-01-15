import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, UserPlus, Check, Users, ShieldAlert, Ban } from 'lucide-react';
import { User } from '../types';

const generateProfiles = (count: number): User[] => {
  const firstNames = ['Ana', 'João', 'Maria', 'Pedro', 'Lucas', 'Carla', 'Beatriz', 'Rafael', 'Fernanda', 'Gabriel'];
  const lastNames = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Lima', 'Gomes'];
  const categories = ['Gamer', 'Influencer', 'Musician', 'Artist', 'Developer', 'Vlogger', 'Chef', 'Traveler'];

  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return {
      id: `user-${i}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@omni.com`,
      avatar: `https://picsum.photos/seed/user${i}/200`,
      isPremium: Math.random() > 0.8,
      category: categories[Math.floor(Math.random() * categories.length)]
    } as User & { category: string }; 
  });
};

const SearchProfiles: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [following, setFollowing] = useState<Set<string>>(new Set());
  const [blocked, setBlocked] = useState<Set<string>>(new Set());
  
  // Infinite Scroll State
  const [visibleCount, setVisibleCount] = useState(20);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Generate 500 profiles
  const allProfiles = useMemo(() => generateProfiles(500), []);

  const filteredProfiles = allProfiles.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) && !blocked.has(user.id)
  );

  // Reset scroll when searching
  useEffect(() => {
    setVisibleCount(20);
  }, [searchTerm]);

  // Infinite Scroll Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => prev + 20);
      }
    }, { rootMargin: '200px' });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) observer.disconnect();
    };
  }, [filteredProfiles]);

  const displayedProfiles = filteredProfiles.slice(0, visibleCount);

  const toggleFollow = (id: string) => {
    const newFollowing = new Set(following);
    if (newFollowing.has(id)) {
      newFollowing.delete(id);
    } else {
      newFollowing.add(id);
    }
    setFollowing(newFollowing);
  };

  const handleBlock = (id: string, name: string) => {
    if(window.confirm(`Deseja bloquear e denunciar ${name}?`)) {
        const newBlocked = new Set(blocked);
        newBlocked.add(id);
        setBlocked(newBlocked);
        // Also remove from following if blocked
        if(following.has(id)) {
            const newFollowing = new Set(following);
            newFollowing.delete(id);
            setFollowing(newFollowing);
        }
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Users className="text-blue-400 w-8 h-8" /> Encontrar Pessoas
        </h1>
        <p className="text-slate-400">Pesquise e siga criadores de conteúdo. Perfis verificados.</p>
      </header>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-3.5 text-slate-500 w-5 h-5" />
        <input 
          type="text" 
          placeholder="Buscar por nome..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-surface border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary text-lg"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedProfiles.map((user) => (
          <div key={user.id} className="bg-surface p-4 rounded-xl border border-slate-700 flex items-center gap-4 hover:border-slate-600 transition-colors group relative">
            <div className="relative">
              <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full object-cover" />
              {user.isPremium && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full border-2 border-surface flex items-center justify-center text-[10px] font-bold text-black">
                  ★
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-white truncate flex items-center gap-1">
                 {user.name}
                 {user.isPremium && <ShieldAlert className="w-3 h-3 text-green-500" title="Verificado" />}
              </h3>
              <p className="text-xs text-slate-400 truncate">{(user as any).category}</p>
              <p className="text-xs text-slate-500 mt-0.5">{Math.floor(Math.random() * 50)}k seguidores</p>
            </div>

            <div className="flex gap-2">
                <button 
                  onClick={() => toggleFollow(user.id)}
                  className={`p-2 rounded-lg transition-all ${
                    following.has(user.id) 
                      ? 'bg-slate-700 text-green-400' 
                      : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                  }`}
                  title={following.has(user.id) ? "Seguindo" : "Seguir"}
                >
                  {following.has(user.id) ? <Check className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                </button>
                
                <button 
                   onClick={() => handleBlock(user.id, user.name)}
                   className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                   title="Denunciar/Bloquear"
                >
                    <Ban className="w-5 h-5" />
                </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Infinite Scroll Loader */}
      {displayedProfiles.length < filteredProfiles.length && (
         <div ref={loaderRef} className="py-8 text-center text-slate-500">
            <div className="inline-block w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
         </div>
      )}

      {displayedProfiles.length === 0 && (
          <div className="text-center py-10 text-slate-500">
              Nenhum perfil encontrado.
          </div>
      )}
    </div>
  );
};

export default SearchProfiles;