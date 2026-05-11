import { GoogleGenAI, Type } from "@google/genai";
import { AIParsedExpense, Expense } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function parseExpenseWithAI(text: string): Promise<AIParsedExpense> {
  const model = "gemini-3-flash-preview";
  
  const response = await genAI.models.generateContent({
    model,
    contents: `Foydalanuvchi xarajat haqida matn kiritdi: "${text}". 
    Ushbu matndan xarajat miqdori (amount), kategoriya (category), tavsif (description) va sana (date) ma'lumotlarini ajratib oling.
    Kategoriyalar faqat quyidagilardan biri bo'lsin: 'Oziq-ovqat', 'Transport', 'Ko'ngilochar', 'Uy-joy', 'Sog'liqni saqlash', 'Ta'lim', 'Xaridlar', 'Boshqa'.
    Sana YYYY-MM-DD formatida bo'lsin. Agar sana ko'rsatilmadi bo'lsa bugungi sanani (${new Date().toISOString().split('T')[0]}) ishlating.
    Tavsif qisqacha bo'lsin.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          amount: { type: Type.NUMBER },
          category: { type: Type.STRING },
          description: { type: Type.STRING },
          date: { type: Type.STRING },
        },
        required: ["amount", "category", "description", "date"],
      },
    },
  });

  const parsed = JSON.parse(response.text || "{}");
  return parsed as AIParsedExpense;
}

export async function getAIAdvice(expenses: Expense[]): Promise<string> {
  if (expenses.length === 0) {
    return "Sizda hali xarajatlar yo'q. Xarajatlaringizni qo'shing va men sizga moliyaviy maslahatlar beraman.";
  }

  const model = "gemini-3-flash-preview";
  const expensesSummary = expenses.slice(0, 50).map(e => `${e.date}: ${e.amount} UZS - ${e.category} (${e.description})`).join('\n');

  const response = await genAI.models.generateContent({
    model,
    contents: `Siz professional moliyaviy maslahatchisiz. Foydalanuvchining oxirgi xarajatlari ro'yxati:
    ${expensesSummary}
    
    Ushbu xarajatlarni tahlil qilib, foydalanuvchiga o'zbek tilida qisqa (3-4 jumla) va foydali moliyaviy maslahat bering. 
    Masalan, qaysi kategoriyada xarajat ko'p, nimani tejash mumkin va hokazo. 
    Maslahat do'stona va rag'batlantiruvchi bo'lsin. Markdown formatida javob bering.`,
  });

  return response.text || "Maslahat olishda xatolik yuz berdi.";
}
