import { GoogleGenAI, Type } from "@google/genai";
import { ReportCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface AnalysisResult {
  category: string;
  severity: number;
  department: string;
  summary: string;
  isValid: boolean;
  estimatedPoints: number;
}

export const analyzeReportImage = async (
  imageBase64: string,
  description: string
): Promise<AnalysisResult> => {
  try {
    const prompt = `
      You are an expert AI civic infrastructure analyst for CivicChain.
      Analyze the provided image and the user's description of a city infrastructure issue.
      
      Tasks:
      1. Verify if this is a legitimate infrastructure issue (pothole, broken light, trash, water leak, etc.). If it's a selfie, a random object, or irrelevant, mark isValid as false.
      2. Classify the issue into one of these categories: ${Object.values(ReportCategory).join(', ')}.
      3. Estimate the severity on a scale of 1-10 (10 being immediate danger/critical failure).
      4. Determine the likely responsible municipal department.
      5. Write a short, professional technical summary of the issue.
      6. Assign impact points (10-100) based on severity and quality of report.

      Input Description: "${description}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity in this demo, ideally detect from file
              data: imageBase64,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            severity: { type: Type.NUMBER },
            department: { type: Type.STRING },
            summary: { type: Type.STRING },
            isValid: { type: Type.BOOLEAN },
            estimatedPoints: { type: Type.NUMBER },
          },
          required: ["category", "severity", "department", "summary", "isValid", "estimatedPoints"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback in case of error
    return {
      category: "Other",
      severity: 1,
      department: "General Support",
      summary: "Could not analyze automatically. Manual review required.",
      isValid: true,
      estimatedPoints: 10
    };
  }
};