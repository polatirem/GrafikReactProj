import { useState } from 'react';
import type { ScreenType, UserState } from './types';
import { LandingScreen } from './components/screens/LandingScreen';
import { BTKDashboard } from './components/screens/BTKDashboard';
import { MapScreen } from './components/screens/MapScreen';
import { LessonScreen } from './components/screens/LessonScreen';
import { QuizScreen } from './components/screens/QuizScreen';
import { TopBar } from './components/game/TopBar';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [userState, setUserState] = useState<UserState>({
    hearts: 5,
    xp: 0,
    unlockedLevels: 1
  });
  const [activeLevelId, setActiveLevelId] = useState<number>(1);

  const handleStartGame = () => setCurrentScreen('map');
  const handleStartAcademy = () => setCurrentScreen('academy');
  const handleBackToHome = () => setCurrentScreen('landing');

  const handleSelectLevel = (levelId: number) => {
    setActiveLevelId(levelId);
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = (xpGained: number) => {
    setUserState(prev => ({
      ...prev,
      xp: prev.xp + xpGained,
      unlockedLevels: activeLevelId === prev.unlockedLevels ? prev.unlockedLevels + 1 : prev.unlockedLevels
    }));
    setCurrentScreen('map');
  };

  const handleQuizFail = () => {
    setUserState(prev => ({ ...prev, hearts: 5 }));
    setCurrentScreen('map');
  };

  const handleClose = () => setCurrentScreen('map');

  return (
    <div className="font-sans text-slate-900 bg-white min-h-screen selection:bg-pink-200">

      {currentScreen === 'landing' && (
        <LandingScreen
          onStartGame={handleStartGame}
          onStartAcademy={handleStartAcademy}
        />
      )}

      {currentScreen === 'academy' && (
        <BTKDashboard onBack={handleBackToHome} />
      )}

      {currentScreen === 'map' && (
        <>
          <TopBar userState={userState} title="Oyun Alanı" showBack={true} onBack={handleBackToHome} />
          <MapScreen
            unlockedLevels={userState.unlockedLevels}
            onSelectLevel={handleSelectLevel}
          />
        </>
      )}

      {currentScreen === 'lesson' && (
        <LessonScreen
          title="Ders"
          userState={userState}
          onComplete={() => { setUserState(p => ({ ...p, xp: p.xp + 10 })); setCurrentScreen('map'); }}
          onClose={handleClose}
        />
      )}

      {currentScreen === 'quiz' && (
        <QuizScreen
          levelId={activeLevelId}
          userState={userState}
          onComplete={handleQuizComplete}
          onFail={handleQuizFail}
          onClose={handleClose}
        />
      )}
    </div>
  );
}

export default App;
