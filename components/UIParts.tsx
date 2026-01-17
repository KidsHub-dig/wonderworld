
import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'magic';
  className?: string;
  disabled?: boolean;
}

export const GameButton: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary', className = '', disabled = false }) => {
  const baseStyles = "px-6 py-3 rounded-full font-bold text-lg transition-all transform active:scale-95 hover:scale-105 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:scale-100";
  const variants = {
    primary: "bg-yellow-400 text-yellow-900 hover:bg-yellow-300",
    secondary: "bg-sky-400 text-white hover:bg-sky-300",
    danger: "bg-rose-400 text-white hover:bg-rose-300",
    magic: "bg-purple-500 text-white hover:bg-purple-400 animate-pulse",
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-3xl p-6 shadow-xl border-4 border-white ${className}`}>
    {children}
  </div>
);

export const MagicRewardModal: React.FC<{ 
  reward: { title: string; compliment: string; suggestion: string } | null; 
  onClose: () => void 
}> = ({ reward, onClose }) => {
  if (!reward) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-[40px] p-8 max-w-md w-full text-center border-8 border-yellow-300 relative animate-in fade-in zoom-in duration-300">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-6xl">✨</div>
        <h2 className="text-3xl font-bold text-purple-600 mb-2">{reward.title}</h2>
        <p className="text-lg text-gray-700 mb-4">{reward.compliment}</p>
        <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-yellow-200 mb-6">
          <p className="text-sm font-bold text-yellow-700 uppercase tracking-wide mb-1">💡 Idea Spark</p>
          <p className="text-gray-600 italic">"{reward.suggestion}"</p>
        </div>
        <GameButton onClick={onClose} variant="primary" className="w-full">
          Yay, Thanks! 💖
        </GameButton>
      </div>
    </div>
  );
};
