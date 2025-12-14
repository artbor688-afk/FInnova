import { Card, Transaction, ChartDataPoint } from './types';

export const MOCK_CARDS: Card[] = [
  {
    id: '1',
    number: '4582',
    expiry: '12/28',
    holder: 'ALEXEY PETROV',
    balance: 12450.50,
    type: 'mastercard',
    variant: 'gradient',
  },
  {
    id: '2',
    number: '9012',
    expiry: '09/26',
    holder: 'ALEXEY PETROV',
    balance: 3200.00,
    type: 'visa',
    variant: 'black',
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', merchant: 'Apple Store', amount: 1299.00, date: '2023-10-24', category: 'Электроника', status: 'completed', type: 'expense' },
  { id: 't2', merchant: 'Starbucks', amount: 5.50, date: '2023-10-24', category: 'Еда и напитки', status: 'completed', type: 'expense' },
  { id: 't3', merchant: 'Зарплата', amount: 3500.00, date: '2023-10-23', category: 'Доход', status: 'completed', type: 'income' },
  { id: 't4', merchant: 'Uber', amount: 14.20, date: '2023-10-22', category: 'Транспорт', status: 'completed', type: 'expense' },
  { id: 't5', merchant: 'Netflix', amount: 12.99, date: '2023-10-21', category: 'Развлечения', status: 'pending', type: 'expense' },
  { id: 't6', merchant: 'Пятерочка', amount: 45.30, date: '2023-10-20', category: 'Продукты', status: 'completed', type: 'expense' },
  { id: 't7', merchant: 'Фриланс проект', amount: 850.00, date: '2023-10-19', category: 'Доход', status: 'completed', type: 'income' },
];

export const CHART_DATA: ChartDataPoint[] = [
  { name: 'Пн', income: 4000, expense: 2400 },
  { name: 'Вт', income: 3000, expense: 1398 },
  { name: 'Ср', income: 2000, expense: 9800 },
  { name: 'Чт', income: 2780, expense: 3908 },
  { name: 'Пт', income: 1890, expense: 4800 },
  { name: 'Сб', income: 2390, expense: 3800 },
  { name: 'Вс', income: 3490, expense: 4300 },
];