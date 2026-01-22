
import React, { useState, useEffect, useCallback } from 'react';
import SplashScreen from './components/SplashScreen';
// FIX: Changed default import to named import for MainMenu.
import { MainMenu } from './components/MainMenu';
import GameScreen from './components/GameScreen';
import { GameState, initialGameState } from './types';
import { SAVE_GAME_KEY } from './constants';
import { AudioProvider } from './contexts/AudioContext';

type GameView = 'splash' | 'menu' | 'game';

const App: React.FC = () => {
  const [view, setView] = useState<GameView>('splash');
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [hasSave, setHasSave] = useState<boolean>(false);

  useEffect(() => {
    const savedGame = localStorage.getItem(SAVE_GAME_KEY);
    setHasSave(!!savedGame);
  }, []);

  const handleNewGame = useCallback(() => {
    localStorage.removeItem(SAVE_GAME_KEY);
    setGameState(initialGameState);
    setView('game');
    setHasSave(false);
  }, []);

  const handleContinueGame = useCallback(() => {
    const savedGame = localStorage.getItem(SAVE_GAME_KEY);
    if (savedGame) {
      setGameState(JSON.parse(savedGame));
      setView('game');
    }
  }, []);
  
  const handleExitToMenu = useCallback(() => {
     const savedGame = localStorage.getItem(SAVE_GAME_KEY);
     setHasSave(!!savedGame);
     setView('menu');
  }, []);


  const renderView = () => {
    switch (view) {
      case 'splash':
        return <SplashScreen onFinish={() => setView('menu')} />;
      case 'menu':
        return (
          <MainMenu
            onNewGame={handleNewGame}
            onContinue={handleContinueGame}
            hasSave={hasSave}
          />
        );
      case 'game':
        return <GameScreen initialGameState={gameState} onExit={handleExitToMenu} />;
      default:
        return <MainMenu onNewGame={handleNewGame} onContinue={handleContinueGame} hasSave={hasSave} />;
    }
  };

  return (
    <AudioProvider>
        <main className="min-h-screen w-full flex items-center justify-center p-4">
        <div className="w-full max-w-4xl mx-auto">
            {renderView()}
        </div>
        </main>
    </AudioProvider>
  );
};

export default App;