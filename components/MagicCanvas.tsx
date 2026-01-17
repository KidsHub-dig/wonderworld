
import React, { useRef, useEffect, useState } from 'react';
import { GameButton, Card } from './UIParts';
import { getCreativeReward } from '../services/geminiService';

interface MagicCanvasProps {
  onMagicReward: (reward: any) => void;
}

const COLORS = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#000000', '#ffffff'];
const SIZES = [5, 10, 20, 40];

const MagicCanvas: React.FC<MagicCanvasProps> = ({ onMagicReward }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#3b82f6');
  const [size, setSize] = useState(10);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleMagicSpark = async () => {
    setIsLoading(true);
    // In a real app we might analyze the pixels, but for now we'll send context
    const reward = await getCreativeReward('drawing', "A colorful masterpiece drawn on the canvas.");
    onMagicReward(reward);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full p-4">
      <Card className="flex-1 flex flex-col min-h-[400px]">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="w-full h-full border-4 border-sky-100 rounded-2xl touch-none cursor-crosshair bg-white"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </Card>

      <div className="w-full lg:w-64 space-y-6">
        <Card>
          <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">Colors</h3>
          <div className="grid grid-cols-3 gap-3">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-10 h-10 rounded-full border-4 transition-transform active:scale-90 ${color === c ? 'border-yellow-400 scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">Brush Size</h3>
          <div className="flex items-center justify-around">
            {SIZES.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-full bg-gray-200 transition-all ${size === s ? 'ring-4 ring-sky-400 scale-110' : ''}`}
                style={{ width: s + 10, height: s + 10 }}
              />
            ))}
          </div>
        </Card>

        <div className="space-y-3">
          <GameButton onClick={handleMagicSpark} variant="magic" className="w-full" disabled={isLoading}>
            {isLoading ? "Magic is coming..." : "✨ Magic Spark!"}
          </GameButton>
          <GameButton onClick={clearCanvas} variant="danger" className="w-full">
            Clear Board 🗑️
          </GameButton>
        </div>
      </div>
    </div>
  );
};

export default MagicCanvas;
