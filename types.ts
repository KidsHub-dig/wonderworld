
export type GameMode = 'draw' | 'build' | 'dressup' | 'home';

export interface WorldItem {
  id: string;
  type: string;
  x: number;
  y: number;
  emoji: string;
  scale: number;
}

export interface DressUpItem {
  id: string;
  category: 'hat' | 'top' | 'accessory' | 'face';
  emoji: string;
  name: string;
}

export interface DrawingPoint {
  x: number;
  y: number;
  color: string;
  size: number;
  isNewStroke?: boolean;
}
