import React from 'react';
import { Card } from '../types';
import { Wifi } from 'lucide-react';

interface CreditCardProps {
  card: Card;
  className?: string;
}

const CreditCard: React.FC<CreditCardProps> = ({ card, className = '' }) => {
  const getBackground = () => {
    switch (card.variant) {
      case 'black':
        return 'bg-slate-900 text-white';
      case 'blue':
        return 'bg-blue-600 text-white';
      case 'gradient':
      default:
        return 'bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-indigo-500/30';
    }
  };

  return (
    <div className={`relative w-full aspect-[1.586/1] rounded-2xl p-6 flex flex-col justify-between shadow-xl transition-transform hover:scale-[1.02] duration-300 ${getBackground()} ${className}`}>
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      {/* Top Row */}
      <div className="flex justify-between items-start z-10">
        <div className="flex flex-col">
          <span className="text-xs opacity-70 font-medium tracking-wider">Current Balance</span>
          <span className="text-2xl font-bold tracking-tight">${card.balance.toLocaleString()}</span>
        </div>
        <Wifi className="opacity-80" size={24} />
      </div>

      {/* Middle Row (Chip) */}
      <div className="flex items-center gap-4 z-10 my-4">
        <div className="w-10 h-8 bg-yellow-400/20 border border-yellow-400/40 rounded flex items-center justify-center overflow-hidden relative">
             <div className="absolute inset-0 border-t border-b border-yellow-400/30 top-1/2 -translate-y-1/2"></div>
             <div className="absolute inset-0 border-l border-r border-yellow-400/30 left-1/2 -translate-x-1/2"></div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="z-10 mt-auto">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-1">
             <div className="flex items-center gap-3 text-lg font-mono tracking-widest opacity-90">
              <span>••••</span><span>••••</span><span>••••</span><span>{card.number}</span>
            </div>
            <div className="flex gap-4 mt-2">
               <div className="flex flex-col">
                  <span className="text-[9px] opacity-60 uppercase tracking-wider">Card Holder</span>
                  <span className="text-sm font-medium tracking-wide">{card.holder}</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-[9px] opacity-60 uppercase tracking-wider">Expires</span>
                  <span className="text-sm font-medium tracking-wide">{card.expiry}</span>
               </div>
            </div>
          </div>
          
          <div className="h-8 opacity-90">
            {card.type === 'visa' ? (
              <svg className="h-full w-auto" viewBox="0 0 50 16" fill="currentColor">
                 <path d="M19.385 0.587l-2.022 12.356h-3.235l3.235-12.356h2.022zm7.152 11.967c-0.279 0.143-1.076 0.288-1.956 0.288-2.152 0-3.665-1.127-3.673-2.738-0.016-1.192 1.092-1.859 1.928-2.258c0.852-0.42 1.139-0.687 1.139-1.063c-0.008-0.385-0.463-0.563-0.894-0.563c-0.75 0-1.442 0.225-1.936 0.448l-0.301-1.393c0.479-0.218 1.363-0.41 2.277-0.41c2.149 0 3.561 1.037 3.57 2.642 0.016 1.05-0.627 1.77-1.488 2.19-0.622 0.31-0.999 0.525-0.999 0.828 0.01 0.297 0.354 0.457 1.109 0.457c0.623 0 1.25-0.128 1.583-0.267l0.233 1.106l0.408 0.733zM34.92 12.943h3.048l-2.836-12.356h-2.15c-0.384 0-0.739 0.232-0.875 0.559l-3.09 11.121 2.39-9.15h1.666l1.847 9.826zm3.332-12.356l2.126 12.356h-1.983l-1.365-8.599c-0.316 1.401-1.289 4.881-2.658 8.599h-2.12l4-12.356z"/>
              </svg>
            ) : (
              <div className="flex -space-x-3">
                <div className="w-8 h-8 rounded-full bg-red-500/90"></div>
                <div className="w-8 h-8 rounded-full bg-yellow-500/90"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditCard;