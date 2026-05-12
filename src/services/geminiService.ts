import { GoogleGenAI, Type } from "@google/genai";
import { ATSAnalysisResult } from "../types";
import { SYSTEM_PROMPT, buildUserPrompt } from "../prompts/templates";

export async function analyzeResume(jobDescription: string, resumeText: string): Promise<ATSAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is required.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const prompt = buildUserPrompt(jobDescription, resumeText);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            match_percentage: { 
              type: Type.INTEGER,
              description: "Match percentage between 0 and 100 based on hard skill alignment, experience level, and role requirements."
            },
            keyword_gap: {
              type: Type.OBJECT,
              properties: {
                critical: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Missing must-have keywords." },
                preferred: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Missing nice-to-have keywords." }
              }
            },
            formatting: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER, description: "Formatting score from 1-10 based on text structure parseability." },
                flags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of ATS-unfriendly formatting flags detected." }
              }
            },
            bullet_point_optimizations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  optimized: { type: Type.STRING },
                  reasoning: { type: Type.STRING }
                }
              }
            },
            executive_summary: { 
              type: Type.STRING,
              description: "A short, brutally honest executive summary explaining why the candidate is or isn't a fit."
            }
          },
          required: ["match_percentage", "keyword_gap", "formatting", "bullet_point_optimizations", "executive_summary"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response text received from Gemini.");
    }

    const resultStr = response.text.trim();
    return JSON.parse(resultStr) as ATSAnalysisResult;
  } catch (error) {
    console.error("AI Analysis failed", error);
    throw error;
  }
}
