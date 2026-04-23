import React, { useState, useRef, useEffect } from 'react';
import { Send, User as UserIcon, Bot, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { chatWithPastor } from '../services/geminiService';
import { ChatMessage, User } from '../types';

interface ChatAssistantProps {
  user: User;
  onCreateFromTheme: (theme: string) => void;
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ user, onCreateFromTheme }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: `A paz, Pastor ${user.name.split(' ')[1] || 'Amado'}. Sou seu Consultor Pastoral. Estou acompanhando o calendário cristão e as notícias desta semana. Em que posso ajudar na preparação do próximo culto?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Passa histórico recente para contexto (últimas 6 mensagens)
      const history = messages.slice(-6);
      const response = await chatWithPastor(history, userMsg.text);

      setMessages(prev => [...prev, {
        role: 'model',
        text: response,
        timestamp: new Date()
      }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const extractThemeAndCreate = (text: string) => {
    // Tenta extrair algo que pareça um tema, ou usa o texto todo se for curto.
    // Procura por "Tema:" ou aspas
    let themeToUse = text;
    
    const themeMatch = text.match(/Tema:\s*(.*?)(?:\n|$|\.)/i);
    if (themeMatch) {
      themeToUse = themeMatch[1].trim();
    } else {
        // Fallback: pega a primeira frase ou linha
        themeToUse = text.split('\n')[0].substring(0, 100);
    }

    onCreateFromTheme(themeToUse);
  };

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      
      {/* Header */}
      <div className="bg-slate-900 p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center border-2 border-slate-700">
              <Bot size={20} className="text-white" />
           </div>
           <div>
             <h2 className="text-white font-bold text-lg">Consultor Pastoral</h2>
             <p className="text-slate-400 text-xs flex items-center gap-1">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
               Online • Analisando Sazonalidade & Notícias
             </p>
           </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-indigo-100 text-indigo-600'
              }`}>
                {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
              </div>

              <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
              }`}>
                {msg.text}

                {/* Se for mensagem do modelo, mostra botão para gerar culto com base nela */}
                {msg.role === 'model' && idx > 0 && (
                   <div className="mt-4 pt-4 border-t border-slate-100">
                      <button 
                        onClick={() => extractThemeAndCreate(msg.text)}
                        className="flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-3 py-2 rounded-lg w-full justify-center hover:bg-indigo-100"
                      >
                        <Sparkles size={14} />
                        Gerar Culto Completo com esta ideia
                        <ArrowRight size={12} />
                      </button>
                   </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200 flex items-center gap-2 ml-11">
              <Loader2 size={16} className="animate-spin text-indigo-600" />
              <span className="text-xs text-slate-400">Consultando referências...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: Qual tema sugere para este domingo pós-feriado?"
          className="flex-1 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition"
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white p-4 rounded-xl transition-all shadow-lg shadow-indigo-200"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};