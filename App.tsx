import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import CreditCard from './components/CreditCard';
import TransactionList from './components/TransactionList';
import AnalyticsChart from './components/AnalyticsChart';
import { MOCK_CARDS, MOCK_TRANSACTIONS, CHART_DATA } from './constants';
import { TabView } from './types';
import { Bell, Search, Plus } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>(TabView.DASHBOARD);

  const totalBalance = MOCK_CARDS.reduce((acc, card) => acc + card.balance, 0);

  const renderContent = () => {
    switch (activeTab) {
      case TabView.CARDS:
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold text-gray-900">Управление картами</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {MOCK_CARDS.map(card => <CreditCard key={card.id} card={card} />)}
                <div className="w-full aspect-[1.586/1] border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-indigo-50 transition-all cursor-pointer group">
                    <Plus size={40} className="mb-2 group-hover:scale-110 transition-transform" />
                    <span className="font-semibold">Добавить карту</span>
                </div>
             </div>
          </div>
        );
      case TabView.TRANSACTIONS:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Все транзакции</h2>
             <TransactionList transactions={MOCK_TRANSACTIONS} />
          </div>
        );
      case TabView.DASHBOARD:
      default:
        return (
          <div className="space-y-8">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-3 bg-indigo-600 rounded-2xl p-8 text-white shadow-lg shadow-indigo-200 flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
                <div className="relative z-10 text-center md:text-left">
                  <p className="text-indigo-100 font-medium mb-1 text-lg">Общий баланс</p>
                  <h2 className="text-5xl font-bold tracking-tight">${totalBalance.toLocaleString()}</h2>
                </div>
                
                <div className="relative z-10 mt-6 md:mt-0 flex gap-3">
                    <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-colors shadow-sm">
                      Пополнить
                    </button>
                    <button className="bg-indigo-500 text-white border border-indigo-400 px-6 py-3 rounded-xl text-sm font-bold hover:bg-indigo-400 transition-colors">
                      Отправить
                    </button>
                </div>
                
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-10 translate-y-10 pointer-events-none"></div>
                <div className="absolute left-0 top-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl transform -translate-x-10 -translate-y-10 pointer-events-none"></div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left Column (Charts & Transactions) */}
              <div className="xl:col-span-2 space-y-8">
                <AnalyticsChart data={CHART_DATA} />
                <TransactionList transactions={MOCK_TRANSACTIONS} limit={5} />
              </div>

              {/* Right Column (Cards) */}
              <div className="space-y-6">
                <div className="flex justify-between items-center px-1">
                  <h3 className="font-bold text-gray-900 text-lg">Мои карты</h3>
                  <button 
                    onClick={() => setActiveTab(TabView.CARDS)}
                    className="text-indigo-600 text-sm font-semibold hover:underline"
                  >
                    Все карты
                  </button>
                </div>
                {MOCK_CARDS.map(card => (
                  <CreditCard key={card.id} card={card} />
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 transition-all">
        {/* Top Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Доброе утро, Алексей! 👋</h1>
            <p className="text-gray-500 text-sm mt-1">Вот что происходит с вашими финансами сегодня.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Поиск операций..." 
                className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all w-64"
              />
            </div>
            <button className="relative w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold cursor-pointer shadow-lg shadow-indigo-200">
              AP
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;