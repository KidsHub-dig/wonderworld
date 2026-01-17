
import React, { useState } from 'react';
import { GameMode } from './types';
import MagicCanvas from './components/MagicCanvas';
import WorldBuilder from './components/WorldBuilder';
import DressUp from './components/DressUp';
import { GameButton, MagicRewardModal } from './components/UIParts';

const App: React.FC = () => {
  const [mode, setMode] = useState<GameMode>('home');
  const [magicReward, setMagicReward] = useState<any>(null);

  const renderContent = () => {
    switch (mode) {
      case 'draw':
        return <MagicCanvas onMagicReward={setMagicReward} />;
      case 'build':
        return <WorldBuilder onMagicReward={setMagicReward} />;
      case 'dressup':
        return <DressUp onMagicReward={setMagicReward} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h1 className="text-6xl font-black text-purple-600 mb-4 drop-shadow-sm">WonderWorld</h1>
            <p className="text-2xl text-gray-600 mb-12 font-medium">Where every idea is a superpower! 🚀</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
              <MenuCard 
                title="Magic Canvas" 
                desc="Paint and color with magic brushes!" 
                emoji="🎨" 
                color="bg-pink-400" 
                onClick={() => setMode('draw')} 
              />
              <MenuCard 
                title="World Builder" 
                desc="Build your dream home and fantasy land!" 
                emoji="🏰" 
                color="bg-sky-400" 
                onClick={() => setMode('build')} 
              />
              <MenuCard 
                title="Dress Up Fun" 
                desc="Create cool styles for your funny friends!" 
                emoji="🦸" 
                color="bg-yellow-400" 
                onClick={() => setMode('dressup')} 
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-10">
      {/* Header */}
      <header className="p-6 flex flex-wrap items-center justify-between gap-4">
        <div 
          className="flex items-center gap-3 cursor-pointer transition-transform hover:scale-105"
          onClick={() => setMode('home')}
        >
          <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg">✨</div>
          <span className="text-2xl font-black text-purple-600 uppercase tracking-tighter">WonderWorld</span>
        </div>

        {mode !== 'home' && (
          <nav className="flex items-center gap-4">
            <GameButton onClick={() => setMode('draw')} variant={mode === 'draw' ? 'primary' : 'secondary'} className="px-4 py-2 text-sm md:text-base">
              🎨 Draw
            </GameButton>
            <GameButton onClick={() => setMode('build')} variant={mode === 'build' ? 'primary' : 'secondary'} className="px-4 py-2 text-sm md:text-base">
              🏰 Build
            </GameButton>
            <GameButton onClick={() => setMode('dressup')} variant={mode === 'dressup' ? 'primary' : 'secondary'} className="px-4 py-2 text-sm md:text-base">
              👗 Dress Up
            </GameButton>
            <GameButton onClick={() => setMode('home')} variant="danger" className="px-4 py-2 text-sm md:text-base">
              🏠 Home
            </GameButton>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 overflow-hidden">
        {renderContent()}
      </main>

      {/* Footer Sparkle */}
      <footer className="text-center p-6 text-gray-400 text-sm">
        Made with love and magic sparkles ✨
      </footer>

      {/* Magic Reward Modal */}
      <MagicRewardModal 
        reward={magicReward} 
        onClose={() => setMagicReward(null)} 
      />
    </div>
  );
};

const MenuCard: React.FC<{ title: string; desc: string; emoji: string; color: string; onClick: () => void }> = ({ title, desc, emoji, color, onClick }) => (
  <div 
    onClick={onClick}
    className="group bg-white rounded-[40px] p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer border-4 border-white active:scale-95 flex flex-col items-center"
  >
    <div className={`${color} w-32 h-32 rounded-[40px] flex items-center justify-center text-7xl mb-6 shadow-lg group-hover:rotate-6 transition-transform duration-300`}>
      {emoji}
    </div>
    <h3 className="text-3xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-500 text-lg leading-relaxed">{desc}</p>
  </div>
);

export default App;
