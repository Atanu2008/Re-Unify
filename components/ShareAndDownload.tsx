
import React from 'react';

interface ShareAndDownloadProps {
  imageUrl: string;
}

export const ShareAndDownload: React.FC<ShareAndDownloadProps> = ({ imageUrl }) => {
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'then-and-now-embrace.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'then-and-now-embrace.png', { type: blob.type });

        await navigator.share({
          title: 'Then & Now: An Emotional Embrace',
          text: 'I created this image of my younger and older self embracing!',
          files: [file],
        });
      } catch (error) {
        console.error('Error sharing:', error);
        alert('Could not share the image. Please try downloading it instead.');
      }
    } else {
      alert('Web Share API is not supported in your browser. Please download the image to share it.');
    }
  };

  return (
    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={handleDownload}
        className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-300 dark:focus:ring-green-800"
        aria-label="Download generated image"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
        Download
      </button>
      {navigator.share && (
        <button
          onClick={handleShare}
          className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-blue-500 text-white font-bold rounded-lg shadow-lg hover:bg-blue-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800"
          aria-label="Share generated image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" /></svg>
          Share
        </button>
      )}
    </div>
  );
};
