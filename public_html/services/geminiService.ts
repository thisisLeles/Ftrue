
import { GoogleGenAI, Type } from "@google/genai";
import type { ThreatAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const threatAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        riskLevel: {
            type: Type.STRING,
            description: "Assess the risk level. Must be one of: Low, Medium, High, Critical, Unknown.",
            enum: ['Low', 'Medium', 'High', 'Critical', 'Unknown']
        },
        summary: {
            type: Type.STRING,
            description: "A concise summary of the potential threat and why it has the assessed risk level."
        },
        recommendations: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING
            },
            description: "A list of actionable steps the user should take to mitigate the threat."
        }
    },
    required: ["riskLevel", "summary", "recommendations"]
};


export const analyzeThreat = async (threatDescription: string): Promise<ThreatAnalysis | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analyze the following potential cybersecurity threat and provide a risk assessment: "${threatDescription}"`,
            config: {
                systemInstruction: "You are a senior cybersecurity analyst. Your task is to analyze potential threats, determine a risk level, summarize the threat, and provide clear, actionable recommendations. Respond only in the requested JSON format.",
                responseMimeType: "application/json",
                responseSchema: threatAnalysisSchema,
            },
        });

        const jsonText = response.text.trim();
        const analysisResult: ThreatAnalysis = JSON.parse(jsonText);
        return analysisResult;

    } catch (error) {
        console.error("Error analyzing threat with Gemini:", error);
        return null;
    }
};

export const generateText = async (prompt: string): Promise<string | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating text with Gemini:", error);
        return null;
    }
};
