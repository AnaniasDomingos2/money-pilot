import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Transaction, TransactionType } from '../types';
import { Plus, MinusCircle, PlusCircle } from 'lucide-react';

interface TransactionFormProps {
  onAddTransaction: (transaction: Transaction) => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type,
      amount: parseFloat(amount),
      description,
      category: category || 'Geral',
      date
    };

    onAddTransaction(newTransaction);
    // Reset form
    setAmount('');
    setDescription('');
    setCategory('');
  };

  return (
    <div className="max-w-2xl mx-auto animate-in zoom-in-95 duration-300">
      <Card title="Nova Transação" subtitle="Registe os seus movimentos financeiros">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Type Toggle */}
          <div className="grid grid-cols-2 gap-4 p-1 bg-muted rounded-lg">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all ${
                type === 'expense' 
                ? 'bg-red-500/20 text-red-500 shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <MinusCircle size={16} />
              Despesa
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all ${
                type === 'income' 
                ? 'bg-emerald-500/20 text-emerald-500 shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <PlusCircle size={16} />
              Receita
            </button>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Valor (€)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">€</span>
              <input
                type="number"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-secondary border border-white/10 rounded-lg py-3 pl-8 pr-4 text-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/50"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">Descrição</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-secondary border border-white/10 rounded-lg py-3 px-4 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/50"
              placeholder="Ex: Supermercado, Salário, Café"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Categoria</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-secondary border border-white/10 rounded-lg py-3 px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 appearance-none"
              >
                <option value="" disabled>Selecione</option>
                <option value="Alimentação">Alimentação</option>
                <option value="Transporte">Transporte</option>
                <option value="Casa">Casa</option>
                <option value="Lazer">Lazer</option>
                <option value="Saúde">Saúde</option>
                <option value="Salário">Salário</option>
                <option value="Freelance">Freelance</option>
                <option value="Outros">Outros</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Data</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-secondary border border-white/10 rounded-lg py-3 px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 [color-scheme:dark]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-emerald-600 text-white font-semibold py-3.5 rounded-lg shadow-lg shadow-emerald-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Adicionar Transação
          </button>
        </form>
      </Card>
    </div>
  );
};