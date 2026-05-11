export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export type Category = 
  | 'Oziq-ovqat'
  | 'Transport'
  | 'Ko\'ngilochar'
  | 'Uy-joy'
  | 'Sog\'liqni saqlash'
  | 'Ta\'lim'
  | 'Xaridlar'
  | 'Boshqa';

export interface ExpenseState {
  expenses: Expense[];
  darkMode: boolean;
  isLoading: boolean;
  error: string | null;
}

export type ExpenseAction =
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'EDIT_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

export interface AIParsedExpense {
  amount: number;
  category: string;
  description: string;
  date: string;
}
