export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  category: string;
  status: 'completed' | 'pending' | 'failed';
  logo?: string;
  type: 'income' | 'expense';
}

export interface Card {
  id: string;
  number: string; // Last 4 digits
  expiry: string;
  holder: string;
  balance: number;
  type: 'visa' | 'mastercard';
  variant: 'black' | 'blue' | 'gradient';
}

export interface ChartDataPoint {
  name: string;
  income: number;
  expense: number;
}

export enum TabView {
  DASHBOARD = 'DASHBOARD',
  TRANSACTIONS = 'TRANSACTIONS',
  CARDS = 'CARDS'
}