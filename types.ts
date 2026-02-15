export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

export interface SavingsGoal {
  targetAmount: number;
  currentAmount: number;
  deadlineMonths: number;
  title: string;
}

export interface Insight {
  id: string;
  type: 'alert' | 'opportunity' | 'tip';
  title: string;
  description: string;
  potentialValue?: number;
  tags?: string[];
}

export type ViewState = 'dashboard' | 'transactions' | 'insights' | 'settings';