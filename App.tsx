import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { GeneratedImage } from './components/GeneratedImage';
import { AdvancedOptionsForm } from './components/AdvancedOptionsForm';
import { generateHuggingImage } from './services/geminiService';
import type { ImageData, AdvancedOptions } from './types';
import { fileToBase64 } from './utils/fileUtils';

const initialAdvancedOptions: AdvancedOptions = {
  customInstructions: '',
  backgroundInstructions: '',
  imageStyle: 'Realistic',
  childExpression: 'Smiling',
  adultExpression: 'Neutral',
  aiMoodBackground: '',
};

const App: React.FC = () => {
  const [childPhoto, setChildPhoto] = useState<ImageData>({ file: null, base64: null });
  const [adultPhoto, setAdultPhoto] = useState<ImageData>({ file: null, base64: null });
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [advancedOptions, setAdvancedOptions] = useState<AdvancedOptions>(initialAdvancedOptions);


  const handleImageSelect = useCallback(async (file: File, type: 'child' | 'adult') => {
    try {
      const base64 = await fileToBase64(file);
      const imageData = { file, base64 };
      if (type === 'child') {
        setChildPhoto(imageData);
      } else {
        setAdultPhoto(imageData);
      }
    } catch (err) {
      setError('Failed to read image file.');
      console.error(err);
    }
  }, []);

  const handleImageClear = useCallback((type: 'child' | 'adult') => {
    if (type === 'child') {
      setChildPhoto({ file: null, base64: null });
    } else {
      setAdultPhoto({ file: null, base64: null });
    }
  }, []);

  const handleGenerateClick = async () => {
    if (!childPhoto.base64 || !adultPhoto.base64) {
      setError('Please upload both a childhood and an adulthood photo.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateHuggingImage(childPhoto.base64, adultPhoto.base64, advancedOptions);
      setGeneratedImage(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Image generation failed: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = childPhoto.file && adultPhoto.file && !isLoading;

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <main className="container mx-auto p-4 md:p-8 max-w-5xl">
        <Header />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <ImageUploader
            id="child-photo"
            label="Childhood Photo"
            imageData={childPhoto}
            onImageSelect={(file) => handleImageSelect(file, 'child')}
            onImageClear={() => handleImageClear('child')}
          />
          <ImageUploader
            id="adult-photo"
            label="Adulthood Photo"
            imageData={adultPhoto}
            onImageSelect={(file) => handleImageSelect(file, 'adult')}
            onImageClear={() => handleImageClear('adult')}
          />
        </div>
        
        <div className="mt-6 text-center">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-indigo-600 dark:text-indigo-400 hover:underline focus:outline-none font-medium"
              aria-expanded={showAdvanced}
              aria-controls="advanced-options"
            >
              {showAdvanced ? 'Hide' : 'Show'} Advanced Options
              <svg xmlns="http://www.w3.org/2000/svg" className={`inline-block h-5 w-5 ml-1 transition-transform transform ${showAdvanced ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
        </div>

        {showAdvanced && (
          <div id="advanced-options">
            <AdvancedOptionsForm options={advancedOptions} setOptions={setAdvancedOptions} />
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={handleGenerateClick}
            disabled={!canGenerate}
            className="w-full md:w-auto px-12 py-4 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800"
          >
            {isLoading ? 'Generating...' : 'Generate Emotional Embrace'}
          </button>
        </div>

        <GeneratedImage
          imageUrl={generatedImage}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  );
};

export default App;
