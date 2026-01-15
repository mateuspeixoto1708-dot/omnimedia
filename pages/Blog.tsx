import React, { useState } from 'react';
import { PenTool, Sparkles, Image as ImageIcon } from 'lucide-react';
import { generateBlogPost } from '../services/geminiService';

const Blog: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    const content = await generateBlogPost(topic);
    setGeneratedContent(content);
    setIsGenerating(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Bloggers Hub</h1>
        <p className="text-slate-400">Compartilhe suas ideias com o mundo.</p>
      </header>

      {/* Creator Studio */}
      <div className="bg-surface rounded-2xl border border-slate-700 p-6 mb-8 shadow-xl">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <PenTool className="text-orange-400" /> Criar nova postagem
        </h2>
        
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Título do seu post..." 
            className="w-full bg-dark border border-slate-600 rounded-xl p-3 text-white focus:border-orange-400 focus:outline-none"
          />
          
          <div className="relative">
             <textarea 
              rows={6}
              value={generatedContent}
              onChange={(e) => setGeneratedContent(e.target.value)}
              placeholder="Escreva algo incrível aqui..." 
              className="w-full bg-dark border border-slate-600 rounded-xl p-3 text-white focus:border-orange-400 focus:outline-none resize-none"
            />
          </div>

          {/* AI Tools */}
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col sm:flex-row gap-3 items-center">
            <Sparkles className="text-yellow-400 w-5 h-5 animate-pulse" />
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Sobre o que você quer escrever? (Ex: Dicas de Viagem)" 
              className="flex-1 bg-dark border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg hover:opacity-90 disabled:opacity-50 whitespace-nowrap"
            >
              {isGenerating ? 'Gerando...' : 'IA Mágica'}
            </button>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button className="text-slate-400 hover:text-white p-2">
              <ImageIcon className="w-6 h-6" />
            </button>
            <button className="bg-white text-dark font-bold px-6 py-2 rounded-xl hover:bg-slate-200 transition-colors">
              Publicar
            </button>
          </div>
        </div>
      </div>

      {/* Recent Blogs */}
      <h3 className="text-xl font-bold text-white mb-4">Em Alta</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-surface rounded-xl overflow-hidden border border-slate-700 hover:border-orange-400/50 transition-all cursor-pointer group">
            <div className="h-48 overflow-hidden">
              <img src={`https://picsum.photos/seed/blog${i}/600/300`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Blog cover" />
            </div>
            <div className="p-4">
              <span className="text-orange-400 text-xs font-bold uppercase tracking-wider">Tecnologia</span>
              <h4 className="text-lg font-bold text-white mt-1 mb-2">O Futuro das Redes Sociais em 2025</h4>
              <p className="text-slate-400 text-sm line-clamp-2">
                Como a inteligência artificial e a realidade aumentada estão mudando a forma como nos conectamos...
              </p>
              <div className="mt-4 flex items-center gap-2">
                <img src={`https://picsum.photos/seed/author${i}/50`} className="w-6 h-6 rounded-full" alt="Author" />
                <span className="text-xs text-slate-300">João Editor • 5 min de leitura</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;