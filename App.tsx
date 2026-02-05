
import React, { useState, useEffect, useCallback } from 'react';
import Box from './components/Box';
import HintPanel from './components/HintPanel';
import SpinWheel from './components/SpinWheel';
import { MOVIE_DATA, INITIAL_TIME, UI_STRINGS } from './constants';
import { GameState, AppView, Language } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    view: 'grid',
    language: 'en',
    selectedBoxId: null,
    openedBoxIds: [],
    revealedHintCount: 0,
    timeLeft: INITIAL_TIME,
    isTimerActive: false,
    isAnswerRevealed: false,
    wheelItems: ['Team A', 'Team B', 'Team C', 'Team D', 'Re-roll', 'Lose Turn']
  });

  const t = UI_STRINGS[state.language];

  // Handle countdown logic
  useEffect(() => {
    let timer: number;
    if (state.isTimerActive && state.timeLeft > 0) {
      timer = window.setInterval(() => {
        setState(prev => ({
          ...prev,
          timeLeft: Math.max(0, prev.timeLeft - 1),
          isTimerActive: prev.timeLeft > 1
        }));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [state.isTimerActive, state.timeLeft]);

  const handleBoxSelect = useCallback((id: number) => {
    setState(prev => ({
      ...prev,
      view: 'hints',
      selectedBoxId: id,
      openedBoxIds: Array.from(new Set([...prev.openedBoxIds, id])),
      revealedHintCount: 0,
      timeLeft: INITIAL_TIME,
      isTimerActive: true,
      isAnswerRevealed: false
    }));
  }, []);

  const handleRevealHint = useCallback(() => {
    setState(prev => ({
      ...prev,
      revealedHintCount: prev.revealedHintCount + 1
    }));
  }, []);

  const handleRevealAnswer = useCallback(() => {
    setState(prev => ({
      ...prev,
      isAnswerRevealed: true,
      isTimerActive: false
    }));
  }, []);

  const handleBackToGrid = useCallback(() => {
    setState(prev => ({
      ...prev,
      view: 'grid',
      selectedBoxId: null,
      isTimerActive: false,
      isAnswerRevealed: false
    }));
  }, []);

  const setView = (view: AppView) => {
    setState(prev => ({ ...prev, view }));
  };

  const toggleLanguage = () => {
    setState(prev => ({ ...prev, language: prev.language === 'en' ? 'ta' : 'en' }));
  };

  const updateWheelItems = (items: string[]) => {
    setState(prev => ({ ...prev, wheelItems: items }));
  };

  const currentBox = MOVIE_DATA.find(b => b.id === state.selectedBoxId);

  return (
    <div className="min-h-screen bg-[#050810] text-slate-50 selection:bg-blue-500/30 flex flex-col">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-900 rounded-full blur-[150px]" />
      </div>

      <header className="relative z-10 pt-12 pb-6 text-center">
        <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-2 flex flex-col items-center">
          <span className="text-xl md:text-2xl text-blue-500 font-bold tracking-[0.4em] mb-1 drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]">
            {t.title_top}
          </span>
          {t.title_main}
          <span className="text-lg md:text-xl text-indigo-400 font-medium tracking-[0.5em] mt-1 italic">
            {t.title_sub}
          </span>
        </h1>
        
        <p className="text-slate-500 text-sm md:text-lg font-bold uppercase tracking-[0.2em] mt-2 opacity-80">
          {t.instructions}
        </p>
        
        {/* Coordinator Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button 
            onClick={() => setView('grid')}
            className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${state.view !== 'wheel' ? 'bg-blue-600 text-white shadow-[0_0_30px_rgba(59,130,246,0.5)] border-t border-white/20' : 'bg-slate-900 text-slate-500 hover:text-white border border-white/5'}`}
          >
            {t.grid_btn}
          </button>
          <button 
            onClick={() => setView('wheel')}
            className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${state.view === 'wheel' ? 'bg-indigo-600 text-white shadow-[0_0_30px_rgba(99,102,241,0.5)] border-t border-white/20' : 'bg-slate-900 text-slate-500 hover:text-white border border-white/5'}`}
          >
            {t.wheel_btn}
          </button>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 md:px-12 pb-24 flex-grow flex items-center justify-center">
        {state.view === 'grid' ? (
          <div className="grid grid-cols-5 gap-3 md:gap-6 w-full max-w-7xl mx-auto animate-in fade-in zoom-in-95 duration-1000">
            {MOVIE_DATA.map(box => (
              <Box 
                key={box.id}
                id={box.id}
                difficulty={box.difficulty}
                isOpened={state.openedBoxIds.includes(box.id)}
                onClick={handleBoxSelect}
                language={state.language}
              />
            ))}
          </div>
        ) : state.view === 'hints' && currentBox ? (
          <HintPanel 
            box={currentBox}
            language={state.language}
            revealedCount={state.revealedHintCount}
            timeLeft={state.timeLeft}
            isAnswerRevealed={state.isAnswerRevealed}
            onRevealHint={handleRevealHint}
            onRevealAnswer={handleRevealAnswer}
            onBack={handleBackToGrid}
          />
        ) : (
          <SpinWheel 
            items={state.wheelItems} 
            onUpdateItems={updateWheelItems}
            language={state.language}
          />
        )}
      </main>

      <footer className="relative z-10 py-8 text-center border-t border-white/5 bg-black/40 backdrop-blur-md">
        <p className="text-xs font-bold tracking-[0.5em] uppercase text-slate-600">
          {t.dev} <span className="text-blue-500/80">Pratap VSBEC IT</span>
        </p>
      </footer>

      {/* FIXED LANGUAGE TOGGLE BUTTON */}
      <button 
        onClick={toggleLanguage}
        className="fixed bottom-4 right-4 z-50 px-4 py-2 bg-slate-800 hover:bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 shadow-2xl transition-all active:scale-95"
      >
        {state.language === 'en' ? 'தமிழ்' : 'ENGLISH'}
      </button>
    </div>
  );
};

export default App;
