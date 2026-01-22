
import React from 'react';

export interface Choice {
  text: string;
  nextId: string;
  requiredItem?: string; // Item necessário para liberar a escolha
}

export interface JournalEntry {
  id: string;
  title: string;
  category: 'characters' | 'places' | 'mysteries' | 'fragments';
  text: string[];
  glyph?: React.ReactNode;
}

export interface Journal {
  characters: JournalEntry[];
  places: JournalEntry[];
  mysteries: JournalEntry[];
  fragments: JournalEntry[];
}

export interface StoryNode {
  id: string;
  text: string[];
  choices: Choice[];
  isEnding?: boolean;
  sanityChange?: number;
  glyph?: React.ReactNode;
  journalEntry?: JournalEntry;
  addItem?: string; // Item adicionado ao chegar neste nó
}

export interface Story {
  [key: string]: StoryNode;
}

export interface GameState {
  currentNodeId: string;
  sanity: number;
  journal: Journal;
  inventory: string[];
}

export const initialGameState: GameState = {
  currentNodeId: 'start',
  sanity: 100,
  journal: {
    characters: [],
    places: [],
    mysteries: [],
    fragments: [],
  },
  inventory: [],
};
