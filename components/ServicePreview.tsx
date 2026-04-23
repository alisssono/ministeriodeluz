import React from 'react';
import { GeneratedService, User, PlanTier } from '../types';
import { Download, Lock, Music, Book, Clock, AlertCircle, ArrowLeft, Printer, Flame, Lightbulb } from 'lucide-react';

interface ServicePreviewProps {
  service: GeneratedService;
  user: User;
  onDownload: () => void;
  onUpgrade: () => void;
  onBack: () => void;
}

export const ServicePreview: React.FC<ServicePreviewProps> = ({ 
  service, user, onDownload, onUpgrade, onBack 
}) => {
  const isPremium = user.plan !== PlanTier.FREE;

  return (
    <div className="animate-fadeIn pb-20">
      
      {/* Action Bar */}
      <div className="sticky top-0 z-30 bg-[#F8FAFC]/80 backdrop-blur-md border-b border-slate-200/50 py-4 px-6 -mx-6 md:-mx-10 mb-8 flex justify-between items-center">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition">
               <ArrowLeft size={20} />
            </button>
            <div>
               <h2 className="text-lg font-bold text-slate-800 leading-tight line-clamp-1">{service.theme}</h2>
               <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded">Rascunho Gerado</span>
            </div>
         </div>
         
         <div className="flex gap-2">
            {isPremium && (
               <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition" title="Imprimir">
                 <Printer size={20} />
               </button>
            )}
            <button
              onClick={isPremium ? onDownload : onUpgrade}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold shadow-md transition transform hover:-translate-y-0.5 text-sm ${
                isPremium 
                ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:brightness-110'
              }`}
            >
              {isPremium ? <Download size={18} /> : <Lock size={18} />}
              {isPremium ? 'Baixar PDF' : 'Desbloquear PDF'}
            </button>
         </div>
      </div>

      {/* Main Document View - Simulated Paper */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-2xl shadow-slate-300/50 rounded-sm min-h-[1100px] relative overflow-hidden">
           
           {/* Document Header Visual */}
           <div className="bg-[#1e1b4b] text-white p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Flame size={120} />
              </div>
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="h-1 w-12 bg-amber-500 rounded-full"></div>
                    <span className="uppercase tracking-[0.2em] text-xs font-bold text-amber-300">Ministério de Culto & Ensino</span>
                 </div>
                 <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-4">{service.theme}</h1>
                 <p className="text-indigo-200 text-lg font-light italic border-l-2 border-amber-500 pl-4">{service.mainScripture}</p>
              </div>
           </div>

           <div className="p-12 md:p-16 space-y-12 text-slate-800 leading-relaxed">
              
              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-8 border-b border-slate-100 pb-8">
                 <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Objetivo Espiritual</span>
                    <p className="font-medium">{service.mainObjective}</p>
                 </div>
                 <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Atmosfera / Visual</span>
                    <p className="font-medium flex items-center gap-2"><Lightbulb size={16} className="text-amber-500"/> {service.visualAids}</p>
                 </div>
              </div>

              {/* Liturgy */}
              <section>
                 <h3 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-6">
                    <span className="bg-indigo-100 text-indigo-600 p-1.5 rounded-md"><Clock size={20} /></span>
                    Ordem do Culto
                 </h3>
                 <div className="space-y-0">
                    {service.liturgy.map((item, idx) => (
                       <div key={idx} className="flex gap-6 py-4 border-b border-slate-50 last:border-0 group hover:bg-slate-50/50 transition px-2 -mx-2 rounded-lg">
                          <span className="font-mono text-indigo-600 font-bold text-sm pt-1 whitespace-nowrap">{item.time}</span>
                          <div>
                             <h4 className="font-bold text-slate-900">{item.title}</h4>
                             <p className="text-slate-600 text-sm mt-1 leading-relaxed">{item.description}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              {/* Sermon */}
              <section className="bg-slate-50/50 p-8 rounded-2xl border border-slate-100">
                 <h3 className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-6">
                    <span className="bg-indigo-100 text-indigo-600 p-1.5 rounded-md"><Book size={20} /></span>
                    Pregação (Esboço)
                 </h3>
                 
                 <div className="prose prose-slate max-w-none">
                    <h4 className="text-2xl font-bold text-indigo-900 mb-4">{service.sermon.title}</h4>
                    
                    {/* Context Box */}
                    <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 rounded-r-lg">
                        <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">Contexto Bíblico</span>
                        <p className="text-sm text-amber-900 italic m-0">{service.sermon.theologicalContext}</p>
                    </div>

                    <div className="mb-8 text-slate-600">
                       {service.sermon.intro}
                    </div>

                    <div className="space-y-8">
                       {service.sermon.points.map((point, i) => (
                          <div key={i} className="relative pl-6">
                             <div className="absolute left-0 top-1 w-0.5 h-full bg-indigo-200"></div>
                             <div className="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-white"></div>
                             <h5 className="font-bold text-lg text-slate-900 mb-1">{point.title}</h5>
                             {point.scriptureReference && <p className="text-xs text-slate-500 italic mb-2">{point.scriptureReference}</p>}
                             <p className="text-slate-700">{point.content}</p>
                          </div>
                       ))}
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-slate-200">
                       <h5 className="font-bold text-slate-900 mb-2">Conclusão e Apelo</h5>
                       <p className="font-medium text-slate-800">{service.sermon.conclusion}</p>
                    </div>
                 </div>
              </section>
              
              {/* Ministry Time */}
               <section className="bg-indigo-50/50 p-8 rounded-2xl border border-indigo-100">
                 <h3 className="flex items-center gap-3 text-xl font-bold text-indigo-900 mb-4">
                    <span className="bg-white text-indigo-600 p-1.5 rounded-md shadow-sm"><Flame size={20} /></span>
                    Momento de Ministração (Apelo)
                 </h3>
                 <p className="text-indigo-800 leading-relaxed">{service.ministryTime}</p>
              </section>

              {/* Footer Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                 <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                       <Music size={18} /> Louvores
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700">
                       {service.songSuggestions.map((song, i) => (
                          <li key={i} className="flex items-center gap-2">
                             <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                             {song}
                          </li>
                       ))}
                    </ul>
                 </div>
                 <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                       <AlertCircle size={18} /> Avisos
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{service.offeringAndNotices}</p>
                 </div>
              </div>

           </div>
           
           {/* Document Footer */}
           <div className="bg-slate-100 p-8 text-center text-xs text-slate-400 uppercase tracking-widest font-semibold border-t border-slate-200">
              Departamento de Ensino & Culto • Uso Interno
           </div>
        </div>
      </div>
    </div>
  );
};