import React from 'react';
import { LayoutDashboard, PlusCircle, Target, Sparkles, Settings } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Registar', icon: PlusCircle },
    { id: 'insights', label: 'Insights AI', icon: Sparkles },
    // Target (Goals) is integrated into Dashboard/Settings in MVP usually, but let's separate for clarity if needed. 
    // For this MVP, let's keep it simple.
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-secondary/30 backdrop-blur-xl border-r border-white/5">
        <div className="p-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-indigo-500 bg-clip-text text-transparent">
            MoneyPilot
          </h1>
          <p className="text-xs text-muted-foreground mt-1">v0.1.0 MVP</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
             const Icon = item.icon;
             const isActive = currentView === item.id;
             return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id as ViewState)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-emerald-900/20' 
                  : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
             );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground transition-colors">
            <Settings size={20} />
            <span className="font-medium">Definições</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-secondary/90 backdrop-blur-xl border-t border-white/5 z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
             const Icon = item.icon;
             const isActive = currentView === item.id;
             return (
               <button
                  key={item.id}
                  onClick={() => onChangeView(item.id as ViewState)}
                  className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                    isActive ? 'text-emerald-400' : 'text-muted-foreground'
                  }`}
               >
                 <Icon size={isActive ? 24 : 20} className="transition-all" />
                 <span className="text-[10px] font-medium">{item.label}</span>
               </button>
             )
          })}
        </div>
      </nav>
    </>
  );
};