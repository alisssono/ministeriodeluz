import React, { useState, useEffect } from 'react';
import { ServiceFormState, ServiceType, ServiceStyle } from '../types';
import { SERVICE_TYPES, SERVICE_STYLES, OBJECTIVES, TARGET_AUDIENCES, DURATIONS } from '../constants';
import { Wand2, Loader2, ArrowRight, ArrowLeft, CheckCircle2, Layout, Music, Users, Clock, Target, BookOpen } from 'lucide-react';

interface ServiceFormProps {
  onSubmit: (data: ServiceFormState) => void;
  isLoading: boolean;
  initialTheme?: string;
}

export const ServiceForm: React.FC<ServiceFormProps> = ({ onSubmit, isLoading, initialTheme }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ServiceFormState>({
    theme: '',
    type: ServiceType.DOMINICAL,
    objective: OBJECTIVES[0],
    style: ServiceStyle.CONTEMPORANEO,
    targetAudience: TARGET_AUDIENCES[0],
    duration: DURATIONS[1],
  });

  // Pre-fill theme if provided from chat
  useEffect(() => {
    if (initialTheme) {
      setFormData(prev => ({ ...prev, theme: initialTheme }));
    }
  }, [initialTheme]);

  const handleChange = (field: keyof ServiceFormState, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 animate-fadeIn">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full animate-pulse"></div>
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-indigo-100 relative z-10 mb-8">
            <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
          </div>
        </div>
        <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Criando seu Culto...</h3>
        <p className="text-slate-500 max-w-lg text-lg leading-relaxed">
          Nossa IA está analisando textos bíblicos, selecionando louvores e estruturando um sermão exclusivo para o tema <span className="text-indigo-600 font-semibold">"{formData.theme}"</span>.
        </p>
      </div>
    );
  }

  // --- UI Components for the Form ---
  
  const SelectionCard = ({ selected, onClick, label, icon: Icon }: any) => (
    <div 
      onClick={onClick}
      className={`cursor-pointer rounded-xl border-2 p-5 flex flex-col items-center justify-center text-center transition-all duration-200 h-full ${
        selected 
          ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-md transform scale-[1.02]' 
          : 'border-slate-100 bg-white text-slate-600 hover:border-slate-300 hover:shadow-sm'
      }`}
    >
      <div className={`mb-3 p-3 rounded-full ${selected ? 'bg-indigo-100' : 'bg-slate-50'}`}>
        <Icon size={24} className={selected ? 'text-indigo-600' : 'text-slate-400'} />
      </div>
      <span className="font-semibold text-sm">{label}</span>
      {selected && <div className="absolute top-3 right-3 text-indigo-600"><CheckCircle2 size={16} /></div>}
    </div>
  );

  const PillOption = ({ selected, onClick, label }: any) => (
    <button
      type="button"
      onClick={onClick}
      className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 border ${
        selected
          ? 'bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/20'
          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-3">Novo Planejamento</h2>
        <p className="text-slate-500 text-lg">Defina os parâmetros para a Inteligência Artificial</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden min-h-[500px] flex flex-col">
          
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-50">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-violet-500 h-1.5 transition-all duration-500 ease-out" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <div className="p-8 md:p-12 flex-1 flex flex-col">
            
            {/* Step 1: Core Info */}
            {step === 1 && (
              <div className="space-y-10 animate-fadeIn flex-1">
                <div className="space-y-4">
                   <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                      <BookOpen size={16} /> Tema Principal
                   </label>
                   <input
                    type="text"
                    required
                    autoFocus
                    placeholder="Ex: Fé Inabalável em Tempos de Crise"
                    className="w-full text-3xl md:text-4xl font-bold placeholder:text-slate-200 text-slate-900 border-b-2 border-slate-100 py-4 focus:border-indigo-600 focus:outline-none transition-colors bg-transparent"
                    value={formData.theme}
                    onChange={(e) => handleChange('theme', e.target.value)}
                  />
                  <p className="text-slate-400 text-sm">Digite o tema e nós cuidaremos de toda a teologia e estrutura.</p>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                     <Layout size={16} /> Tipo de Culto
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {SERVICE_TYPES.slice(0, 5).map(t => (
                      <SelectionCard 
                        key={t} 
                        label={t} 
                        icon={Layout} 
                        selected={formData.type === t}
                        onClick={() => handleChange('type', t)}
                      />
                    ))}
                     {SERVICE_TYPES.slice(5).map(t => (
                      <SelectionCard 
                        key={t} 
                        label={t} 
                        icon={Layout} 
                        selected={formData.type === t}
                        onClick={() => handleChange('type', t)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Style & Audience */}
            {step === 2 && (
              <div className="space-y-10 animate-fadeIn flex-1">
                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                     <Music size={16} /> Estilo do Culto
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {SERVICE_STYLES.map(s => (
                      <PillOption 
                        key={s} 
                        label={s} 
                        selected={formData.style === s} 
                        onClick={() => handleChange('style', s)}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-4">
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                        <Target size={16} /> Objetivo
                      </label>
                      <select
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 font-medium text-slate-700 focus:border-indigo-500 focus:ring-0 outline-none transition appearance-none cursor-pointer hover:bg-white"
                        value={formData.objective}
                        onChange={(e) => handleChange('objective', e.target.value)}
                      >
                        {OBJECTIVES.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                   </div>

                   <div className="space-y-4">
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                        <Users size={16} /> Público Alvo
                      </label>
                      <select
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 font-medium text-slate-700 focus:border-indigo-500 focus:ring-0 outline-none transition appearance-none cursor-pointer hover:bg-white"
                        value={formData.targetAudience}
                        onChange={(e) => handleChange('targetAudience', e.target.value)}
                      >
                        {TARGET_AUDIENCES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                   </div>
                </div>

                <div className="space-y-4">
                   <label className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                      <Clock size={16} /> Duração Total
                   </label>
                   <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl inline-flex">
                      {DURATIONS.map(d => (
                         <button
                           key={d}
                           type="button"
                           onClick={() => handleChange('duration', d)}
                           className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                             formData.duration === d 
                               ? 'bg-white text-indigo-600 shadow-sm' 
                               : 'text-slate-400 hover:text-slate-600'
                           }`}
                         >
                           {d}
                         </button>
                      ))}
                   </div>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="space-y-8 animate-fadeIn text-center flex-1 flex flex-col justify-center items-center">
                 <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                    <Wand2 size={32} />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900">Tudo pronto para criar!</h3>
                 <p className="text-slate-500 max-w-md">
                   Vamos gerar um culto <strong>{formData.style}</strong> sobre <strong>"{formData.theme}"</strong> com foco em <strong>{formData.objective}</strong>.
                 </p>
                 
                 <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 w-full max-w-lg mt-4 text-left">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                       <div>
                         <span className="text-slate-400 block mb-1">Público</span>
                         <span className="font-semibold text-slate-700">{formData.targetAudience}</span>
                       </div>
                       <div>
                         <span className="text-slate-400 block mb-1">Duração</span>
                         <span className="font-semibold text-slate-700">{formData.duration}</span>
                       </div>
                       <div>
                         <span className="text-slate-400 block mb-1">Tipo</span>
                         <span className="font-semibold text-slate-700">{formData.type}</span>
                       </div>
                    </div>
                 </div>
              </div>
            )}

            {/* Navigation Actions */}
            <div className="mt-12 flex justify-between items-center pt-6 border-t border-slate-100">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex items-center gap-2 text-slate-500 font-semibold px-4 py-3 hover:text-slate-800 transition rounded-lg hover:bg-slate-50"
                >
                  <ArrowLeft size={18} /> Voltar
                </button>
              ) : (
                <div></div>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!formData.theme}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-xl flex items-center gap-3 transition shadow-xl shadow-slate-900/10 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Continuar <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold py-4 px-10 rounded-xl flex items-center gap-3 transition shadow-xl shadow-indigo-600/30 transform hover:-translate-y-1"
                >
                  <Wand2 size={20} />
                  Gerar Culto Agora
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};