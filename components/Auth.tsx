import React, { useState } from 'react';
import { Flame, UserCircle2 } from 'lucide-react';

interface AuthProps {
  onLogin: (name: string, email: string, isFemale: boolean) => void;
}

const TITLES = [
  { label: 'Pastor', value: 'Pr.', female: false },
  { label: 'Pastora', value: 'Pra.', female: true },
  { label: 'Missionário', value: 'Miss.', female: false },
  { label: 'Missionária', value: 'Miss.', female: true },
  { label: 'Bispo', value: 'Bp.', female: false },
  { label: 'Bispa', value: 'Bpa.', female: true },
  { label: 'Apóstolo', value: 'Ap.', female: false },
  { label: 'Apóstola', value: 'Ap.', female: true },
  { label: 'Líder', value: '', female: false },
  { label: 'Líder (Fem)', value: '', female: true },
];

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTitle, setSelectedTitle] = useState(TITLES[0].label);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Encontrar configurações do título selecionado
    const titleConfig = TITLES.find(t => t.label === selectedTitle) || TITLES[0];
    
    // Se for Login, simulamos a detecção (em produção viria do banco)
    // Se for Cadastro, usamos o que foi selecionado
    let finalName = name;
    
    // Adiciona o título ao nome se o usuário não tiver digitado
    if (!isLogin && titleConfig.value && !name.toLowerCase().startsWith(titleConfig.value.toLowerCase())) {
        finalName = `${titleConfig.value} ${name}`;
    } else if (!name) {
        finalName = "Visitante";
    }

    onLogin(finalName, email || "email@exemplo.com", titleConfig.female);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <div className="relative inline-flex mb-6 group">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-25 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl shadow-2xl flex items-center justify-center transform group-hover:scale-105 transition duration-500 border border-indigo-400/30">
               <Flame className="text-white fill-amber-400/20" size={40} strokeWidth={1.5} />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Pregador Premium</h1>
          <p className="text-slate-500 mt-2 text-sm font-medium">Plataforma de Inteligência Pastoral</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Cargo</label>
                    <select 
                        className="w-full px-3 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition text-sm"
                        value={selectedTitle}
                        onChange={(e) => setSelectedTitle(e.target.value)}
                    >
                        {TITLES.map(t => (
                            <option key={t.label} value={t.label}>{t.label}</option>
                        ))}
                    </select>
                </div>
                <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Seu Nome</label>
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Ana Souza"
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition" 
                        required={!isLogin} 
                    />
                </div>
            </div>
          )}

          {isLogin && (
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition" 
                required 
                />
            </div>
          )}

          {!isLogin && (
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition" 
                required 
                />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Senha</label>
            <input type="password" className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition" required />
          </div>

          <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-lg transition-all shadow-lg shadow-slate-900/20 transform hover:-translate-y-0.5">
            {isLogin ? 'Entrar no Sistema' : 'Criar Conta Grátis'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center text-sm">
          <button onClick={() => setIsLogin(!isLogin)} className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline decoration-2 underline-offset-2">
            {isLogin ? 'Criar nova conta ministerial' : 'Já tenho cadastro'}
          </button>
        </div>
      </div>
    </div>
  );
};