import React from 'react';
import { LogOut, LayoutDashboard, PlusCircle, Settings, CreditCard, ChevronRight, User as UserIcon, Flame, PenTool, MessageSquare } from 'lucide-react';
import { User, PlanTier } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  currentView: string;
  onChangeView: (view: string) => void;
  onUpgrade: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, user, onLogout, currentView, onChangeView, onUpgrade 
}) => {
  const isPremium = user.plan !== PlanTier.FREE;
  const isFemale = user.isFemale;

  // Dynamic Theme Colors - Enhanced for Better Visibility
  const activeNavItemBg = isFemale ? 'bg-rose-600 shadow-rose-500/30' : 'bg-indigo-600 shadow-indigo-900/20';
  const activeIconColor = isFemale ? 'text-rose-100' : 'text-indigo-200';
  const hoverIconColor = isFemale ? 'group-hover:text-rose-400' : 'group-hover:text-indigo-400';
  const logoGradient = isFemale ? 'from-pink-500 via-rose-500 to-rose-600 shadow-rose-500/20' : 'from-indigo-500 via-indigo-600 to-violet-600';
  const glowColor = isFemale ? 'bg-rose-500/20' : 'bg-indigo-600/10';
  const badgeColor = isFemale ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';
  const upgradeBtnColor = isFemale ? 'from-pink-500 to-rose-600 shadow-rose-900/20' : 'from-amber-500 to-orange-500 shadow-amber-900/20';

  const NavItem = ({ id, icon: Icon, label }: { id: string; icon: any; label: string }) => (
    <button 
      onClick={() => onChangeView(id)}
      className={`w-full group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 border border-transparent ${
        currentView === id
          ? `${activeNavItemBg} text-white shadow-lg font-medium` 
          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} className={currentView === id ? activeIconColor : `${hoverIconColor} transition-colors`} />
        <span className="font-medium text-sm tracking-wide">{label}</span>
      </div>
      {currentView === id && <ChevronRight size={14} className={`${activeIconColor} opacity-50`} />}
    </button>
  );

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar Premium */}
      <aside className="w-72 bg-[#0B1120] text-white flex flex-col hidden md:flex border-r border-slate-800 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className={`absolute top-0 left-0 w-full h-96 ${glowColor} blur-[80px] pointer-events-none`}></div>

        <div className="p-8 relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className={`flex-shrink-0 w-10 h-10 bg-gradient-to-br ${logoGradient} rounded-xl shadow-inner border border-white/10 flex items-center justify-center`}>
               <Flame className="text-white" size={20} fill="currentColor" fillOpacity={0.2} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-tight">Pregador<br/>Premium</h1>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <NavItem id="dashboard" icon={LayoutDashboard} label="Visão Geral" />
            <NavItem id="chat" icon={MessageSquare} label="Consultor Pastoral" />
            <NavItem id="create" icon={PlusCircle} label="IA Automática" />
            <NavItem id="manual" icon={PenTool} label="Manual Assistido" />
          </div>

          <div className="mt-8">
            <h3 className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Conta</h3>
            <div className="space-y-1.5">
              <button className="w-full group flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 transition-all">
                <CreditCard size={20} className={`${hoverIconColor} transition-colors`} />
                <span className="font-medium text-sm">Assinatura</span>
              </button>
              <button className="w-full group flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 transition-all">
                <Settings size={20} className={`${hoverIconColor} transition-colors`} />
                <span className="font-medium text-sm">Configurações</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800/50 bg-[#0F172A] relative z-10">
          {/* User Profile Card */}
          <div className="flex items-center gap-3 mb-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white border border-white/10 shadow-sm ${isFemale ? 'bg-rose-600' : 'bg-slate-700'}`}>
               <UserIcon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
             <div className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide border flex-1 text-center ${isPremium ? badgeColor : 'bg-slate-700 text-slate-400 border-slate-600'}`}>
                 {isPremium ? 'PRO MEMBER' : 'FREE TIER'}
             </div>
             {!isPremium && (
               <button onClick={onUpgrade} className={`text-[10px] bg-gradient-to-r ${upgradeBtnColor} text-white px-3 py-1 rounded-md font-bold hover:brightness-110 shadow-lg transition-all`}>
                 UPGRADE
               </button>
             )}
          </div>
          
          <button 
            onClick={onLogout}
            className="w-full mt-4 flex items-center justify-center gap-2 px-3 py-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-xs font-medium"
          >
            <LogOut size={14} />
            Encerrar Sessão
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto relative bg-[#F8FAFC]">
        {/* Mobile Header */}
        <div className="md:hidden bg-[#0B1120] text-white p-4 flex justify-between items-center sticky top-0 z-50 border-b border-slate-800">
          <div className="flex items-center gap-3">
             <div className={`w-8 h-8 bg-gradient-to-br ${logoGradient} rounded-lg flex items-center justify-center`}>
               <Flame className="text-white" size={16} />
            </div>
            <span className="font-bold tracking-tight">Pregador Premium</span>
          </div>
          <button onClick={onLogout} className="text-slate-400">
            <LogOut size={20} />
          </button>
        </div>

        <div className="p-6 md:p-10 max-w-[1600px] mx-auto min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
};