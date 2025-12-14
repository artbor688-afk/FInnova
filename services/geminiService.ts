import { GoogleGenAI } from "@google/genai";
import { Transaction } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getFinancialAdvice = async (transactions: Transaction[], balance: number): Promise<string> => {
  if (!apiKey) {
    return "API ключ не настроен. Пожалуйста, предоставьте ключ для получения советов.";
  }

  const transactionSummary = transactions.map(t => 
    `${t.date}: ${t.merchant} (${t.category}) - ${t.type === 'income' ? '+' : '-'}$${t.amount}`
  ).join('\n');

  const prompt = `
    Ты - опытный финансовый аналитик. 
    Текущий баланс пользователя: $${balance}.
    Вот последние транзакции:
    ${transactionSummary}

    Пожалуйста, проанализируй эти данные и дай 3 конкретных, кратких совета на русском языке о том, как улучшить финансовое состояние, сократить расходы или оптимизировать бюджет.
    Используй дружелюбный, но профессиональный тон.
    Формат ответа: Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "Не удалось получить совет в данный момент.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Произошла ошибка при соединении с AI консультантом.";
  }
};