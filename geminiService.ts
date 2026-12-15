
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  private static instance: GeminiService;
  private ai: GoogleGenAI;

  private constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  public static getInstance(): GeminiService {
    if (!GeminiService.instance) {
      GeminiService.instance = new GeminiService();
    }
    return GeminiService.instance;
  }

  /**
   * Generates or edits an image using Gemini 2.5 Flash Image.
   */
  async generateHistoricalImage(userImageBase64: string, eraPrompt: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: userImageBase64,
              mimeType: 'image/png'
            }
          },
          {
            text: `Time-travel photo booth: Please seamlessly place the person from this photo into the following scene: ${eraPrompt}. Ensure the facial features remain recognizable while matching the lighting, art style, and clothing of the era.`
          }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    let imageUrl = '';
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
    return imageUrl;
  }

  /**
   * Edits an existing image with a text instruction using Gemini 2.5 Flash Image.
   */
  async editImage(base64Image: string, instruction: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: 'image/png'
            }
          },
          {
            text: `Apply this edit to the image: ${instruction}. Keep the overall composition but modify as requested.`
          }
        ]
      }
    });

    let imageUrl = '';
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
    return imageUrl;
  }

  /**
   * Analyzes an image for historical context using Gemini 3 Pro Preview.
   */
  async analyzeImage(base64Image: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: 'image/png'
            }
          },
          {
            text: "Analyze this historical portrait. Describe the fashion, the setting, and provide a 3-paragraph educational summary about this specific era as if you were a museum curator. Focus on the cultural significance of the attire seen in the image."
          }
        ]
      },
      config: {
        thinkingConfig: { thinkingBudget: 4000 }
      }
    });

    return response.text || "No analysis available.";
  }
}
