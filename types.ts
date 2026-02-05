
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type AppView = 'grid' | 'hints' | 'wheel';
export type Language = 'en' | 'ta';

export interface MovieBox {
  id: number;
  difficulty: Difficulty;
  answer: string;
  answer_ta: string;
  hints_en: string[];
  hints_ta: string[];
}

export interface GameState {
  view: AppView;
  language: Language;
  selectedBoxId: number | null;
  openedBoxIds: number[];
  revealedHintCount: number;
  timeLeft: number;
  isTimerActive: boolean;
  isAnswerRevealed: boolean;
  wheelItems: string[];
}
