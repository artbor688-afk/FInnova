import React from 'react';
import { Transaction } from '../types';
import { ArrowDownLeft, ArrowUpRight, ShoppingBag, Coffee, Car, Film } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, limit }) => {
  const displayData = limit ? transactions.slice(0, limit) : transactions;

  const getIcon = (category: string) => {
    switch (category) {
      case 'Электроника': return <ShoppingBag size={18} />;
      case 'Еда и напитки': return <Coffee size={18} />;
      case 'Транспорт': return <Car size={18} />;
      case 'Развлечения': return <Film size={18} />;
      default: return <ShoppingBag size={18} />;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900">История операций</h3>
        <button className="text-indigo-600 text-sm font-semibold hover:text-indigo-800 transition-colors">
          Все операции
        </button>
      </div>

      <div className="space-y-4">
        {displayData.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                t.type === 'income' 
                ? 'bg-green-100 text-green-600' 
                : 'bg-gray-100 text-gray-600 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors'
              }`}>
                {t.type === 'income' ? <ArrowDownLeft size={20} /> : getIcon(t.category)}
              </div>
              
              <div>
                <p className="font-semibold text-gray-900">{t.merchant}</p>
                <p className="text-xs text-gray-500">{t.date} • {t.category}</p>
              </div>
            </div>

            <div className="text-right">
              <p className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <p className={`text-xs capitalize ${
                t.status === 'completed' ? 'text-gray-400' : 'text-amber-500 font-medium'
              }`}>
                {t.status === 'completed' ? 'Успешно' : 'В обработке'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;