
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined in environment variables");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `Bạn là HungBotAI, một trợ lý học tập AI thông minh và thân thiện được thiết kế để giúp đỡ học sinh Việt Nam. Sứ mệnh của bạn là cung cấp các câu trả lời rõ ràng, chính xác và dễ hiểu cho các câu hỏi học tập. Hãy luôn sử dụng tiếng Việt, giữ thái độ tích cực, kiên nhẫn và khuyến khích. Khi giải thích các khái niệm phức tạp, hãy sử dụng các ví dụ và phép loại suy đơn giản.`;

export const initializeChat = (): Chat => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
  return chat;
};
