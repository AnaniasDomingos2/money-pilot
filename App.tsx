import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { GoalTracker } from './components/GoalTracker';
import { InsightsFeed } from './components/InsightsFeed';
import { Navbar } from './components/Navbar';
import { Transaction, SavingsGoal, ViewState } from './types';

// Initial Mock Data
const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Salário Mensal', amount: 1800, type: 'income', category: 'Salário', date: '2023-10-25' },
  { id: '2', description: 'Supermercado Continente', amount: 85.50, type: 'expense', category: 'Alimentação', date: '2023-10-26' },
  { id: '3', description: 'Netflix', amount: 12.99, type: 'expense', category: 'Lazer', date: '2023-10-27' },
  { id: '4', description: 'Freelance Design', amount: 350, type: 'income', category: 'Freelance', date: '2023-10-28' },
];

const INITIAL_GOAL: SavingsGoal = {
  title: 'Férias no Japão',
  targetAmount: 3000,
  currentAmount: 850,
  deadlineMonths: 6
};

export default function App() {
  const [view, setView] = useState<ViewState>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [goal, setGoal] = useState<SavingsGoal>(INITIAL_GOAL);

  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions(prev => [newTx, ...prev]);
    
    // Auto update goal if it's savings (mock logic)
    // In a real app, you'd allocate specific transfers to goals.
    setView('dashboard');
  };

  const handleUpdateGoal = (updatedGoal: SavingsGoal) => {
    setGoal(updatedGoal);
    // Could show a toast here
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-emerald-500/30">
      <Navbar currentView={view} onChangeView={setView} />
      
      <main className="md:ml-64 min-h-screen pb-20 md:pb-8">
        <header className="md:hidden flex items-center justify-between p-4 bg-secondary/30 backdrop-blur-md border-b border-white/5 sticky top-0 z-40">
           <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-indigo-500 bg-clip-text text-transparent">
            MoneyPilot
          </h1>
          <div className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold">
            MP
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {view === 'dashboard' && (
            <div className="space-y-8">
              <Dashboard transactions={transactions} goal={goal} />
              
              {/* Embed Goal Tracker directly in dashboard for quick access in MVP, or keep separate? 
                  Let's put it at the bottom of dashboard for flow */}
              <GoalTracker currentGoal={goal} onUpdateGoal={handleUpdateGoal} />
            </div>
          )}

          {view === 'transactions' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Nova Transação</h2>
              <TransactionForm onAddTransaction={handleAddTransaction} />
              
              {/* List of past transactions could be here in full version */}
            </div>
          )}

          {view === 'insights' && (
            <InsightsFeed />
          )}
        </div>
      </main>
    </div>
  );
}