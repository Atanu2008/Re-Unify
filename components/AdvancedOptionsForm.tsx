import React from 'react';
import type { AdvancedOptions } from '../types';

interface AdvancedOptionsProps {
  options: AdvancedOptions;
  setOptions: React.Dispatch<React.SetStateAction<AdvancedOptions>>;
}

const imageStyles = ['Realistic', 'Photorealistic', 'Cinematic', 'Studio Ghibli Style', 'Anime', 'Watercolor Painting', 'Oil Painting'];
const expressions = ['Smiling', 'Happy', 'Laughing', 'Joyful', 'Content', 'Warm Smile', 'Neutral', 'Proud'];

const moods = [
  { name: 'Custom', value: '' },
  { name: 'Flower Field', value: 'A portrait in a flower field: The subjects standing amidst a field of tall, colorful flowers, with soft sunlight filtering through and a blurred background creating a dreamy effect.' },
  { name: 'Sunset Sky', value: 'A portrait against a sunset sky: The subjects framed against a brilliant sunset with soft orange, pink, and purple hues blending into the horizon.' },
  { name: 'Cozy Library', value: 'A portrait in a cozy library setting: The subjects in a vintage armchair surrounded by tall wooden bookshelves filled with leather-bound books and a soft desk lamp casting warm light.' },
  { name: 'Modern Cityscape', value: 'A portrait in a modern cityscape: The subjects captured in front of sleek glass skyscrapers with reflections of the bustling streets below.' },
  { name: 'Snowy Forest', value: 'A portrait in a snowy forest: The subjects wearing scarves and coats, standing among tall evergreen trees with snow falling gently around them, creating a serene winter atmosphere.' },
  { name: 'Rustic Barn', value: 'A portrait in a rustic barn: The subjects leaning against a wooden barn door with rustic tools, bales of hay, and warm golden lighting, creating a charming countryside feel.' },
  { name: 'Botanical Garden', value: 'The subjects in a lush botanical garden surrounded by vibrant flowers, arching greenhouses, and sunlit paths.' },
  { name: 'Urban Street', value: 'The subjects stand on a cobblestone street with graffiti art on the walls and a vintage motorcycle parked nearby.' },
  { name: 'Beachside Boardwalk', value: 'The subjects stand on a wooden boardwalk near the ocean, with waves crashing in the background and a setting sun creating golden hues.' },
  { name: 'Rooftop Cityscape', value: 'The subjects pose on a rooftop with a panoramic cityscape behind them, featuring skyscrapers and a glowing sunset.' },
  { name: 'Vintage Café', value: 'The subjects sit by the window of a charming vintage café, with sunlight filtering through lace curtains and antique furniture complementing the ambiance.' },
  { name: 'Fashion Studio', value: 'The subjects pose in a professional studio with soft-box lighting, a white backdrop, and racks of designer clothing nearby.' },
];

export const AdvancedOptionsForm: React.FC<AdvancedOptionsProps> = ({ options, setOptions }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'aiMoodBackground' && value) {
      // If a mood is selected, clear custom background instructions and update the mood.
      setOptions(prev => ({ ...prev, backgroundInstructions: '', aiMoodBackground: value }));
    } else if (name === 'backgroundInstructions' && value) {
      // If custom background instructions are typed, clear the mood selection and update the instructions.
      setOptions(prev => ({ ...prev, aiMoodBackground: '', backgroundInstructions: value }));
    } else {
      // Handle other fields, or clearing one of the background fields
      setOptions(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 mt-6 space-y-6">
      <h3 className="text-xl font-semibold text-center text-gray-800 dark:text-gray-200">Advanced Options</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image Style */}
        <div>
          <label htmlFor="imageStyle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Image Style</label>
          <select
            id="imageStyle"
            name="imageStyle"
            value={options.imageStyle}
            onChange={handleChange}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
          >
            {imageStyles.map(style => <option key={style} value={style}>{style}</option>)}
          </select>
        </div>

        {/* AI Mood Background */}
        <div>
          <label htmlFor="aiMoodBackground" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">AI Mood Background</label>
          <select
            id="aiMoodBackground"
            name="aiMoodBackground"
            value={options.aiMoodBackground}
            onChange={handleChange}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
          >
            {moods.map(mood => <option key={mood.name} value={mood.value}>{mood.name}</option>)}
          </select>
        </div>
        
        {/* Child Expression */}
        <div>
          <label htmlFor="childExpression" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Child's Facial Expression</label>
          <select
            id="childExpression"
            name="childExpression"
            value={options.childExpression}
            onChange={handleChange}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
          >
            {expressions.map(exp => <option key={exp} value={exp}>{exp}</option>)}
          </select>
        </div>

        {/* Adult Expression */}
        <div>
          <label htmlFor="adultExpression" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Adult's Facial Expression</label>
          <select
            id="adultExpression"
            name="adultExpression"
            value={options.adultExpression}
            onChange={handleChange}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
          >
            {expressions.map(exp => <option key={exp} value={exp}>{exp}</option>)}
          </select>
        </div>
      </div>
      
      {/* Background Instructions */}
      <div>
        <label htmlFor="backgroundInstructions" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Background Description (Custom)</label>
        <input
          type="text"
          id="backgroundInstructions"
          name="backgroundInstructions"
          value={options.backgroundInstructions}
          onChange={handleChange}
          disabled={!!options.aiMoodBackground}
          className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 disabled:bg-gray-200 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
          placeholder="e.g., a sunny park, a beach at sunset"
        />
      </div>

      {/* Custom Instructions */}
      <div>
        <label htmlFor="customInstructions" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Other Custom Instructions</label>
        <textarea
          id="customInstructions"
          name="customInstructions"
          rows={3}
          value={options.customInstructions}
          onChange={handleChange}
          className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
          placeholder="e.g., add a puppy, make them wear matching hats..."
        ></textarea>
      </div>

    </div>
  );
};
