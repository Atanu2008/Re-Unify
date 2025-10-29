import { GoogleGenAI, Modality } from "@google/genai";
import type { AdvancedOptions } from '../types';

const createPrompt = (options: AdvancedOptions): string => {
  let prompt = `You are an advanced multimodal image generation system. Your task is to take two real photographs of the same person: 
(1) a childhood photo 
(2) an adulthood photo 
and generate one new realistic image in which both versions of the person are emotionally hugging each other.

--- INPUT FORMAT ---
child_photo: User-uploaded image of the person as a child
adult_photo: User-uploaded image of the same person as an adult

--- OUTPUT GOAL ---
Create a realistic full-body portrait featuring:
• Both versions of the same person hugging each other
• Emotional connection: warm, happy, and nostalgic moment
• Maintain accurate facial structure and identity matching both photos

--- IMAGE GUIDELINES ---
Identity:
• Preserve the unique facial features of both age versions
• Skin tone and hair style should be consistent with uploaded images
• Avoid merging faces incorrectly

Body & Pose:
• Full-body, mid-frame hugging pose
• The adult places one arm around the child in a gentle hug
• The child leans affectionately toward the adult

Background:
• Remove original backgrounds from child and adult photos 
• Replace with a softly blurred AI-generated background 
• Dreamy lighting with subtle bokeh

Enhancement:
• Increase resolution & quality: clean skin textures without over-smoothing
• Remove noise or blur from low-quality images
• Ensure shadows and lighting direction match for both characters

Composition:
• Portrait orientation (1080x1350 recommended)
• Center aligned subjects with balanced framing
• Natural color grading with warm tones

Safety & Ethics:
• Do not generate harmful, distorted, inappropriate, or violent content
• Do not modify age or add unreal features outside the photos' context
• Do not store any personal images after generation
`;

  // Append optional parameters
  if (options.imageStyle && options.imageStyle !== 'Realistic') {
    prompt += `\n--- CUSTOM IMAGE STYLE ---\nGenerate the image in the following style: ${options.imageStyle}.\n`;
  }
  
  if (options.childExpression || options.adultExpression) {
    prompt += `\n--- CUSTOM FACIAL EXPRESSIONS ---\n`;
    prompt += `IMPORTANT: When applying these expressions, you MUST preserve the core facial structure and identity from the original photos. The expression should be a modification of the existing face, not a replacement.\n`;
    if (options.childExpression) {
      prompt += `• Child's expression: ${options.childExpression}.\n`;
    }
    if (options.adultExpression) {
      prompt += `• Adult's expression: ${options.adultExpression}.\n`;
    }
  }

  if (options.aiMoodBackground) {
    prompt += `\n--- CUSTOM BACKGROUND ---\nUse the following description for the background: ${options.aiMoodBackground}.\n`;
  } else if (options.backgroundInstructions) {
    prompt += `\n--- CUSTOM BACKGROUND ---\nUse the following description for the background: ${options.backgroundInstructions}.\n`;
  }

  if (options.customInstructions) {
    prompt += `\n--- OTHER INSTRUCTIONS ---\nFollow these additional instructions: ${options.customInstructions}.\n`;
  }

  prompt += `\n--- PRIMARY OBJECTIVE ---
Recreate a heartfelt, realistic moment that visually reunites the user's childhood and adulthood self with an emotionally positive embrace.

Output: 
Return exactly one image that meets all requirements. No captions or text overlay.`;

  return prompt;
};


export const generateHuggingImage = async (
  childImageBase64: string,
  adultImageBase64: string,
  options: AdvancedOptions,
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const PROMPT = createPrompt(options);

  const childImagePart = {
    inlineData: {
      data: childImageBase64,
      mimeType: "image/jpeg",
    },
  };

  const adultImagePart = {
    inlineData: {
      data: adultImageBase64,
      mimeType: "image/jpeg",
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: PROMPT },
          childImagePart,
          adultImagePart,
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:image/png;base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image data found in the API response.");
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image. Please check the console for details.");
  }
};