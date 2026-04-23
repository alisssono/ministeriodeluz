import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, Clock, BookOpen, Download, Users, CheckCircle, ArrowRight, Flame, Star, ShieldCheck, Play, X, Loader2, Layout, Music, FileText, Settings, Search, ChevronRight, Check } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

// --- COMPONENTE DE DEMONSTRAÇÃO VISUAL (SIMULADOR AVANÇADO) ---
const ProductDemoModal = ({ isOpen, onClose, onSignUp }: { isOpen: boolean; onClose: () => void; onSignUp: () => void }) => {
  const [stage, setStage] = useState<'intro' | 'dashboard' | 'form' | 'processing' | 'result'>('intro');
  
  // Form Simulation State
  const [formTheme, setFormTheme] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Processing Logs
  const [logs, setLogs] = useState<string[]>([]);
  
  // Result Scroll
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStage('intro');
      setFormTheme('');
      setSelectedStyle('');
      setSelectedTime('');
      setLogs([]);
      setScrollPos(0);

      // SEQUÊNCIA DE ANIMAÇÃO AUTOMÁTICA
      const timeline = async () => {
        // 1. Intro -> Dashboard
        await wait(1000);
        setStage('dashboard');

        // 2. Dashboard -> Form (Click 'Criar Novo')
        await wait(2500);
        setStage('form');

        // 3. Preencher Formulário
        await wait(1000);
        await typeText("A Restauração da Família em Tempos de Crise", setFormTheme);
        await wait(500);
        setSelectedStyle('Pentecostal'); // Highlight
        await wait(600);
        setSelectedTime('90 min'); // Highlight
        await wait(800);

        // 4. Submit -> Processing
        setStage('processing');
        const tasks = [
          "Conectando à Base Teológica...",
          "Analisando contexto de Neemias 4...",
          "Traduzindo termos do Hebraico original...",
          "Selecionando louvores Harpa Cristã & Contemporâneo...",
          "Estruturando apelo e oração final...",
          "Formatando documento PDF..."
        ];
        
        for (const task of tasks) {
            setLogs(prev => [...prev, task]);
            await wait(700);
        }

        // 5. Result
        await wait(500);
        setStage('result');

        // 6. Auto Scroll Reading
        const scrollInterval = setInterval(() => {
            setScrollPos(prev => {
                if (prev > 600) {
                    clearInterval(scrollInterval);
                    return prev;
                }
                return prev + 2;
            });
        }, 30);
      };

      timeline();
    }
  }, [isOpen]);

  const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
  
  const typeText = async (text: string, setter: React.Dispatch<React.SetStateAction<string>>) => {
    for (let i = 0; i <= text.length; i++) {
        setter(text.slice(0, i));
        await wait(30);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-2 md:p-4 animate-fadeIn">
      <div className="relative w-full max-w-6xl bg-[#0F172A] rounded-2xl shadow-2xl overflow-hidden border border-slate-700 h-[85vh] flex flex-col">
        
        {/* Fake Browser Header */}
        <div className="bg-[#1E293B] px-4 py-3 flex items-center justify-between border-b border-slate-700 select-none">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition cursor-pointer" onClick={onClose}></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="bg-[#0F172A] px-6 py-1.5 rounded-lg text-xs text-indigo-400 font-mono flex items-center gap-2 shadow-inner border border-slate-700/50 w-1/3 justify-center">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
            app.pregador-premium.com/dashboard
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <X size={20} />
          </button>
        </div>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 relative overflow-hidden bg-[#F8FAFC]">
          
          {/* STAGE 0: INTRO */}
          {stage === 'intro' && (
             <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A] z-50">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 animate-bounce">
                        <Flame className="text-white" size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Iniciando Sistema...</h2>
                    <p className="text-slate-400">Carregando ambiente do pregador</p>
                </div>
             </div>
          )}

          {/* STAGE 1: DASHBOARD VIEW */}
          {stage === 'dashboard' && (
            <div className="h-full flex animate-fadeIn">
                {/* Sidebar Fake */}
                <div className="w-64 bg-[#1E293B] border-r border-slate-700 p-6 hidden md:block">
                    <div className="h-8 w-32 bg-slate-700 rounded mb-8 opacity-50"></div>
                    <div className="space-y-4">
                        <div className="h-10 bg-indigo-600/20 text-indigo-400 rounded-lg flex items-center px-4 border border-indigo-500/30">
                            <Layout size={18} className="mr-3"/> Painel
                        </div>
                        <div className="h-10 text-slate-400 rounded-lg flex items-center px-4">
                            <Clock size={18} className="mr-3"/> Histórico
                        </div>
                    </div>
                </div>
                {/* Dashboard Content */}
                <div className="flex-1 p-8 bg-slate-50">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">Bom dia, Pastor.</h2>
                            <p className="text-slate-500">Você tem 2 cultos planejados esta semana.</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-indigo-500 flex items-center justify-center">
                             <Users size={20} className="text-indigo-600"/>
                        </div>
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-6 mb-8">
                        {[1,2,3].map(i => (
                            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <div className="h-4 w-20 bg-slate-100 rounded mb-4"></div>
                                <div className="h-8 w-12 bg-slate-200 rounded"></div>
                            </div>
                        ))}
                    </div>

                    {/* Fake Cursor moving to CTA */}
                    <div className="absolute top-1/2 left-1/2 transform translate-x-10 translate-y-10 transition-all duration-1000 ease-in-out z-50">
                        <svg className="w-8 h-8 drop-shadow-xl" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" fill="#000000" stroke="white" strokeWidth="2"/>
                        </svg>
                        <div className="absolute top-6 left-4 bg-yellow-400 text-black text-[10px] font-bold px-2 py-1 rounded shadow">VOCÊ</div>
                    </div>

                    <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 shadow-xl scale-105 transition-transform">
                        <Zap size={20} className="text-amber-400" /> CRIAR NOVO CULTO
                    </button>
                </div>
            </div>
          )}

          {/* STAGE 2: FORM FILLING */}
          {stage === 'form' && (
            <div className="h-full bg-white p-8 md:p-12 flex flex-col items-center justify-center animate-fadeIn">
                <div className="max-w-3xl w-full space-y-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-slate-900">Configuração Rápida</h2>
                        <p className="text-slate-500">Defina os parâmetros para a IA</p>
                    </div>

                    {/* Input Theme */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Tema do Culto</label>
                        <div className="relative">
                            <input 
                                value={formTheme} 
                                readOnly 
                                className="w-full text-2xl md:text-3xl font-bold border-b-2 border-indigo-500 py-2 focus:outline-none bg-transparent text-slate-900 placeholder-slate-200"
                                placeholder="Digite o tema..."
                            />
                            <div className="absolute right-0 top-4 animate-pulse w-0.5 h-8 bg-indigo-600"></div>
                        </div>
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-3">
                             <label className="text-xs font-bold text-slate-400 uppercase">Estilo</label>
                             <div className="flex flex-wrap gap-2">
                                {['Tradicional', 'Pentecostal', 'Jovem'].map(s => (
                                    <div key={s} className={`px-4 py-2 rounded-lg border transition-all ${selectedStyle === s ? 'bg-indigo-600 text-white border-indigo-600 scale-105 shadow-lg' : 'border-slate-200 text-slate-400'}`}>
                                        {s}
                                    </div>
                                ))}
                             </div>
                        </div>
                        <div className="space-y-3">
                             <label className="text-xs font-bold text-slate-400 uppercase">Duração</label>
                             <div className="flex flex-wrap gap-2">
                                {['60 min', '90 min', '120 min'].map(s => (
                                    <div key={s} className={`px-4 py-2 rounded-lg border transition-all ${selectedTime === s ? 'bg-indigo-600 text-white border-indigo-600 scale-105 shadow-lg' : 'border-slate-200 text-slate-400'}`}>
                                        {s}
                                    </div>
                                ))}
                             </div>
                        </div>
                    </div>

                    <div className="pt-8 flex justify-center">
                        <button className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xl font-bold px-12 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-pulse">
                            <Sparkles size={24} /> GERAR AGORA
                        </button>
                    </div>
                </div>
            </div>
          )}

          {/* STAGE 3: PROCESSING (Matrix Style) */}
          {stage === 'processing' && (
            <div className="h-full bg-[#0B1120] text-green-400 font-mono p-8 md:p-12 overflow-hidden flex flex-col justify-center items-center relative animate-fadeIn">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                 
                 <div className="w-24 h-24 mb-8 relative">
                    <div className="absolute inset-0 border-4 border-green-500/30 rounded-full animate-ping"></div>
                    <div className="absolute inset-0 border-4 border-t-green-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap size={32} className="text-green-500" />
                    </div>
                 </div>

                 <div className="max-w-xl w-full bg-black/50 p-6 rounded-xl border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.1)] backdrop-blur-sm">
                    <div className="flex items-center gap-2 border-b border-green-500/30 pb-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-xs text-green-700 ml-2">ai_core_v2.exec</span>
                    </div>
                    <div className="space-y-2 text-sm md:text-base h-48 overflow-y-auto">
                        {logs.map((log, i) => (
                            <div key={i} className="flex items-center gap-3 animate-slideRight">
                                <span className="text-green-700">[{new Date().toLocaleTimeString()}]</span>
                                <Check size={14} />
                                <span>{log}</span>
                            </div>
                        ))}
                        <div className="animate-pulse">_</div>
                    </div>
                 </div>
                 <p className="mt-8 text-slate-500 text-sm">Acessando banco de dados de 5.000+ esboços...</p>
            </div>
          )}

          {/* STAGE 4: RESULT PREVIEW */}
          {stage === 'result' && (
            <div className="h-full bg-slate-100 relative animate-fadeIn">
                {/* Floating "Download" CTA Overlay */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 w-full px-4">
                    <div className="bg-slate-900/90 backdrop-blur text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-slideUp">
                        <CheckCircle className="text-green-400" size={20} />
                        <span className="font-bold">Culto Gerado com Sucesso!</span>
                    </div>
                    <button 
                        onClick={onSignUp}
                        className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-lg md:text-xl font-bold px-10 py-5 rounded-xl shadow-2xl shadow-indigo-600/50 flex items-center gap-3 transform hover:scale-105 transition-all w-full md:w-auto justify-center"
                    >
                        <Download size={24} /> QUERO BAIXAR ESTE PDF
                    </button>
                    <p className="text-slate-500 text-xs font-medium">Experimente grátis. Cancele quando quiser.</p>
                </div>

                {/* The Scrolling Document */}
                <div 
                    className="max-w-3xl mx-auto bg-white shadow-2xl min-h-[1200px] transition-transform duration-75 ease-linear origin-top"
                    style={{ transform: `translateY(-${scrollPos}px)` }}
                >
                    {/* Header */}
                    <div className="bg-[#1e1b4b] text-white p-10 md:p-16 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10"><Flame size={150} /></div>
                        <span className="text-amber-400 font-bold tracking-widest uppercase text-xs mb-2 block">Planejamento Exclusivo</span>
                        <h1 className="text-4xl font-serif font-bold mb-4">A Restauração da Família</h1>
                        <p className="text-indigo-200 text-lg border-l-4 border-amber-500 pl-4 italic">"Lembrai-vos do Senhor, grande e temível, e pelejai pelos vossos irmãos, vossos filhos..." (Neemias 4:14)</p>
                    </div>

                    <div className="p-10 md:p-16 space-y-12">
                        {/* Liturgy Section */}
                        <div className="flex gap-6 items-start">
                             <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 flex-shrink-0">
                                <Clock size={24} />
                             </div>
                             <div className="flex-1">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Ordem do Culto (90 min)</h3>
                                <div className="space-y-4 border-l-2 border-slate-100 pl-4">
                                    <div className="flex justify-between items-center group">
                                        <div><span className="font-bold text-indigo-700">19:00</span> <span className="font-medium text-slate-800 ml-2">Oração Inicial</span></div>
                                        <span className="text-xs text-slate-400">5 min</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-indigo-50 p-2 -ml-2 rounded-lg">
                                        <div><span className="font-bold text-indigo-700">19:05</span> <span className="font-medium text-slate-800 ml-2">Louvor Congregacional</span></div>
                                        <span className="text-xs text-indigo-400 font-bold">25 min</span>
                                    </div>
                                    <div className="flex justify-between items-center group">
                                        <div><span className="font-bold text-indigo-700">19:30</span> <span className="font-medium text-slate-800 ml-2">Oferta & Avisos</span></div>
                                        <span className="text-xs text-slate-400">10 min</span>
                                    </div>
                                </div>
                             </div>
                        </div>

                        {/* Sermon Section */}
                        <div className="flex gap-6 items-start">
                             <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 flex-shrink-0">
                                <BookOpen size={24} />
                             </div>
                             <div className="flex-1">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Esboço: Muralhas Reconstruídas</h3>
                                
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-6">
                                    <h4 className="font-bold text-indigo-900 mb-2">I. A Consciência da Ruína</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Neemias não negou a realidade. Para restaurar a família, precisamos primeiro admitir onde as muralhas caíram (falta de diálogo, pouco tempo de oração).
                                        <br/><span className="text-xs text-slate-400 italic mt-2 block">Ref: Neemias 1:3-4</span>
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                                    <h4 className="font-bold text-indigo-900 mb-2">II. Uma Mão na Obra, Outra na Espada</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        A construção da família exige trabalho prático (amor, tempo) e guerra espiritual (oração, vigilância). Não podemos fazer apenas um.
                                    </p>
                                </div>
                             </div>
                        </div>

                        {/* Songs Section */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
                                <h5 className="font-bold text-slate-700 text-sm mb-2 flex items-center gap-2"><Music size={14}/> Louvores Sugeridos</h5>
                                <ul className="text-sm text-slate-500 space-y-1">
                                    <li>1. Restitui (Toque no Altar)</li>
                                    <li>2. A Casa é Sua (Casa Worship)</li>
                                    <li>3. Família (Aline Barros)</li>
                                </ul>
                            </div>
                            <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-sm">
                                <h5 className="font-bold text-slate-700 text-sm mb-2 flex items-center gap-2"><Settings size={14}/> Ambiente</h5>
                                <p className="text-xs text-slate-500">Luzes amareladas para criar acolhimento. Momento final com música instrumental de fundo.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Demo Modal */}
      <ProductDemoModal 
        isOpen={isDemoOpen} 
        onClose={() => setIsDemoOpen(false)} 
        onSignUp={() => {
          setIsDemoOpen(false);
          onStart();
        }}
      />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Flame className="text-white fill-amber-400/20" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Pregador<span className="text-indigo-600">Premium</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#recursos" className="hover:text-indigo-600 transition">Recursos</a>
            <a href="#depoimentos" className="hover:text-indigo-600 transition">Pastores</a>
            <a href="#precos" className="hover:text-indigo-600 transition">Planos</a>
          </div>
          <button 
            onClick={onStart}
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-slate-900/10 hover:-translate-y-0.5"
          >
            Acessar Sistema
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full text-indigo-700 font-semibold text-sm mb-8 animate-fadeIn">
            <Sparkles size={16} />
            <span>A IA mais avançada para Liderança Cristã</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight max-w-5xl mx-auto">
            Prepare Cultos Impactantes em <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Minutos, Não Horas.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto mb-10 leading-relaxed">
            Elimine o bloqueio criativo. Use inteligência artificial para estruturar sermões bíblicos profundos, liturgias organizadas e escolher louvores que conectam. 
            <span className="block mt-2 font-medium text-slate-700">Tudo pronto para imprimir em PDF.</span>
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={onStart}
              className="w-full md:w-auto bg-gradient-to-r from-indigo-600 to-violet-700 hover:from-indigo-700 hover:to-violet-800 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-xl shadow-indigo-600/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Criar Meu Primeiro Culto
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => setIsDemoOpen(true)}
              className="w-full md:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-lg font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 group shadow-sm hover:shadow-md"
            >
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                 <Play size={14} fill="currentColor" />
              </div>
              Ver Sistema Funcionando
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-slate-400 grayscale opacity-60">
             <div className="flex items-center gap-2"><ShieldCheck size={18}/> <span>Teologia Segura</span></div>
             <div className="flex items-center gap-2"><Users size={18}/> <span>+2.000 Pastores</span></div>
             <div className="flex items-center gap-2"><CheckCircle size={18}/> <span>100% Online</span></div>
          </div>
        </div>
      </header>

      {/* --- PROBLEM VS SOLUTION --- */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                O fardo da preparação semanal está <span className="text-red-500">esgotando você?</span>
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Falta de Tempo</h4>
                    <p className="text-slate-600 text-sm mt-1">Conciliar família, aconselhamentos e administração da igreja deixa pouco tempo para orar e estudar.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 flex-shrink-0">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Repetição de Temas</h4>
                    <p className="text-slate-600 text-sm mt-1">A sensação de estar pregando sempre a mesma coisa e a dificuldade de encontrar novos ângulos bíblicos.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 flex-shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Equipe Desorganizada</h4>
                    <p className="text-slate-600 text-sm mt-1">Músicos e obreiros perdidos sem um roteiro claro do que vai acontecer no culto.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
              <div className="bg-white p-8 rounded-3xl shadow-2xl relative border border-slate-100">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-mono text-slate-400 ml-auto">culto_gerado.pdf</span>
                </div>
                <div className="space-y-4 font-mono text-sm text-slate-600">
                   <div className="flex justify-between text-indigo-700 font-bold bg-indigo-50 p-2 rounded">
                      <span>19:00</span> <span>ABERTURA & ORAÇÃO</span>
                   </div>
                   <div className="flex justify-between p-2">
                      <span>19:15</span> <span>LOUVOR (3 Músicas)</span>
                   </div>
                   <div className="flex justify-between text-indigo-700 font-bold bg-indigo-50 p-2 rounded">
                      <span>19:45</span> <span>PALAVRA: A CURA DA ALMA</span>
                   </div>
                   <p className="text-xs text-slate-400 italic pl-2 border-l-2 border-slate-200">
                     "Contexto: O termo grego usado aqui refere-se à restauração completa..."
                   </p>
                   <div className="mt-6 flex justify-center">
                     <button className="bg-slate-900 text-white px-4 py-2 rounded flex items-center gap-2 text-xs font-bold">
                       <Download size={14} /> BAIXAR PDF COMPLETO
                     </button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section id="recursos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Sua "Equipe Criativa" Digital</h2>
            <p className="text-slate-500 text-lg">O Pregador Premium não substitui sua unção, ele organiza sua inspiração.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 transition border border-slate-100 hover:border-indigo-100 group">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Sermões Profundos</h3>
              <p className="text-slate-600 leading-relaxed">Não apenas tópicos rasos. Nossa IA fornece contexto histórico, referências grego/hebraico e aplicações práticas para o dia a dia.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 transition border border-slate-100 hover:border-indigo-100 group">
              <div className="w-14 h-14 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Download size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">PDFs Automáticos</h3>
              <p className="text-slate-600 leading-relaxed">Com um clique, baixe um documento lindo e formatado para imprimir e levar para o púlpito ou entregar à equipe de mídia.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-indigo-50/50 transition border border-slate-100 hover:border-indigo-100 group">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Consultor Teológico</h3>
              <p className="text-slate-600 leading-relaxed">Tem dúvida sobre um tema? Pergunte ao nosso chat especializado que analisa o calendário cristão e notícias atuais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SOCIAL PROOF --- */}
      <section id="depoimentos" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80')] opacity-10 bg-cover bg-center bg-fixed"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Aprovado por Líderes em Todo o Brasil</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 mb-6 italic">
                  "{i === 1 ? 'Me ajudou a organizar as ideias. O culto fluiu muito melhor e a igreja sentiu a diferença.' : 
                    i === 2 ? 'Incrível como a IA entende a linguagem pentecostal. Os esboços são bíblicos e muito ricos.' : 
                    'Uso toda semana para a EBD e para os cultos de terça. Economizo umas 4 horas de digitação.'}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-white">
                    {i === 1 ? 'PA' : i === 2 ? 'PR' : 'MS'}
                  </div>
                  <div>
                    <h5 className="font-bold text-white">{i === 1 ? 'Pr. André' : i === 2 ? 'Pra. Roberta' : 'Miss. Carlos'}</h5>
                    <span className="text-xs text-slate-400">Assembleia de Deus</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 to-violet-700 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Comece a Revolução no seu Ministério Hoje</h2>
          <p className="text-indigo-100 text-xl mb-10 max-w-2xl mx-auto">
            Junte-se a milhares de líderes que estão pregando melhor e vivendo com mais qualidade de tempo.
          </p>
          <button 
            onClick={onStart}
            className="bg-white text-indigo-600 text-xl font-bold px-10 py-5 rounded-xl shadow-2xl hover:bg-indigo-50 transition-all transform hover:-translate-y-1"
          >
            Experimentar Grátis Agora
          </button>
          <p className="mt-6 text-indigo-200 text-sm opacity-80">Sem necessidade de cartão de crédito para testar.</p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <Flame className="text-white" size={16} />
            </div>
            <span className="font-bold text-slate-900">Pregador Premium</span>
          </div>
          <div className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Todos os direitos reservados. Feito com fé e código.
          </div>
        </div>
      </footer>
    </div>
  );
};