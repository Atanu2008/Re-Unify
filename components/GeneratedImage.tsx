
import React from 'react';
import { Spinner } from './Spinner';
import { ShareAndDownload } from './ShareAndDownload';

interface GeneratedImageProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const Placeholder: React.FC = () => (
  <div className="text-center text-gray-500 dark:text-gray-400">
    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-24 w-24 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
    <p className="mt-4 text-lg">Your generated image will appear here.</p>
  </div>
);

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrl, isLoading, error }) => {
  return (
    <div className="mt-10">
      <div className="aspect-[1080/1350] max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center p-4">
        {isLoading ? (
          <div className="text-center">
            <Spinner />
            <p className="mt-4 text-lg font-medium text-gray-600 dark:text-gray-400">
              Generating your masterpiece...
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
              This can take a moment.
            </p>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 px-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-4 font-semibold">An Error Occurred</p>
            <p className="mt-2 text-sm">{error}</p>
          </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt="Generated embrace" className="w-full h-full object-contain rounded-lg" />
        ) : (
          <Placeholder />
        )}
      </div>
       {imageUrl && !isLoading && !error && (
        <ShareAndDownload imageUrl={imageUrl} />
      )}
    </div>
  );
};
