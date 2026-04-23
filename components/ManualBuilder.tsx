import React, { useState } from 'react';
import { GeneratedService, LiturgyItem, SermonStructure, SermonPoint, User, PlanTier } from '../types';
import { generateSingleSuggestion } from '../services/geminiService';
import { Sparkles, Save, Plus, Trash2, ArrowRight, Wand2, FileText, Music, BookOpen, Mic } from 'lucide-react';

interface ManualBuilderProps {
  user: User;
  onFinish: (service: GeneratedService) => void;
}

export const ManualBuilder: React.FC<ManualBuilderProps> = ({ user, onFinish }) => {
  const [loadingSection, setLoadingSection] = useState<string | null>(null);
  const [activePrompt, setActivePrompt] = useState<string>(''); // Prompt do usuário para a IA
  
  // Estado inicial vazio
  const [service, setService] = useState<GeneratedService>({
    theme: '',
    mainObjective: '',
    mainScripture: '',
    supportingScriptures: [],
    liturgy: [],
    sermon: {
      title: '',
      theologicalContext: '',
      intro: '',
      points: [],
      conclusion: ''
    },
    practicalApplications: [],
    ministryTime: '',
    visualAids: '',
    openingPrayer: '',
    closingPrayer: '',
    songSuggestions: [],
    offeringAndNotices: ''
  });

  // Funções de atualização do estado
  const updateField = (field: keyof GeneratedService, value: any) => {
    setService(prev => ({ ...prev, [field]: value }));
  };

  const updateSermon = (field: keyof SermonStructure, value: any) => {
    setService(prev => ({ ...prev, sermon: { ...prev.sermon, [field]: value } }));
  };

  // Funções de Lista (Liturgia e Pontos)
  const addLiturgyItem = () => {
    setService(prev => ({
      ...prev,
      liturgy: [...prev.liturgy, { time: '00:00', title: '', description: '' }]
    }));
  };

  const removeLiturgyItem = (idx: number) => {
    setService(prev => ({
      ...prev,
      liturgy: prev.liturgy.filter((_, i) => i !== idx)
    }));
  };

  const updateLiturgyItem = (idx: number, field: keyof LiturgyItem, value: string) => {
    const newLiturgy = [...service.liturgy];
    newLiturgy[idx] = { ...newLiturgy[idx], [field]: value };
    setService(prev => ({ ...prev, liturgy: newLiturgy }));
  };

  const addSermonPoint = () => {
    setService(prev => ({
      ...prev,
      sermon: {
        ...prev.sermon,
        points: [...prev.sermon.points, { title: '', content: '', scriptureReference: '' }]
      }
    }));
  };

  const removeSermonPoint = (idx: number) => {
    setService(prev => ({
      ...prev,
      sermon: { ...prev.sermon, points: prev.sermon.points.filter((_, i) => i !== idx) }
    }));
  };

  const updateSermonPoint = (idx: number, field: keyof SermonPoint, value: string) => {
    const newPoints = [...service.sermon.points];
    newPoints[idx] = { ...newPoints[idx], [field]: value };
    setService(prev => ({ ...prev, sermon: { ...prev.sermon, points: newPoints } }));
  };

  // A MAGIA: Função que chama a IA para um campo específico
  const handleAiSuggest = async (section: string, targetField: string, isArray: boolean = false, arrayIndex?: number) => {
    const userDesire = window.prompt(`O que você deseja para ${section}? (Ex: "Algo sobre fé", "Louvores antigos")`, activePrompt);
    if (!userDesire) return;

    setLoadingSection(targetField);
    try {
      const suggestion = await generateSingleSuggestion(section, service, userDesire);
      
      if (targetField.startsWith('sermon.')) {
        const fieldName = targetField.split('.')[1] as keyof SermonStructure;
        updateSermon(fieldName, suggestion);
      } else if (isArray && arrayIndex !== undefined) {
         // Lógica específica para arrays complexos omitida por brevidade no MVP manual,
         // focando em campos de texto direto. Para arrays, o usuário edita.
      } else {
        // Campos de texto simples
        updateField(targetField as keyof GeneratedService, suggestion);
      }
    } catch (e) {
      alert("Erro ao gerar sugestão.");
    } finally {
      setLoadingSection(null);
    }
  };

  // UI Components
  const SectionHeader = ({ icon: Icon, title, description }: any) => (
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
      <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
        <Icon size={24} />
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );

  const MagicButton = ({ onClick, loading }: { onClick: () => void, loading: boolean }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="absolute right-2 top-2 p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors group"
      title="Pedir sugestão para a IA"
    >
      <Sparkles size={18} className={loading ? "animate-spin" : "group-hover:scale-110 transition-transform"} />
    </button>
  );

  const InputGroup = ({ label, value, onChange, fieldName, sectionName, multiline = false }: any) => (
    <div className="mb-6 relative">
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <div className="relative">
        {multiline ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-4 pr-12 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none min-h-[100px] transition bg-white"
            placeholder="Digite ou peça uma sugestão..."
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-4 pr-12 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition bg-white"
            placeholder="Digite aqui..."
          />
        )}
        <MagicButton 
          onClick={() => handleAiSuggest(sectionName, fieldName)} 
          loading={loadingSection === fieldName} 
        />
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-fadeIn">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Criação Manual Assistida</h2>
        <p className="text-slate-500">Você está no comando. Preencha os campos ou clique na <Sparkles size={14} className="inline text-indigo-500"/> para receber ideias.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* SEÇÃO 1: TEMA E VISÃO */}
        <div className="p-8">
          <SectionHeader icon={Wand2} title="Visão Geral" description="O fundamento do seu culto." />
          
          <InputGroup 
            label="Tema do Culto" 
            value={service.theme} 
            onChange={(v: string) => updateField('theme', v)}
            fieldName="theme"
            sectionName="Tema do Culto"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputGroup 
              label="Objetivo Espiritual" 
              value={service.mainObjective} 
              onChange={(v: string) => updateField('mainObjective', v)}
              fieldName="mainObjective"
              sectionName="Objetivo do Culto"
            />
            <InputGroup 
              label="Texto Bíblico Base" 
              value={service.mainScripture} 
              onChange={(v: string) => updateField('mainScripture', v)}
              fieldName="mainScripture"
              sectionName="Versículo Principal"
            />
          </div>
        </div>

        <div className="h-px bg-slate-100 w-full" />

        {/* SEÇÃO 2: PREGAÇÃO */}
        <div className="p-8 bg-slate-50/50">
          <SectionHeader icon={BookOpen} title="Esboço da Palavra" description="Estruture sua mensagem." />
          
          <InputGroup 
            label="Título da Mensagem" 
            value={service.sermon.title} 
            onChange={(v: string) => updateSermon('title', v)}
            fieldName="sermon.title"
            sectionName="Título do Sermão"
          />

          <InputGroup 
            label="Contexto Bíblico/Teológico" 
            value={service.sermon.theologicalContext} 
            onChange={(v: string) => updateSermon('theologicalContext', v)}
            fieldName="sermon.theologicalContext"
            sectionName="Contexto Teológico"
            multiline
          />

          <InputGroup 
            label="Introdução" 
            value={service.sermon.intro} 
            onChange={(v: string) => updateSermon('intro', v)}
            fieldName="sermon.intro"
            sectionName="Introdução do Sermão"
            multiline
          />

          <div className="space-y-4 mb-6">
            <label className="block text-sm font-semibold text-slate-700">Tópicos da Mensagem</label>
            {service.sermon.points.map((point, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 relative group">
                <button 
                  onClick={() => removeSermonPoint(idx)}
                  className="absolute right-2 top-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
                <input 
                  placeholder={`Tópico ${idx + 1}`}
                  className="font-bold text-slate-800 w-full mb-2 outline-none"
                  value={point.title}
                  onChange={(e) => updateSermonPoint(idx, 'title', e.target.value)}
                />
                <textarea 
                  placeholder="Conteúdo..."
                  className="w-full text-sm text-slate-600 outline-none resize-none bg-transparent"
                  rows={2}
                  value={point.content}
                  onChange={(e) => updateSermonPoint(idx, 'content', e.target.value)}
                />
              </div>
            ))}
            <button 
              onClick={addSermonPoint}
              className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2 font-medium"
            >
              <Plus size={16} /> Adicionar Tópico
            </button>
          </div>

          <InputGroup 
            label="Conclusão" 
            value={service.sermon.conclusion} 
            onChange={(v: string) => updateSermon('conclusion', v)}
            fieldName="sermon.conclusion"
            sectionName="Conclusão do Sermão"
            multiline
          />
        </div>

        <div className="h-px bg-slate-100 w-full" />

        {/* SEÇÃO 3: ORDEM DO CULTO */}
        <div className="p-8">
           <SectionHeader icon={FileText} title="Ordem do Culto" description="Cronograma da liturgia." />
           
           <div className="space-y-3 mb-6">
             {service.liturgy.map((item, idx) => (
               <div key={idx} className="flex gap-3 items-start">
                 <input 
                   className="w-20 p-3 rounded-lg border border-slate-200 text-sm font-mono"
                   placeholder="00:00"
                   value={item.time}
                   onChange={(e) => updateLiturgyItem(idx, 'time', e.target.value)}
                 />
                 <div className="flex-1 space-y-2">
                   <input 
                     className="w-full p-3 rounded-lg border border-slate-200 font-semibold text-sm"
                     placeholder="Nome do Momento"
                     value={item.title}
                     onChange={(e) => updateLiturgyItem(idx, 'title', e.target.value)}
                   />
                   <input 
                     className="w-full p-3 rounded-lg border border-slate-200 text-sm text-slate-600"
                     placeholder="Descrição..."
                     value={item.description}
                     onChange={(e) => updateLiturgyItem(idx, 'description', e.target.value)}
                   />
                 </div>
                 <button 
                    onClick={() => removeLiturgyItem(idx)}
                    className="p-3 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
               </div>
             ))}
             <button 
                onClick={addLiturgyItem}
                className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 mt-2"
              >
                <Plus size={16} /> Novo Item
              </button>
           </div>
        </div>

        <div className="h-px bg-slate-100 w-full" />

        {/* SEÇÃO 4: EXTRAS */}
        <div className="p-8 bg-slate-50/50">
           <SectionHeader icon={Music} title="Louvores & Detalhes" description="Músicas, avisos e ambiente." />
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup 
                label="Ministração / Apelo" 
                value={service.ministryTime} 
                onChange={(v: string) => updateField('ministryTime', v)}
                fieldName="ministryTime"
                sectionName="Momento de Apelo"
                multiline
              />
              <InputGroup 
                label="Sugestão Visual / Ambiente" 
                value={service.visualAids} 
                onChange={(v: string) => updateField('visualAids', v)}
                fieldName="visualAids"
                sectionName="Iluminação e Decoração"
                multiline
              />
           </div>

           <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Lista de Louvores (Separar por vírgula)</label>
              <div className="relative">
                <textarea
                  value={service.songSuggestions.join(', ')}
                  onChange={(e) => updateField('songSuggestions', e.target.value.split(', '))}
                  className="w-full p-4 pr-12 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none min-h-[80px] transition bg-white"
                  placeholder="Ex: Quebra-me, Ousado Amor..."
                />
                 <MagicButton 
                    onClick={async () => {
                      const list = await generateSingleSuggestion("Lista de Louvores", service, "Sugira 4 músicas para o tema");
                      updateField('songSuggestions', [list]);
                    }} 
                    loading={loadingSection === 'songs'} 
                  />
              </div>
           </div>
        </div>

      </div>

      <div className="mt-8 flex justify-end gap-4">
        <button 
          onClick={() => onFinish(service)}
          className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-4 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-slate-900/10 transition-transform hover:-translate-y-1"
        >
          <Save size={20} />
          Finalizar e Gerar Documento
        </button>
      </div>
    </div>
  );
};