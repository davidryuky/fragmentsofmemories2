
import { useState, useEffect, useCallback } from 'react';
import { GameState, JournalEntry } from '../types';
import { SAVE_GAME_KEY } from '../constants';
import { story } from '../game/story';

export const useGameState = (initialState: GameState) => {
  const [gameState, setGameState] = useState<GameState>(initialState);

  useEffect(() => {
    saveGame();
  }, [gameState]);

  const makeChoice = useCallback((nextNodeId: string) => {
    setGameState((prevState) => {
        const nextNode = story[nextNodeId];
        if (!nextNode) return prevState;

        const sanityChange = nextNode.sanityChange || 0;
        const newSanity = Math.max(0, Math.min(100, prevState.sanity + sanityChange));

        // Journal update
        const newJournal = { ...prevState.journal };
        const entry = nextNode.journalEntry;
        if (entry) {
            const categoryEntries = newJournal[entry.category];
            if (!categoryEntries.some((e: JournalEntry) => e.id === entry.id)) {
                newJournal[entry.category] = [...categoryEntries, entry];
            }
        }

        // Inventory update
        let newInventory = [...prevState.inventory];
        if (nextNode.addItem && !newInventory.includes(nextNode.addItem)) {
            newInventory.push(nextNode.addItem);
        }

        return {
          currentNodeId: nextNodeId,
          sanity: newSanity,
          journal: newJournal,
          inventory: newInventory,
        };
    });
  }, []);

  const saveGame = useCallback(() => {
    try {
      const serializedState = JSON.stringify(gameState);
      localStorage.setItem(SAVE_GAME_KEY, serializedState);
    } catch (error) {
      console.error("Could not save game state", error);
    }
  }, [gameState]);

  return { gameState, makeChoice, saveGame };
};
