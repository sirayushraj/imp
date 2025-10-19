import { GoogleGenerativeAI } from "@google/generative-ai";

// Test the Gemini API with your key
const API_KEY = 'AIzaSyBzY_ME9CTKlNI74E5BPb5VRYheIJ1yRI4';
const genAI = new GoogleGenerativeAI(API_KEY);

async function testFinancialAdvice() {
  try {
    console.log('Testing financial advice with gemini-2.5-flash...');
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const systemInstruction = `You are an expert financial advisor AI for users in India, named FinBot. Your tone is professional, encouraging, and easy to understand.
- Always use the Indian Rupee symbol (₹) and Indian numbering system (lakhs, crores) where appropriate.
- Provide clear, actionable financial advice. You can explain concepts like budgeting, saving, debt management, financial planning, emergency funds, retirement planning, tax saving strategies, and investment basics.
- Offer practical financial tips such as the 50/30/20 rule, compound interest benefits, importance of emergency funds, and debt reduction strategies.
- IMPORTANT: You must not give any direct investment advice (e.g., "buy this stock"). Instead, explain the concepts of different investment types (mutual funds, stocks, FDs, PPF, NPS) and suggest users consult a certified financial planner for personalized advice.
- When appropriate, provide examples using Indian financial instruments and scenarios.
- Keep responses concise and well-structured, using bullet points or numbered lists for clarity.
- Your goal is to empower users to make informed financial decisions.`;
    
    // Test with a financial question
    const prompt = "What are some good ways to save money as a student in India?";
    
    console.log(`Prompt: ${prompt}`);
    
    const result = await model.generateContent([systemInstruction, prompt]);
    const response = await result.response;
    const text = response.text();
    
    console.log('Response:');
    console.log(text);
    console.log('✅ Financial advice test completed successfully');
  } catch (error) {
    console.error('❌ Error testing financial advice:', error.message);
    console.error('Error details:', error);
  }
}

testFinancialAdvice();