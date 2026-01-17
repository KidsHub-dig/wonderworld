
import React, { useState } from 'react';
import { GameButton, Card } from './UIParts';
import { WorldItem } from '../types';
import { getCreativeReward, generateCustomBackground } from '../services/geminiService';

const BUILD_ASSETS = [
  { emoji: '🏠', type: 'house', name: 'Home' },
  { emoji: '🏰', type: 'castle', name: 'Castle' },
  { emoji: '🌳', type: 'tree', name: 'Tree' },
  { emoji: '🍄', type: 'mushroom', name: 'Shroom' },
  { emoji: '🌸', type: 'flower', name: 'Flower' },
  { emoji: '🦄', type: 'unicorn', name: 'Unicorn' },
  { emoji: '☁️', type: 'cloud', name: 'Cloud' },
  { emoji: '☀️', type: 'sun', name: 'Sun' },
  { emoji: '🐈', type: 'cat', name: 'Cat' },
  { emoji: '🛸', type: 'ufo', name: 'Spaceship' },
  { emoji: '🦖', type: 'dino', name: 'Dino' },
  { emoji: '🌈', type: 'rainbow', name: 'Rainbow' },
];

interface WorldBuilderProps {
  onMagicReward: (reward: any) => void;
}

const WorldBuilder: React.FC<WorldBuilderProps> = ({ onMagicReward }) => {
  const [items, setItems] = useState<WorldItem[]>([]);
  const [selectedAsset, setSelectedAsset] = useState(BUILD_ASSETS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [customBg, setCustomBg] = useState<string | null>(null);
  const [bgPrompt, setBgPrompt] = useState("");

  const handlePlaceItem = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newItem: WorldItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: selectedAsset.type,
      emoji: selectedAsset.emoji,
      x,
      y,
      scale: 1 + Math.random() * 0.5
    };

    setItems([...items, newItem]);
  };

  const handleMagicSpark = async () => {
    setIsLoading(true);
    const description = `A world with ${items.length} magical objects including ${items.slice(0, 3).map(i => i.emoji).join(', ')}.`;
    const reward = await getCreativeReward('world building', description);
    onMagicReward(reward);
    setIsLoading(false);
  };

  const handleGenerateBg = async () => {
    if (!bgPrompt) return;
    setIsLoading(true);
    const imgUrl = await generateCustomBackground(bgPrompt);
    if (imgUrl) setCustomBg(imgUrl);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full gap-4 p-4">
      <div className="flex flex-col md:flex-row gap-4 flex-1">
        {/* Play Area */}
        <div className="relative flex-1 bg-sky-100 rounded-[40px] border-8 border-white shadow-inner overflow-hidden group cursor-cell" onClick={handlePlaceItem}>
          {customBg ? (
            <img src={customBg} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
          ) : (
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_#fff_1px,_transparent_1px)] bg-[length:20px_20px]" />
          )}
          
          {items.map((item) => (
            <div
              key={item.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-5xl transition-all hover:scale-125 cursor-pointer select-none float-anim"
              style={{ 
                left: `${item.x}px`, 
                top: `${item.y}px`,
                fontSize: `${4 * item.scale}rem`
              }}
              onClick={(e) => {
                e.stopPropagation();
                setItems(items.filter(i => i.id !== item.id));
              }}
            >
              {item.emoji}
            </div>
          ))}

          {items.length === 0 && !customBg && (
            <div className="absolute inset-0 flex items-center justify-center text-sky-400 text-center pointer-events-none p-10">
              <div>
                <p className="text-4xl font-bold mb-2">Click to build your world!</p>
                <p>Pick a toy from the sidebar and place it here.</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="w-full md:w-72 flex flex-col gap-4">
          <Card className="flex-1 overflow-y-auto max-h-[400px] md:max-h-full">
            <h3 className="text-lg font-bold text-gray-700 mb-4 sticky top-0 bg-white pb-2">Select a Toy</h3>
            <div className="grid grid-cols-3 gap-2">
              {BUILD_ASSETS.map((asset) => (
                <button
                  key={asset.name}
                  onClick={() => setSelectedAsset(asset)}
                  className={`flex flex-col items-center p-2 rounded-2xl transition-all border-4 ${selectedAsset.name === asset.name ? 'border-sky-400 bg-sky-50' : 'border-transparent hover:bg-gray-50'}`}
                >
                  <span className="text-3xl">{asset.emoji}</span>
                  <span className="text-xs font-bold text-gray-500 mt-1">{asset.name}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Custom Sky</h3>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Candyland..." 
                className="w-full px-3 py-2 rounded-xl bg-gray-100 focus:outline-none text-sm"
                value={bgPrompt}
                onChange={(e) => setBgPrompt(e.target.value)}
              />
              <button 
                onClick={handleGenerateBg}
                disabled={isLoading || !bgPrompt}
                className="bg-sky-500 text-white p-2 rounded-xl hover:bg-sky-400 disabled:opacity-50"
              >
                ✨
              </button>
            </div>
          </Card>

          <div className="flex flex-col gap-2">
            <GameButton onClick={handleMagicSpark} variant="magic" className="w-full" disabled={isLoading || items.length === 0}>
              {isLoading ? "Thinking..." : "✨ Describe My World!"}
            </GameButton>
            <GameButton onClick={() => setItems([])} variant="danger" className="w-full">
              Reset World 🌪️
            </GameButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorldBuilder;
