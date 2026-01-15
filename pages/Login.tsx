import React, { useState } from 'react';
import { User, Mail, Lock, ArrowRight, CheckSquare, Square, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string, remember: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin(email, remember);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="bg-surface/50 backdrop-blur-xl border border-slate-700 p-8 rounded-2xl w-full max-w-md shadow-2xl z-10 relative">
        {/* Security Badge */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-1 flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-green-400" />
            <span className="text-[10px] text-green-400 font-bold tracking-wider uppercase">Conexão Segura & Verificada</span>
        </div>

        <div className="text-center mb-8 mt-2">
          <div className="w-16 h-16 bg-gradient-to-tr from-primary to-secondary rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg">
            <User className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo(a)</h1>
          <p className="text-slate-400">Faça login para acessar o OmniMedia Hub</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-500 w-5 h-5" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark/50 border border-slate-600 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="seu@email.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-slate-500 w-5 h-5" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark/50 border border-slate-600 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setRemember(!remember)}
          >
            {remember ? (
              <CheckSquare className="w-5 h-5 text-primary" />
            ) : (
              <Square className="w-5 h-5 text-slate-500 group-hover:text-slate-300" />
            )}
            <span className={`text-sm ${remember ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
              Salvar dados de login e manter conectado
            </span>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-primary/25 hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Verificando Credenciais...' : 'Entrar'}
            {!loading && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-slate-500">
          Não tem conta? <span className="text-primary cursor-pointer hover:underline">Criar conta grátis</span>
        </p>
      </div>
    </div>
  );
};

export default Login;