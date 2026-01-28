
import { GoogleGenAI, Type } from "@google/genai";
import { Product, Transaction } from "../types";

export const getBusinessInsights = async (products: Product[], transactions: Transaction[]) => {
  // Always use { apiKey: process.env.API_KEY } for initialization
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const summaryData = {
    inventory: products.map(p => ({ name: p.name, stock: p.stock, price: p.price })),
    salesCount: transactions.length,
    totalSalesAmount: transactions.reduce((acc, curr) => acc + curr.totalAmount, 0)
  };

  const prompt = `
    Analyze the following inventory and sales data for a retail shop. 
    Provide 3-4 actionable insights in Bengali. 
    Data: ${JSON.stringify(summaryData)}
    
    Response format: JSON object with "insights" (array of strings).
  `;

  try {
    // Generate content using specified model and configuration
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["insights"]
        }
      }
    });

    // Access .text property directly (not as a method) and trim as per guidelines
    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      throw new Error("Empty response from AI");
    }

    return JSON.parse(jsonStr).insights;
  } catch (error) {
    console.error("Gemini Error:", error);
    return ["AI পরামর্শ এখন লোড করা সম্ভব হচ্ছে না।"];
  }
};
