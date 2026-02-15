import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Target, Wallet } from 'lucide-react';
import { Card } from './ui/Card';
import { Transaction, SavingsGoal } from '../types';

interface DashboardProps {
  transactions: Transaction[];
  goal: SavingsGoal;
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, goal }) => {
  
  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);
      
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);
      
    const balance = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    return { totalIncome, totalExpenses, balance, savingsRate };
  }, [transactions]);

  const chartData = useMemo(() => {
    // Group by day for the last 7 days (mock logic for demo visualization)
    const data = [
      { name: 'Seg', income: 1200, expense: 800 },
      { name: 'Ter', income: 900, expense: 1200 },
      { name: 'Qua', income: 1600, expense: 400 },
      { name: 'Qui', income: 800, expense: 600 },
      { name: 'Sex', income: 2100, expense: 1100 },
      { name: 'Sab', income: 400, expense: 900 },
      { name: 'Dom', income: 0, expense: 350 },
    ];
    return data;
  }, []);

  const progressPercentage = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Saldo Total</p>
              <h2 className="text-3xl font-bold text-foreground mt-2">
                {stats.balance.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
              </h2>
            </div>
            <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Wallet size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-emerald-400">
            <TrendingUp size={14} className="mr-1" />
            <span>+12% este mês</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Receitas</p>
              <h2 className="text-2xl font-bold text-emerald-500 mt-2">
                {stats.totalIncome.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
              </h2>
            </div>
            <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Despesas</p>
              <h2 className="text-2xl font-bold text-red-500 mt-2">
                {stats.totalExpenses.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
              </h2>
            </div>
            <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
              <ArrowDownRight size={20} />
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart Section */}
        <div className="lg:col-span-2">
          <Card title="Fluxo de Caixa" subtitle="Entradas vs Saídas nos últimos 7 dias" className="h-full">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="income" name="Receita" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expense" name="Despesa" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Goal Widget */}
        <div className="lg:col-span-1">
          <Card title="Meta Atual" subtitle={goal.title} className="h-full bg-gradient-to-b from-secondary/50 to-emerald-900/10">
            <div className="flex flex-col items-center justify-center py-6">
              <div className="relative h-40 w-40 flex items-center justify-center">
                 {/* CSS Radial Progress simulation */}
                 <svg className="h-full w-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#10b981" strokeWidth="8" 
                            strokeDasharray="283" strokeDashoffset={283 - (283 * progressPercentage / 100)} 
                            strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                 </svg>
                 <div className="absolute flex flex-col items-center">
                    <Target className="text-emerald-400 mb-1" size={24} />
                    <span className="text-2xl font-bold text-white">{Math.round(progressPercentage)}%</span>
                 </div>
              </div>
              
              <div className="w-full mt-8 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Atual</span>
                  <span className="font-semibold text-emerald-400">{goal.currentAmount}€</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Objetivo</span>
                  <span className="font-semibold">{goal.targetAmount}€</span>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-xs text-center text-muted-foreground">
                    Faltam <span className="text-foreground font-medium">{goal.deadlineMonths} meses</span>. 
                    Poupa <span className="text-emerald-400 font-medium">{Math.ceil((goal.targetAmount - goal.currentAmount) / (goal.deadlineMonths * 30))}€/dia</span> para atingir a meta.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

      </div>

      {/* Recent Transactions Snippet */}
      <Card title="Transações Recentes">
        <div className="space-y-4">
          {transactions.slice(0, 4).map((t) => (
            <div key={t.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                  {t.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                </div>
                <div>
                  <p className="font-medium">{t.description}</p>
                  <p className="text-xs text-muted-foreground">{t.category} • {new Date(t.date).toLocaleDateString('pt-PT')}</p>
                </div>
              </div>
              <span className={`font-semibold ${t.type === 'income' ? 'text-emerald-500' : 'text-foreground'}`}>
                {t.type === 'income' ? '+' : '-'}{t.amount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
              </span>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-4 text-muted-foreground text-sm">Nenhuma transação registada.</div>
          )}
        </div>
      </Card>
    </div>
  );
};