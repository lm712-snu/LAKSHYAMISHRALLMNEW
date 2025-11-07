
import { GoogleGenAI, Type } from "@google/genai";
import { SaltInfo } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const saltInfoSchema = {
    type: Type.OBJECT,
    properties: {
        query: { type: Type.STRING, description: 'The original user query.' },
        answer: { type: Type.STRING, description: 'A concise summary answer about the medicinal salt.' },
        chemistry: {
            type: Type.OBJECT,
            properties: {
                formula: { type: Type.STRING, description: 'The chemical formula.' },
                molar_mass: { type: Type.NUMBER, description: 'The molar mass in g/mol.' },
            },
            required: ['formula', 'molar_mass'],
        },
        clinical_uses: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of primary clinical uses.'
        },
        typical_doses: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    indication: { type: Type.STRING, description: 'The medical condition for the dosage.' },
                    dose: { type: Type.STRING, description: 'The typical dose and administration route.' },
                    source: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'URLs to sources for this dosage information.' },
                },
                required: ['indication', 'dose', 'source'],
            },
            description: 'A list of typical dosages for different indications.',
        },
        warnings: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'A list of important warnings, side effects, or contraindications.'
        },
        confidence_score: {
            type: Type.NUMBER,
            description: 'A score from 0.0 to 1.0 indicating the confidence in the provided information.'
        },
        sources: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: 'The title of the source document.' },
                    url: { type: Type.STRING, description: 'The URL of the source.' },
                    excerpt: { type: Type.STRING, description: 'A relevant excerpt from the source.' },
                },
                required: ['title', 'url', 'excerpt'],
            },
            description: 'A list of sources used to generate the answer.',
        },
        disclaimer: { type: Type.STRING, description: 'A standard disclaimer that this is not medical advice.' },
    },
    required: ['query', 'answer', 'chemistry', 'clinical_uses', 'typical_doses', 'warnings', 'confidence_score', 'sources', 'disclaimer'],
};

export async function fetchSaltInfo(saltName: string): Promise<SaltInfo> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Provide a detailed, structured report on the medicinal salt: ${saltName}.`,
            config: {
                systemInstruction: "You are MediSaltAI, a knowledge engine for medicinal salts. You provide structured, sourced information from reputable sources like PubChem, DrugBank, PubMed, and FDA labels. Your responses must be factual, based on retrieved data, and include citations. All fields in the schema are mandatory.",
                responseMimeType: "application/json",
                responseSchema: saltInfoSchema,
                temperature: 0.1,
            },
        });

        const jsonText = response.text.trim();
        const data: SaltInfo = JSON.parse(jsonText);
        return data;
    } catch (error) {
        console.error("Error fetching data from Gemini API:", error);
        if (error instanceof Error) {
            throw new Error(`Gemini API Error: ${error.message}`);
        }
        throw new Error("An unexpected error occurred while calling the Gemini API.");
    }
}
