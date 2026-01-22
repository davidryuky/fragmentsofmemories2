
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState } from '../types';
import { useGameState } from '../hooks/useGameState';
import { story } from '../game/story';
import { useAudio } from '../contexts/AudioContext';
import SanityMeter from './SanityMeter';
import JournalScreen from './JournalScreen';
import CorvusModal from './CorvusModal';

interface GameScreenProps {
  initialGameState: GameState;
  onExit: () => void;
}

interface StoryTextProps {
  paragraphs: string[];
  onFinished: () => void;
  isEnding?: boolean;
}

const parseText = (text: string) => {
  const parts = text.split(/(\{\|.*?\|\})/);
  return parts.map((part, i) => {
    if (part.startsWith('{|') && part.endsWith('|}')) {
      const content = part.slice(2, -2);
      return (
        <span key={i} className="text-red-500 font-bold drop-shadow-[0_0_8px_rgba(255,0,0,0.6)] uppercase tracking-tight">
          {content}
        </span>
      );
    }
    return part;
  });
};

const StoryText: React.FC<StoryTextProps> = ({ paragraphs, onFinished, isEnding = false }) => {
    const animationDuration = 700;
    const delayBetweenParagraphs = 150;

    useEffect(() => {
        const totalAnimationTime = (paragraphs.length - 1) * delayBetweenParagraphs + animationDuration;
        const finishedTimer = setTimeout(() => onFinished(), totalAnimationTime);
        return () => clearTimeout(finishedTimer);
    }, [paragraphs, onFinished]);
    
    return (
        <div>
            {paragraphs.map((p, index) => {
                 const isLastParagraph = index === paragraphs.length - 1;
                 const endingClass = isEnding && isLastParagraph ? 'text-red-600 font-cinzel text-2xl animate-pulse text-center mt-8' : '';

                return (
                    <p 
                      key={index} 
                      className={`mb-4 text-lg md:text-xl leading-relaxed animate-reveal-fragment ${endingClass}`}
                      style={{ animationDelay: `${index * delayBetweenParagraphs}ms` }}
                    >
                        {parseText(p)}
                    </p>
                )
            })}
        </div>
    );
};

const GameScreen: React.FC<GameScreenProps> = ({ initialGameState, onExit }) => {
  const { gameState, makeChoice, saveGame } = useGameState(initialGameState);
  const [showChoices, setShowChoices] = useState(false);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [isCorvusVisible, setIsCorvusVisible] = useState(false);
  const storyAreaRef = useRef<HTMLDivElement>(null);
  const currentNode = story[gameState.currentNodeId];

  useEffect(() => {
    setShowChoices(false);
    const scrollTimer = setTimeout(() => {
      storyAreaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => clearTimeout(scrollTimer);
  }, [gameState.currentNodeId]);
  
  const handleChoice = useCallback((nextId: string) => {
    setTimeout(() => makeChoice(nextId), 150)
  }, [makeChoice]);

  if (!currentNode) return <div>Erro crítico.</div>;

  return (
    <>
      {isJournalOpen && <JournalScreen journal={gameState.journal} inventory={gameState.inventory} onClose={() => setIsJournalOpen(false)} />}
      {isCorvusVisible && (
        <CorvusModal 
            imageUrl="https://younextweb.com/fx/ELIAN.jpg" 
            title="ELIAN"
            subtitle="O Portador do Calamitas"
            onClose={() => setIsCorvusVisible(false)} 
        />
      )}
      <div className="relative w-full ornate-box min-h-[85vh] flex flex-col justify-between animate-fade-in bg-[rgba(10,2,2,0.95)]">
        
        <div ref={storyAreaRef} className="flex-grow pt-8">
          {currentNode.glyph}
          <StoryText 
            key={gameState.currentNodeId} 
            paragraphs={currentNode.text} 
            onFinished={() => setShowChoices(true)}
            isEnding={!!currentNode.isEnding}
          />
        </div>

        <div className={`transition-all duration-1000 min-h-[150px] ${showChoices ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
          {!currentNode.isEnding ? (
            <div className="mt-8 pt-6 border-t border-red-950/50 grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentNode.choices.map((choice, index) => {
                const choiceText = typeof choice.text === 'function' ? choice.text(gameState.inventory) : choice.text;
                
                const hasSingleItem = choice.requiredItem ? gameState.inventory.includes(choice.requiredItem) : true;
                const hasMultipleItems = choice.requiredItems ? choice.requiredItems.every(item => gameState.inventory.includes(item)) : true;
                const isLocked = !hasSingleItem || !hasMultipleItems;

                return (
                    <button
                        key={index}
                        onClick={() => !isLocked && handleChoice(choice.nextId)}
                        className={`btn-choice ${isLocked ? 'opacity-40 cursor-not-allowed grayscale' : ''}`}
                        disabled={isLocked}
                    >
                        {choiceText} 
                        {isLocked && (
                          <span className="text-[10px] text-red-900 block mt-1">
                            (Requer: {choice.requiredItems ? choice.requiredItems.join(', ') : choice.requiredItem})
                          </span>
                        )}
                    </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 pt-6 border-t border-red-950/50 text-center flex flex-col items-center justify-center gap-4">
                <button onClick={() => setIsCorvusVisible(true)} className="btn-stone animate-pulse">Encare seu reflexo</button>
            </div>
          )}
        </div>

        <div className={`mt-10 flex justify-between items-center border-t border-red-950/30 pt-4 ${showChoices ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center gap-6">
                <SanityMeter sanity={gameState.sanity} />
                <button onClick={() => setIsJournalOpen(true)} className="relative group">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-stone-500 group-hover:text-red-600 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                       <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                    </svg>
                    {gameState.inventory.length > 0 && <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white">{gameState.inventory.length}</span>}
                </button>
            </div>
            <button onClick={() => {saveGame(); onExit();}} className="text-stone-600 hover:text-stone-300 text-sm font-cinzel uppercase tracking-tighter">Sair do Pesadelo</button>
        </div>
      </div>
    </>
  );
};

export default GameScreen;
