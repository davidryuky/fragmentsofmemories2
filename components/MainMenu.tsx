
import React, { useState, useEffect } from 'react';
import { useAudio, musicTracks } from '../contexts/AudioContext';

interface MainMenuProps {
  onNewGame: () => void;
  onContinue: () => void;
  hasSave: boolean;
}

type MenuView = 'dedication' | 'interaction' | 'menu';

const MenuButton: React.FC<{ onClick?: () => void; disabled?: boolean; children: React.ReactNode }> = ({ onClick, disabled, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="btn-stone w-full max-w-xs mb-4"
    >
        {children}
    </button>
);

export const MainMenu: React.FC<MainMenuProps> = ({ onNewGame, onContinue, hasSave }) => {
  const { selectTrack, currentTrack, playOnInteraction } = useAudio();
  const [view, setView] = useState<MenuView>('dedication');

  const handleDedicationContinue = () => {
    // Tenta entrar em tela cheia no mobile/desktop
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Erro ao tentar ativar tela cheia: ${err.message}`);
      });
    }
    setView('interaction');
  };

  const handleInitialInteraction = () => {
    playOnInteraction();
    setView('menu');
  };

  const renderContent = () => {
    switch(view) {
        case 'dedication':
            return (
                <div className="animate-fade-in text-center p-8 max-w-lg mx-auto flex flex-col items-center">
                    <p className="text-2xl italic text-red-200 dedication-text font-cinzel">
                        Para <span className="text-red-600">Jenipher</span>.
                    </p>
                    <p className="text-xl italic text-stone-400 mt-6 leading-relaxed">
                        "Se minha alma for o preço para ouvir sua melodia uma última vez, eu pagarei com um sorriso de ossos."
                    </p>
                    <button
                        onClick={handleDedicationContinue}
                        className="mt-12 text-red-900 italic transition-all duration-700 animate-pulse text-xl btn-despertar hover:text-red-500"
                    >
                        Abrir o Caixão das Memórias...
                    </button>
                </div>
            );
        case 'interaction':
             return (
                <div className="animate-fade-in text-center p-8">
                    <p className="text-2xl text-stone-500 italic mb-8 max-w-md">
                        "O violino clama por sangue. Você está pronto para ser a música dela?"
                    </p>
                    <MenuButton onClick={handleInitialInteraction}>
                        Aceitar a Melodia
                    </MenuButton>
                </div>
             );
        case 'menu':
            return (
                 <div className="animate-fade-in w-full flex flex-col items-center ornate-box border-red-900/30">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-cinzel text-red-700 mb-8 tracking-[0.3em] text-center" style={{ textShadow: '0 0 15px rgba(255,0,0,0.4)' }}>
                        CANÇÃO DO VAZIO
                    </h1>
                    <div className="flex flex-col items-center mb-8 w-full">
                        <MenuButton onClick={onNewGame}>Nova Partitura</MenuButton>
                        <MenuButton onClick={onContinue} disabled={!hasSave}>Retomar Melodia</MenuButton>
                    </div>

                    <div className="w-full max-w-xs border border-red-900/20 bg-black/50 p-4 mt-4">
                        <h2 className="font-cinzel text-red-900 mb-4 text-sm text-center">Frequência da Maldição</h2>
                        <div className="flex flex-col space-y-2">
                            {musicTracks.map((track) => (
                                <button 
                                    key={track.url} 
                                    onClick={() => selectTrack(track.url)}
                                    className={`text-xs font-cinzel py-2 transition-all ${currentTrack === track.url ? 'text-red-500 bg-red-900/10' : 'text-stone-600 hover:text-red-300'}`}
                                >
                                    {track.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            );
    }
  }

  return (
    <div className="text-center flex flex-col items-center justify-center min-h-[70vh]">
        {renderContent()}
    </div>
  );
};
