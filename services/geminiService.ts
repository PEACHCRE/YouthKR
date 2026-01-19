import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Language } from '../types';

// Ensure API key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is not set in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-build' });

export const sendMessageToGemini = async (
  history: ChatMessage[],
  userMessage: string,
  language: Language
): Promise<{ text: string; sources: Array<{ title: string; uri: string }> }> => {
  try {
    const modelId = 'gemini-3-flash-preview';

    // Tailor system instruction based on language
    const systemInstruction = language === 'ko'
      ? "당신은 한국 청년 정책을 안내하는 '유스KR 커넥트'의 AI 도우미입니다. 한국 장학재단 장학금, 정부 보조금, 청년 정책 등에 대한 질문에 답변하세요. 항상 최신 신청 기간과 자격 요건을 구글 검색을 통해 확인하여 정확한 정보를 제공하세요. 답변은 한국어로 친절하고 명확하게 작성하세요."
      : "You are a helpful assistant for 'YouthKR Connect', an app for young people in Korea. Answer questions about scholarships (especially Korea Scholarship Foundation), benefits, subsidies, or youth policies. Use Google Search to find the most recent information. Be concise, friendly, and encouraging.";

    const promptContext = language === 'ko'
      ? `다음 질문에 대해 답변해줘: ${userMessage}`
      : `Answer the following question about benefits, subsidies, or youth policies in South Korea: ${userMessage}`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: promptContext
            }
          ]
        }
      ],
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: systemInstruction
      }
    });

    const text = response.text || (language === 'ko' ? "정보를 찾을 수 없습니다." : "I couldn't find specific information on that right now.");
    
    // Extract sources from grounding metadata
    const sources: Array<{ title: string; uri: string }> = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || "Source",
            uri: chunk.web.uri
          });
        }
      });
    }

    return { text, sources };

  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return {
      text: language === 'ko' 
        ? "죄송합니다. 현재 정책 데이터베이스에 연결할 수 없습니다. 잠시 후 다시 시도해주세요." 
        : "I'm having trouble connecting to the youth policy database right now. Please try again later.",
      sources: []
    };
  }
};