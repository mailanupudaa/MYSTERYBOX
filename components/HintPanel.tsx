
import React from 'react';
import { MovieBox, Language } from '../types';
import { UI_STRINGS } from '../constants';

interface HintPanelProps {
  box: MovieBox;
  language: Language;
  revealedCount: number;
  timeLeft: number;
  isAnswerRevealed: boolean;
  onRevealHint: () => void;
  onRevealAnswer: () => void;
  onBack: () => void;
}

const HintPanel: React.FC<HintPanelProps> = ({
  box,
  language,
  revealedCount,
  timeLeft,
  isAnswerRevealed,
  onRevealHint,
  onRevealAnswer,
  onBack
}) => {
  const t = UI_STRINGS[language];
  const isTimeCritical = timeLeft <= 10;
  const isTimeUp = timeLeft === 0;
  const hints = language === 'en' ? box.hints_en : box.hints_ta;
  const allHintsRevealed = revealedCount >= hints.length;
  const canRevealAnswer = allHintsRevealed || isTimeUp;

  const getDifficultyLabel = () => {
    if (box.difficulty === 'Easy') return t.easy;
    if (box.difficulty === 'Medium') return t.medium;
    return t.hard;
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-12">
        <div className="text-center md:text-left">
          <h2 className="text-8xl font-black text-white italic tracking-tighter mb-2">
            {t.box} {box.id}
          </h2>
          <div className="flex items-center gap-3 justify-center md:justify-start">
             <span className={`px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest ${
               box.difficulty === 'Easy' ? 'bg-emerald-500 text-white' : 
               box.difficulty === 'Medium' ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
             }`}>
               {getDifficultyLabel()}
             </span>
             <p className="text-blue-400 text-2xl font-black uppercase tracking-widest">{t.guess}</p>
          </div>
        </div>

        <div className={`
          relative flex items-center justify-center w-64 h-64 rounded-full border-[12px] transition-all duration-300
          ${isTimeCritical ? 'border-red-600 shadow-[0_0_60px_rgba(220,38,38,0.6)] animate-pulse' : 'border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.3)]'}
          bg-slate-900/80 backdrop-blur-xl
        `}>
          <div className="text-center">
            <span className={`text-8xl font-black leading-none ${isTimeCritical ? 'text-red-500' : 'text-blue-400'}`}>
              {isTimeUp ? '❌' : timeLeft}
            </span>
            <div className={`text-xl font-black uppercase tracking-widest mt-2 ${isTimeCritical ? 'text-red-400' : 'text-blue-300'}`}>
              {isTimeUp ? t.time_up : t.seconds}
            </div>
          </div>
        </div>
      </div>

      {!isAnswerRevealed ? (
        <div className="grid gap-6 mb-16">
          {hints.map((hint, index) => {
            const isRevealed = index < revealedCount;
            return (
              <div 
                key={index}
                className={`
                  p-10 rounded-[2.5rem] text-4xl font-black border-l-[16px] transition-all duration-700
                  ${isRevealed 
                    ? 'bg-slate-800 border-blue-500 translate-x-0 opacity-100 shadow-2xl scale-100' 
                    : 'bg-slate-900/40 border-slate-800 translate-x-12 opacity-0 select-none'
                  }
                `}
              >
                <div className="flex items-center gap-8">
                  <span className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black ${isRevealed ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-500'}`}>
                    {index + 1}
                  </span>
                  <span className={isRevealed ? 'text-white' : 'text-transparent'}>
                    {isRevealed ? hint : ''}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mb-16 py-24 flex flex-col items-center justify-center animate-in zoom-in-95 duration-1000 bg-gradient-to-br from-blue-900/40 to-indigo-900/40 rounded-[3rem] border-4 border-blue-500/50 shadow-[0_0_100px_rgba(59,130,246,0.3)]">
           <div className="text-center">
             <p className="text-yellow-400 uppercase tracking-[0.3em] font-black mb-8 text-4xl animate-bounce">
               {t.the_movie_is}
             </p>
             <h3 className="text-[7rem] md:text-[10rem] font-black text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.4)] uppercase italic tracking-tighter leading-none">
               {language === 'en' ? box.answer : box.answer_ta}
             </h3>
           </div>
        </div>
      )}

      <div className="flex flex-wrap gap-8 justify-center items-center pb-20">
        <button
          onClick={onBack}
          className="px-12 py-5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-3xl text-2xl font-black uppercase tracking-widest transition-all border-2 border-slate-700 hover:text-white"
        >
          {t.back}
        </button>
        
        {!isAnswerRevealed && (
          <>
            <button
              onClick={onRevealHint}
              disabled={allHintsRevealed || isTimeUp}
              className={`
                px-14 py-6 rounded-3xl text-3xl font-black uppercase tracking-widest transition-all shadow-2xl
                ${allHintsRevealed || isTimeUp
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed border-2 border-slate-700'
                  : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:scale-110 active:scale-95 shadow-blue-900/40 border-2 border-blue-400'
                }
              `}
            >
              {allHintsRevealed ? t.no_more_hints : t.next_hint}
            </button>

            {canRevealAnswer && (
              <button
                onClick={onRevealAnswer}
                className="px-14 py-6 bg-yellow-500 hover:bg-yellow-400 text-black rounded-3xl text-3xl font-black uppercase tracking-widest animate-pulse shadow-[0_0_50px_rgba(234,179,8,0.5)] transition-all scale-105"
              >
                {t.reveal_ans}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HintPanel;
