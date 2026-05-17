export type ScreenType = 'landing' | 'academy' | 'map' | 'lesson' | 'quiz' | 'completed';

export interface UserState {
  hearts: number;
  xp: number;
  unlockedLevels: number;
}

export interface LevelData {
  id: number;
  title: string;
  type: 'lesson' | 'quiz';
  isLocked: boolean;
  position: 'left' | 'center' | 'right';
}
