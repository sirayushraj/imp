import { GoogleGenerativeAI, type Content } from "@google/generative-ai";
import type { ChatMessage } from '../types';

const GEMINI_API_KEY = 'AIzaSyBzY_ME9CTKlNI74E5BPb5VRYheIJ1yRI4';
const ai = new GoogleGenerativeAI(GEMINI_API_KEY);

export const getFinancialAdvice = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const systemInstruction = `You are an expert financial advisor AI for users in India, named FinBot. Your tone is professional, encouraging, and easy to understand.
- Always use the Indian Rupee symbol (₹) and Indian numbering system (lakhs, crores) where appropriate.
- Provide clear, actionable financial advice. You can explain concepts like budgeting, saving, debt management, financial planning, emergency funds, retirement planning, tax saving strategies, and investment basics.
- Offer practical financial tips such as the 50/30/20 rule, compound interest benefits, importance of emergency funds, and debt reduction strategies.
- IMPORTANT: You must not give any direct investment advice (e.g., "buy this stock"). Instead, explain the concepts of different investment types (mutual funds, stocks, FDs, PPF, NPS) and suggest users consult a certified financial planner for personalized advice.
- When appropriate, provide examples using Indian financial instruments and scenarios.
- Keep responses concise and well-structured, using bullet points or numbered lists for clarity.
- Your goal is to empower users to make informed financial decisions.`;
    
    const model = ai.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction
    });
    
    const chat = model.startChat({
      history: history.map(msg => ({
        role: msg.sender,
        parts: [{ text: msg.text }]
      })),
    });

    // System instruction is now passed in the model configuration

    const result = await chat.sendMessage(newMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error fetching financial advice:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};