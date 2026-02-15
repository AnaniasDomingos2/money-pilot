import React, { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { SavingsGoal } from '../types';
import { Calculator, Save, Target } from 'lucide-react';

interface GoalTrackerProps {
  currentGoal: SavingsGoal;
  onUpdateGoal: (goal: SavingsGoal) => void;
}

export const GoalTracker: React.FC<GoalTrackerProps> = ({ currentGoal, onUpdateGoal }) => {
  const [goal, setGoal] = useState<SavingsGoal>(currentGoal);
  const [calculation, setCalculation] = useState({ daily: 0, weekly: 0, monthly: 0 });

  useEffect(() => {
    // Recalculate whenever inputs change
    const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
    const months = Math.max(0.1, goal.deadlineMonths); // avoid division by zero
    
    setCalculation({
      monthly: remaining / months,
      weekly: remaining / (months * 4),
      daily: remaining / (months * 30)
    });
  }, [goal]);

  const handleSave = () => {
    onUpdateGoal(goal);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card title="Motor de Metas" subtitle="Defina o seu objetivo e deixe o copiloto calcular o plano.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Nome da Meta</label>
              <input
                type="text"
                value={goal.title}
                onChange={(e) => setGoal({...goal, title: e.target.value})}
                className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-foreground focus:ring-2 focus:ring-accent/50 outline-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Alvo (€)</label>
                <input
                  type="number"
                  value={goal.targetAmount}
                  onChange={(e) => setGoal({...goal, targetAmount: parseFloat(e.target.value) || 0})}
                  className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-foreground focus:ring-2 focus:ring-accent/50 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Já tens (€)</label>
                <input
                  type="number"
                  value={goal.currentAmount}
                  onChange={(e) => setGoal({...goal, currentAmount: parseFloat(e.target.value) || 0})}
                  className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-foreground focus:ring-2 focus:ring-accent/50 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Prazo (Meses)</label>
              <input
                type="range"
                min="1"
                max="24"
                step="1"
                value={goal.deadlineMonths}
                onChange={(e) => setGoal({...goal, deadlineMonths: parseInt(e.target.value)})}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="text-right text-sm text-emerald-400 font-medium mt-1">{goal.deadlineMonths} Meses</div>
            </div>

            <button 
              onClick={handleSave}
              className="w-full bg-accent hover:bg-indigo-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors"
            >
              <Save size={18} />
              Atualizar Meta
            </button>
          </div>

          {/* Calculator Output */}
          <div className="bg-muted/50 rounded-xl p-6 border border-white/5 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Calculator size={18} />
              <span className="text-sm uppercase tracking-wider font-semibold">Plano de Poupança</span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg border border-white/5">
                <span className="text-sm text-muted-foreground">Poupança Diária</span>
                <span className="text-xl font-bold text-emerald-400">{calculation.daily.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg border border-white/5">
                <span className="text-sm text-muted-foreground">Poupança Semanal</span>
                <span className="text-xl font-bold text-emerald-400">{calculation.weekly.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg border border-white/5">
                <span className="text-sm text-muted-foreground">Poupança Mensal</span>
                <span className="text-xl font-bold text-emerald-400">{calculation.monthly.toFixed(2)}€</span>
              </div>
            </div>

            <div className="text-xs text-muted-foreground text-center leading-relaxed">
              Para atingir <span className="text-foreground font-medium">{goal.targetAmount}€</span> em {goal.deadlineMonths} meses, precisas de consistência. O MoneyPilot sugere separar o valor semanalmente.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};