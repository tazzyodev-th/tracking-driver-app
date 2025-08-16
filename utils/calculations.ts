import { Job, Expense, Goal } from '../types';

export const calculateTotalEarnings = (jobs: Job[]): number => {
  return jobs.reduce((sum, job) => sum + job.price, 0);
};

export const calculateTotalExpenses = (expenses: Expense[]): number => {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
};

export const calculateCommission = (totalEarnings: number, commissionRate: number): number => {
  return (totalEarnings * commissionRate) / 100;
};

export const calculateFinalAmount = (
  totalEarnings: number,
  totalExpenses: number,
  commissionAmount: number
): number => {
  return totalEarnings - totalExpenses - commissionAmount;
};

export const calculateProgress = (goal: Goal, jobs: Job[], totalEarnings: number): number => {
  if (!goal) return 0;
  
  if (goal.type === 'jobs') {
    return Math.min((jobs.length / goal.amount) * 100, 100);
  } else {
    return Math.min((totalEarnings / goal.amount) * 100, 100);
  }
};

export const calculateRemainingToGoal = (goal: Goal, jobs: Job[], totalEarnings: number): number => {
  if (!goal) return 0;
  
  if (goal.type === 'jobs') {
    return Math.max(goal.amount - jobs.length, 0);
  } else {
    return Math.max(goal.amount - totalEarnings, 0);
  }
};

export const formatCurrency = (amount: number): string => {
  return amount.toLocaleString('th-TH') + ' บาท';
};

export const formatTime = (date: Date): string => {
  try {
    return date.toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    // Fallback to a simple format if locale fails
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }
}; 