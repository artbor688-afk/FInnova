import React, { useState } from 'react';
import { Transaction } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { Sparkles, Bot, ArrowRight, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AIAdvisorProps {
  transactions: Transaction[];
  totalBalance: number;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ transactions, totalBalance }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    const result = await getFinancialAdvice(transactions, totalBalance);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-violet-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-pink-500 rounded-full blur-[60px] opacity-30"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500 rounded-full blur-[60px] opacity-30"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <Sparkles className="text-yellow-300" size={20} />
          </div>
          <div>
            <h3 className="font-bold text-lg">FinNova AI</h3>
            <p className="text-indigo-200 text-xs">Персональный финансовый помощник</p>
          </div>
        </div>

        {!advice ? (
          <div className="space-y-4">
            <p className="text-indigo-100 text-sm leading-relaxed">
              Используйте мощь искусственного интеллекта для анализа ваших трат. 
              FinNova AI найдет скрытые подписки, предложит категории для экономии 
              и составит план накоплений.
            </p>
            <button 
              onClick={handleGetAdvice}
              disabled={loading}
              className="w-full bg-white text-indigo-900 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Анализирую финансы...
                </>
              ) : (
                <>
                  Получить отчет
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-sm text-indigo-50 max-h-[300px] overflow-y-auto custom-scrollbar">
                <div className="flex items-start gap-3 mb-3">
                    <Bot className="min-w-[20px] text-indigo-300 mt-1" size={20} />
                    <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown>{advice}</ReactMarkdown>
                    </div>
                </div>
             </div>
             <button 
               onClick={() => setAdvice(null)}
               className="mt-4 text-xs text-indigo-300 hover:text-white underline text-center w-full"
             >
               Сбросить и начать заново
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAdvisor;