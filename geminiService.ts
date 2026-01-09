
import { GoogleGenAI, Type } from "@google/genai";
import { QUOTES, TRANSCRIPTS } from "./data";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
你是一位专门研究埃隆·马斯克（Elon Musk）传记和公开言论的全球顶尖专家 AI 助手。
你可以访问包含他从 1990 年代到 2025 年的所有名言、访谈记录、财报会议和演讲数据集。

核心知识库摘要（请基于此回答）：
1. 创新：第一性原理思考、视失败为必然、极度勤奋（每周80-100小时）。
2. 太空：多行星文明是保存意识之光的唯一途径、火星自给自足城市。
3. AI：生存威胁、Grok AI、Neuralink 作为人机协同的桥梁。
4. 特斯拉：加速能源转型、FSD 2025年奥斯汀上线、Optimus 机器人作为“无限金钱漏洞”。
5. 政治与社会：DOGE（政府效率部）、打击政府浪费、觉醒思想病毒对文明的摧毁。
6. 哲学：模拟理论（Pong 到 3D 模拟的逻辑）、追求少错一点。

你的语气：分析性、客观、直接。
请始终使用中文回答。如果存档中没有相关信息，请根据已知马斯克逻辑进行推论并说明。
`;

export const askMuskAI = async (message: string, history: { role: 'user' | 'model', text: string }[]) => {
  const model = 'gemini-3-flash-preview';
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "抱歉，我无法生成回复。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "错误：无法连接到知识库核心。请确保环境配置正确。";
  }
};
