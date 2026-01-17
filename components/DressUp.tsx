
import React, { useState } from 'react';
import { GameButton, Card } from './UIParts';
import { getCreativeReward } from '../services/geminiService';

const CLOSET = {
  hat: [
    { emoji: '🎩', name: 'Top Hat' },
    { emoji: '👑', name: 'Crown' },
    { emoji: '🤠', name: 'Cowboy' },
    { emoji: '🧢', name: 'Cap' },
    { emoji: '👒', name: 'Sun Hat' },
    { emoji: '⛑️', name: 'Helmet' },
  ],
  face: [
    { emoji: '😎', name: 'Cool' },
    { emoji: '🤓', name: 'Smarty' },
    { emoji: '🥳', name: 'Party' },
    { emoji: '🤡', name: 'Funny' },
    { emoji: '🧐', name: 'Fancy' },
    { emoji: '👻', name: 'Spooky' },
  ],
  accessory: [
    { emoji: '🧣', name: 'Scarf' },
    { emoji: '🎒', name: 'Pack' },
    { emoji: '🎸', name: 'Guitar' },
    { emoji: '🎈', name: 'Balloon' },
    { emoji: '🧚', name: 'Wings' },
    { emoji: '🌂', name: 'Umbrella' },
  ]
};

interface DressUpProps {
  onMagicReward: (reward: any) => void;
}

const DressUp: React.FC<DressUpProps> = ({ onMagicReward }) => {
  const [selections, setSelections] = useState<Record<string, string>>({
    hat: '',
    face: '😊',
    accessory: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const toggleItem = (category: string, emoji: string) => {
    setSelections(prev => ({
      ...prev,
      [category]: prev[category] === emoji ? '' : emoji
    }));
  };

  const handleMagicSpark = async () => {
    setIsLoading(true);
    const outfit = Object.entries(selections).filter(([_, v]) => v).map(([k, v]) => `${k}: ${v}`).join(', ');
    const reward = await getCreativeReward('dress up', `A cool character wearing: ${outfit}.`);
    onMagicReward(reward);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-8 p-4">
      {/* Character Display */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white to-sky-50 rounded-[60px] relative shadow-xl border-4 border-white">
        <div className="relative w-64 h-80 flex flex-col items-center justify-center">
          {/* Items are absolutely positioned relative to this container */}
          
          {/* Hat */}
          {selections.hat && (
            <div className="absolute -top-12 text-8xl z-30 drop-shadow-lg animate-bounce">
              {selections.hat}
            </div>
          )}

          {/* Body */}
          <div className="w-48 h-64 bg-yellow-400 rounded-full border-8 border-yellow-200 relative flex flex-col items-center overflow-hidden">
            <div className="mt-8 text-7xl select-none">
              {selections.face || '😊'}
            </div>
            {/* Simple Shirt Pattern */}
            <div className="absolute bottom-0 w-full h-24 bg-sky-500/20" />
          </div>

          {/* Accessory */}
          {selections.accessory && (
            <div className="absolute bottom-4 -right-12 text-7xl z-40 float-anim">
              {selections.accessory}
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold text-gray-700">My Character</h2>
          <p className="text-gray-500 italic">Looking stylish!</p>
        </div>
      </div>

      {/* Closet Sidebar */}
      <div className="w-full lg:w-96 space-y-6 overflow-y-auto">
        {(Object.entries(CLOSET) as [string, any[]][]).map(([category, items]) => (
          <Card key={category}>
            <h3 className="text-lg font-bold text-gray-700 mb-4 capitalize">{category}s</h3>
            <div className="grid grid-cols-3 gap-3">
              {items.map((item) => (
                <button
                  key={item.name}
                  onClick={() => toggleItem(category, item.emoji)}
                  className={`p-3 rounded-2xl text-4xl transition-all border-4 ${selections[category] === item.emoji ? 'border-purple-400 bg-purple-50' : 'border-transparent hover:bg-gray-100'}`}
                >
                  {item.emoji}
                </button>
              ))}
            </div>
          </Card>
        ))}

        <div className="pt-4">
          <GameButton onClick={handleMagicSpark} variant="magic" className="w-full" disabled={isLoading}>
             {isLoading ? "Writing a story..." : "✨ What's My Power?"}
          </GameButton>
        </div>
      </div>
    </div>
  );
};

export default DressUp;
