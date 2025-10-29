
import React, { useRef } from 'react';
import type { ImageData } from '../types';

interface ImageUploaderProps {
  id: string;
  label: string;
  imageData: ImageData;
  onImageSelect: (file: File) => void;
  onImageClear: () => void;
}

const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

export const ImageUploader: React.FC<ImageUploaderProps> = ({ id, label, imageData, onImageSelect, onImageClear }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  const handleUploadClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-lg">
      <h3 className="text-xl font-semibold text-center text-gray-800 dark:text-gray-200 mb-4">{label}</h3>
      <div className="aspect-square w-full bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center overflow-hidden">
        {imageData.base64 ? (
          <img src={`data:image/jpeg;base64,${imageData.base64}`} alt={label} className="w-full h-full object-cover" />
        ) : (
          <UploadIcon />
        )}
      </div>
      <input
        type="file"
        id={id}
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      <div className="mt-4 flex gap-4">
        <button
          onClick={handleUploadClick}
          className="flex-1 py-2 px-4 bg-indigo-500 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75 transition-colors"
        >
          {imageData.file ? 'Change Photo' : 'Upload Photo'}
        </button>
        {imageData.file && (
          <button
            onClick={onImageClear}
            className="flex-1 py-2 px-4 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-lg shadow-md hover:bg-gray-300 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition-colors"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
};
