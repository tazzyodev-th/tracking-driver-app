export interface Job {
  id: number;
  price: number;
  timestamp: string;
}

export interface Expense {
  id: number;
  amount: number;
  description: string;
  timestamp: string;
}

export interface Goal {
  type: 'jobs' | 'money';
  amount: number;
}

export interface AppState {
  goal: Goal | null;
  jobs: Job[];
  expenses: Expense[];
  commissionRate: number;
  selectedProvider: string;
}

export interface Theme {
  isDark: boolean;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    success: string;
    error: string;
    warning: string;
    info: string;
  };
} 