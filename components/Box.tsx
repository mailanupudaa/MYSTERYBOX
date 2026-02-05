
import React from 'react';
import { Difficulty, Language } from '../types';
import { UI_STRINGS } from '../constants';

interface BoxProps {
  id: number;
  difficulty: Difficulty;
  isOpened: boolean;
  onClick: (id: number) => void;
  language: Language;
}

const Box: React.FC<BoxProps> = ({ id, difficulty, isOpened, onClick, language }) => {
  const t = UI_STRINGS[language];
  
  return (
    <div className="relative flex items-center justify-center p-2">
      <button
        disabled={isOpened}
        onClick={() => onClick(id)}
        className={`
          relative group flex flex-col items-center justify-center rounded-3xl transition-all duration-200 ease-out
          aspect-square w-full glass-card border-2
          ${isOpened 
            ? 'opacity-30 grayscale cursor-not-allowed border-slate-700 bg-slate-900 shadow-none' 
            : 'border-white/20 hover:scale-150 hover:z-50 hover:shadow-[0_0_60px_rgba(59,130,246,0.8)] hover:border-blue-400 bg-gradient-to-br from-slate-800 to-slate-950 active:scale-95'
          }
        `}
      >
        <div className={`text-4xl md:text-6xl mb-1 transition-transform duration-300 ${!isOpened && 'group-hover:scale-110 group-hover:-rotate-6'}`}>
          {isOpened ? '📦' : '🎁'}
        </div>
        
        <span className={`text-2xl md:text-3xl font-black tracking-tighter uppercase ${isOpened ? 'text-slate-600' : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]'}`}>
          {id}
        </span>

        {isOpened && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-3xl z-20 backdrop-blur-[2px]">
            <span className="text-3xl mb-1 opacity-50">🔒</span>
            <div className="text-[10px] font-black tracking-[0.1em] text-slate-500 uppercase">
              {t.used}
            </div>
          </div>
        )}

        {!isOpened && (
          <div className="absolute inset-0 rounded-3xl border-0 group-hover:border-4 border-blue-500/50 transition-all pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
          </div>
        )}
      </button>
    </div>
  );
};

export default Box;
