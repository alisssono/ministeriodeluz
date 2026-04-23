import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { LandingPage } from './components/LandingPage';
import { ServiceForm } from './components/ServiceForm';
import { ServicePreview } from './components/ServicePreview';
import { ManualBuilder } from './components/ManualBuilder';
import { ChatAssistant } from './components/ChatAssistant';
import { PricingModal } from './components/PricingModal';
import { User, GeneratedService, ServiceFormState, MOCK_USER, PlanTier } from './types';
import { generateServicePlan } from './services/geminiService';
import { generatePDF } from './services/pdfService';
import { FileText, TrendingUp, Calendar, Zap, PenTool, MessageSquare, CloudCheck, Globe } from 'lucide-react';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<string>('dashboard'); 
  const [generatedService, setGeneratedService] = useState<GeneratedService | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  
  const [chatTheme, setChatTheme] = useState<string>('');

  // Handlers
  const handleStartFromLanding = () => {
    setShowLanding(false);
  };

  const handleLogin = (name: string, email: string, isFemale: boolean) => {
    setUser({
      id: '123',
      name: name,
      email: email,
      plan: PlanTier.FREE,
      isFemale: isFemale
    });
  };

  const handleLogout = () => {
    setUser(null);
    setGeneratedService(null);
    setView('dashboard');
    setShowLanding(false);
  };

  const handleGenerate = async (formData: ServiceFormState) => {
    setIsGenerating(true);
    try {
      if (!process.env.API_KEY) {
        alert("Erro: API Key do Gemini não encontrada. Adicione ao process.env.API_KEY");
        setIsGenerating(false);
        return;
      }

      const service = await generateServicePlan(formData);
      setGeneratedService(service);
      setView('preview');
    } catch (error) {
      alert("Houve um erro ao gerar o culto. Tente novamente.");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleManualFinish = (service: GeneratedService) => {
    setGeneratedService(service);
    setView('preview');
  };

  const handleCreateFromChat = (theme: string) => {
    setChatTheme(theme);
    setView('create');
  };

  const handleDownloadPDF = () => {
    if (!user || !generatedService) return;
    
    if (user.plan === PlanTier.FREE) {
      setIsPricingOpen(true);
    } else {
      generatePDF(generatedService, user.name);
    }
  };

  const handleSubscribe = (tier: PlanTier) => {
    if (user) {
      setUser({ ...user, plan: tier });
      setIsPricingOpen(false);
      alert(`Obrigado pelo interesse! Você entrou na lista de espera do plano ${tier}.`);
    }
  };

  // Helper for dynamic colors based on gender
  const getThemeColors = () => {
    if (user?.isFemale) {
      return {
        iconBg: 'bg-rose-50 text-rose-600',
        iconBg2: 'bg-pink-50 text-pink-600',
        iconBg3: 'bg-fuchsia-50 text-fuchsia-600',
        accent: 'text-rose-600',
        gradient: 'from-rose-600 to-pink-700'
      };
    }
    return {
      iconBg: 'bg-indigo-50 text-indigo-600',
      iconBg2: 'bg-emerald-50 text-emerald-600',
      iconBg3: 'bg-amber-50 text-amber-600',
      accent: 'text-indigo-600',
      gradient: 'from-slate-900 to-slate-800'
    };
  };

  const themeColors = getThemeColors();

  const StatCard = ({ label, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between group hover:shadow-md transition-shadow">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
        <p className="text-3xl font-bold text-slate-900 tracking-tight">{value}</p>
      </div>
      <div className={`p-3 rounded-xl transition-transform group-hover:scale-110 ${color}`}>
        <Icon size={24} />
      </div>
    </div>
  );

  const ActionCard = ({ title, desc, icon: Icon, onClick, primary }: any) => {
    const bgClass = primary 
      ? (user?.isFemale ? 'bg-gradient-to-br from-rose-600 to-pink-700 border-rose-600 text-white hover:shadow-rose-300/50' : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800')
      : (user?.isFemale ? 'bg-white border-slate-100 hover:border-rose-300 hover:shadow-lg hover:shadow-rose-100' : 'bg-white border-slate-100 hover:border-indigo-600 hover:shadow-lg');

    const iconBg = primary 
      ? 'bg-white/10 text-white' 
      : (user?.isFemale ? 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white');

    const titleColor = primary ? 'text-white' : 'text-slate-900';
    const descColor = primary ? (user?.isFemale ? 'text-rose-100' : 'text-slate-400') : 'text-slate-500';

    return (
      <button 
        onClick={onClick}
        className={`text-left w-full p-6 rounded-2xl border-2 transition-all duration-200 group relative overflow-hidden ${bgClass}`}
      >
        <div className="relative z-10">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${iconBg}`}>
            <Icon size={24} />
          </div>
          <h3 className={`text-xl font-bold mb-2 ${titleColor}`}>{title}</h3>
          <p className={`text-sm ${descColor}`}>{desc}</p>
        </div>
      </button>
    );
  };

  if (showLanding && !user) {
    return <LandingPage onStart={handleStartFromLanding} />;
  }

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <>
      <Layout 
        user={user} 
        onLogout={handleLogout}
        currentView={view}
        onChangeView={(v) => {
          setView(v);
          if (v !== 'create') setChatTheme('');
          if (v === 'create' || v === 'manual') setGeneratedService(null);
        }}
        onUpgrade={() => setIsPricingOpen(true)}
      >
        {view === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div>
                  <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Painel de Controle</h2>
                  <p className="text-slate-500 mt-1">
                    Bem-vind{user.isFemale ? 'a' : 'o'}, <span className={`${themeColors.accent} font-semibold`}>{user.name}</span>. O que vamos criar hoje?
                  </p>
               </div>
               <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-full border border-slate-100 shadow-sm self-start">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase tracking-widest">
                     <CloudCheck size={14} /> Sincronizado
                  </div>
                  <div className="w-px h-4 bg-slate-200"></div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                     <Globe size={14} /> Produção v1.2
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard label="Cultos Criados" value="0" icon={FileText} color={themeColors.iconBg} />
              <StatCard label="Horas Economizadas" value="0h" icon={TrendingUp} color={themeColors.iconBg2} />
              <StatCard label="Próximo Domingo" value="14 Out" icon={Calendar} color={themeColors.iconBg3} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
               <ActionCard 
                  title="Consultor Pastoral" 
                  desc="Converse sobre temas, datas especiais e dúvidas teológicas com nosso assistente inteligente."
                  icon={MessageSquare}
                  primary={false}
                  onClick={() => setView('chat')}
               />
               <ActionCard 
                  title="Criação Automática" 
                  desc="Gere liturgia, sermão e louvores em segundos."
                  icon={Zap}
                  primary={true}
                  onClick={() => setView('create')}
               />
               <ActionCard 
                  title="Modo Manual" 
                  desc="Escreva cada parte com auxílio pontual da IA."
                  icon={PenTool}
                  primary={false}
                  onClick={() => setView('manual')}
               />
            </div>
            
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-lg text-slate-800">Histórico de Atividade</h3>
                    <button className="text-xs font-bold text-slate-400 hover:text-slate-600 transition">Ver tudo</button>
                </div>
                <div className="p-16 text-center">
                   <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                      <FileText size={32} />
                   </div>
                   <p className="text-slate-500 font-medium italic">Você ainda não criou nenhum culto. Comece pela Criação Automática!</p>
                </div>
            </div>
          </div>
        )}

        {view === 'chat' && (
          <ChatAssistant user={user} onCreateFromTheme={handleCreateFromChat} />
        )}

        {view === 'create' && (
          <ServiceForm onSubmit={handleGenerate} isLoading={isGenerating} initialTheme={chatTheme} />
        )}

        {view === 'manual' && (
          <ManualBuilder user={user} onFinish={handleManualFinish} />
        )}

        {view === 'preview' && generatedService && (
          <ServicePreview 
            service={generatedService} 
            user={user}
            onDownload={handleDownloadPDF}
            onUpgrade={() => setIsPricingOpen(true)}
            onBack={() => setView('dashboard')}
          />
        )}
      </Layout>

      <PricingModal 
        isOpen={isPricingOpen} 
        onClose={() => setIsPricingOpen(false)}
        onSubscribe={handleSubscribe}
      />
    </>
  );
}

export default App;