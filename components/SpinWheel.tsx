
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface SpinWheelProps {
  items: string[];
  onUpdateItems: (items: string[]) => void;
  language: Language;
}

const SpinWheel: React.FC<SpinWheelProps> = ({ items, onUpdateItems, language }) => {
  const t = UI_STRINGS[language];
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [newItemText, setNewItemText] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const requestRef = useRef<number>(null);

  const colors = [
    '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', 
    '#d946ef', '#ec4899', '#f43f5e', '#10b981'
  ];

  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    const sliceAngle = (2 * Math.PI) / items.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    items.forEach((item, i) => {
      const startAngle = rotationRef.current + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = 'white';
      ctx.font = 'bold 16px Inter';
      ctx.fillText(item.length > 15 ? item.substring(0, 12) + '...' : item, radius - 30, 6);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 4;
    ctx.stroke();
  }, [items]);

  useEffect(() => {
    drawWheel();
  }, [items, drawWheel]);

  const spin = () => {
    if (isSpinning || items.length < 2 || showConfirm) return;
    setIsSpinning(true);
    setWinner(null);
    setShowConfirm(false);
    velocityRef.current = 0.3 + Math.random() * 0.5;
    
    const animate = () => {
      rotationRef.current += velocityRef.current;
      velocityRef.current *= 0.985;

      drawWheel();

      if (velocityRef.current < 0.002) {
        setIsSpinning(false);
        const sliceAngle = (2 * Math.PI) / items.length;
        const normalizedRotation = (rotationRef.current % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const winningIndex = Math.floor((items.length - (normalizedRotation / sliceAngle)) % items.length);
        setWinner(items[winningIndex]);
        setShowConfirm(true);
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      } else {
        requestRef.current = requestAnimationFrame(animate);
      }
    };
    requestRef.current = requestAnimationFrame(animate);
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemText.trim()) {
      onUpdateItems([...items, newItemText.trim()]);
      setNewItemText('');
    }
  };

  const removeItem = (index: number) => {
    onUpdateItems(items.filter((_, i) => i !== index));
  };

  const handleRemoveWinner = () => {
    if (winner) {
      const index = items.indexOf(winner);
      if (index > -1) {
        onUpdateItems(items.filter((_, i) => i !== index));
      }
    }
    setShowConfirm(false);
    setWinner(null);
  };

  const handleKeepWinner = () => {
    setShowConfirm(false);
    setWinner(null);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center animate-in fade-in slide-in-from-bottom-8 duration-700 relative">
      {showConfirm && winner && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-blue-500/50 rounded-[40px] p-8 md:p-12 max-w-xl w-full text-center shadow-[0_0_100px_rgba(59,130,246,0.2)] animate-in zoom-in-95 duration-500">
            <div className="text-blue-400 font-black tracking-widest uppercase text-lg mb-4">{t.winner_is}</div>
            <div className="text-5xl md:text-7xl font-black text-white italic tracking-tighter drop-shadow-[0_0_20px_rgba(59,130,246,0.8)] mb-12">
              {winner}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleKeepWinner}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-xl font-black uppercase tracking-widest transition-all shadow-lg hover:scale-105 active:scale-95"
              >
                {t.keep_item}
              </button>
              <button
                onClick={handleRemoveWinner}
                className="px-8 py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl text-xl font-black uppercase tracking-widest transition-all shadow-lg hover:scale-105 active:scale-95"
              >
                {t.remove_item}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full lg:w-80 glass-card rounded-3xl p-6 border border-white/10 shrink-0">
        <h3 className="text-xl font-black mb-4 uppercase tracking-wider text-blue-400">{t.edit_wheel}</h3>
        
        <form onSubmit={addItem} className="mb-6 flex gap-2">
          <input
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="..."
            className="flex-grow bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:border-blue-500 outline-none transition-all"
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all">
            {t.add}
          </button>
        </form>

        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between group p-3 bg-white/5 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all">
              <span className="text-sm font-medium text-slate-300">{item}</span>
              <button 
                onClick={() => removeItem(idx)}
                className="text-slate-500 hover:text-red-500 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        
        <p className="mt-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold">{t.total_segments}: {items.length}</p>
      </div>

      <div className="flex-grow flex flex-col items-center">
        <div className="relative">
          <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center">
            <div className="w-0 h-0 border-t-[15px] border-t-transparent border-b-[15px] border-b-transparent border-r-[30px] border-r-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
          </div>
          <canvas ref={canvasRef} width={500} height={500} className="max-w-full aspect-square" />
        </div>

        <button
          onClick={spin}
          disabled={isSpinning || items.length < 2 || showConfirm}
          className={`
            mt-12 px-16 py-6 rounded-full text-2xl font-black uppercase tracking-[0.2em] transition-all shadow-2xl
            ${isSpinning || items.length < 2 || showConfirm
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white hover:scale-105 active:scale-95 shadow-blue-500/20'
            }
          `}
        >
          {isSpinning ? t.spinning : t.spin}
        </button>
      </div>
    </div>
  );
};

export default SpinWheel;
