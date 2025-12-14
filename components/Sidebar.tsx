import React from 'react';
import { LayoutDashboard, CreditCard, ListOrdered, LogOut, Settings } from 'lucide-react';
import { TabView } from '../types';

interface SidebarProps {
  activeTab: TabView;
  setActiveTab: (tab: TabView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: TabView.DASHBOARD, icon: LayoutDashboard, label: 'Обзор' },
    { id: TabView.TRANSACTIONS, icon: ListOrdered, label: 'Транзакции' },
    { id: TabView.CARDS, icon: CreditCard, label: 'Мои карты' },
  ];

  return (
    <div className="w-20 lg:w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-200 flex flex-col justify-between transition-all duration-300 z-50">
      <div>
        <div className="h-20 flex items-center justify-center lg:justify-start lg:px-8 border-b border-gray-100">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            F
          </div>
          <span className="hidden lg:block ml-3 font-bold text-xl text-gray-800 tracking-tight">FinNova</span>
        </div>

        <nav className="mt-8 px-2 lg:px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-center lg:justify-start px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === item.id
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon size={22} className={activeTab === item.id ? 'stroke-[2.5px]' : 'stroke-[1.5px]'} />
              <span className={`hidden lg:block ml-3 font-medium ${activeTab === item.id ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-100">
        <button className="w-full flex items-center justify-center lg:justify-start px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors">
          <LogOut size={20} />
          <span className="hidden lg:block ml-3 font-medium">Выйти</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;