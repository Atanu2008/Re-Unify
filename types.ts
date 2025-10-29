export interface ImageData {
  file: File | null;
  base64: string | null;
}

export interface AdvancedOptions {
  customInstructions: string;
  backgroundInstructions: string;
  imageStyle: string;
  childExpression: string;
  adultExpression: string;
  aiMoodBackground: string;
}
