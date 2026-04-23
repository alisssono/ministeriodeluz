import React, { useState } from 'react';
import { Check, X, Lock, ShieldCheck, XCircle } from 'lucide-react';
import { PLANS } from '../constants';
import { PlanTier } from '../types';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: (plan: PlanTier) => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative">
        
        <div className="p-8 md:p-12">
          <div className="text-center mb-12">
            <div className="flex justify-end absolute top-6 right-6">
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
                <X size={24} />
              </button>
            </div>
            <div className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
               Acesso Limitado
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Atualize para o Premium</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Devido à alta demanda, estamos liberando novas vagas em lotes. Confira abaixo qual plano se encaixa melhor no seu momento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`relative rounded-2xl border-2 p-6 flex flex-col ${
                  plan.recommended 
                    ? 'border-indigo-600 bg-indigo-50/20' 
                    : 'border-slate-100 bg-white opacity-80'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">
                    Mais Popular
                  </span>
                )}
                
                <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-900">{plan.price}</span>
                  <span className="ml-1 text-slate-500 font-medium">{plan.period}</span>
                </div>

                <div className="mt-6 mb-6">
                   {/* Vantagens Específicas */}
                   {plan.id === 'monthly' && (
                     <p className="text-sm text-slate-600 italic">"Ideal para pastores que querem testar a ferramenta por um curto período sem compromisso de longo prazo."</p>
                   )}
                   {plan.id === 'quarterly' && (
                     <p className="text-sm text-slate-600 italic">"O equilíbrio perfeito. Tempo suficiente para planejar um trimestre inteiro de cultos."</p>
                   )}
                   {plan.id === 'annual' && (
                     <p className="text-sm text-slate-600 italic">"Para igrejas organizadas. Garante o planejamento do ano todo com o maior desconto possível."</p>
                   )}
                </div>

                <ul className="space-y-4 flex-1 mb-8 border-t border-slate-100 pt-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="flex-shrink-0 bg-green-100 rounded-full p-1">
                        <Check size={12} className="text-green-600" />
                      </div>
                      <p className="ml-3 text-sm text-slate-700 font-medium">{feature}</p>
                    </li>
                  ))}
                  
                  {/* Desvantagens (Honestidade) */}
                  {plan.id === 'monthly' && (
                     <li className="flex items-start opacity-60">
                       <div className="flex-shrink-0 bg-red-50 rounded-full p-1">
                         <XCircle size={12} className="text-red-400" />
                       </div>
                       <p className="ml-3 text-sm text-slate-500">Maior custo mensal</p>
                     </li>
                  )}
                </ul>

                <button
                  disabled
                  className="w-full rounded-xl py-3 px-4 text-center text-sm font-bold border-2 border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Lock size={14} /> Aguarde Vagas
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-10 flex items-center justify-center gap-4 text-slate-400 text-xs">
             <span className="flex items-center gap-1"><ShieldCheck size={12}/> Teologia Verificada</span>
             <span>•</span>
             <span>Liberação gradual de acessos para garantir estabilidade.</span>
          </div>
        </div>
      </div>
    </div>
  );
};