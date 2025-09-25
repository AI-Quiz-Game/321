
import { GoogleGenAI, Modality } from "@google/genai";
import type { GeneratedThumbnail } from '../types';

const THUMBNAIL_COUNT = 3;

const PROMPT_TEMPLATE = (title: string) => `
Create a vibrant and eye-catching YouTube thumbnail for a video titled "${title}".
Integrate the provided headshot of the creator naturally and professionally into the scene.
The thumbnail must have bold, highly readable text that includes the video title or a catchy, shortened version of it.
The background should be dynamic, visually interesting, and directly related to the video's theme.
The overall style should be modern, engaging, and optimized for a high click-through rate (CTR).
Do not include any branding or watermarks.
Output ONLY the image.
`;


export const generateThumbnails = async (title: string, headshotBase64: string, mimeType: string): Promise<GeneratedThumbnail[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = {
    inlineData: {
      data: headshotBase64,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: PROMPT_TEMPLATE(title),
  };

  const generationPromises = Array(THUMBNAIL_COUNT).fill(0).map(async (_, index) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          parts: [imagePart, textPart],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
          return {
            id: `thumbnail-${index}-${Date.now()}`,
            imageUrl,
            altText: `AI generated thumbnail for video titled: ${title}`,
          };
        }
      }
      throw new Error(`Image part not found in response for thumbnail ${index + 1}.`);

    } catch (error) {
      console.error(`Error generating thumbnail ${index + 1}:`, error);
      throw new Error(`Failed to generate one or more thumbnails. Please try again. Details: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  const results = await Promise.all(generationPromises);
  return results.filter((r): r is GeneratedThumbnail => r !== null);
};
