
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center p-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Then & Now
        </span>
      </h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        Upload a photo from your childhood and one from your adulthood to see a magical, AI-generated embrace between your two selves.
      </p>
    </header>
  );
};
