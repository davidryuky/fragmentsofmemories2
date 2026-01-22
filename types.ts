
import React from 'react';

export interface Choice {
  text: string | ((inventory: string[]) => string); // Permite texto estático ou dinâmico
  nextId: string;
  requiredItem?: string; // Item necessário para liberar a escolha
  requiredItems?: string[]; // Suporte para múltiplos itens necessários
}

export type JournalCategory = 'characters' | 'places' | 'mysteries' | 'fragments' | 'revelations' | 'items' | 'enemies' | 'progress' | 'locations';

export interface JournalEntry {
  id: string;
  title: string;
  category: JournalCategory;
  text: string[];
  glyph?: React.ReactNode;
}

export interface Journal {
  characters: JournalEntry[];
  places: JournalEntry[];
  mysteries: JournalEntry[];
  fragments: JournalEntry[];
  revelations: JournalEntry[];
  items: JournalEntry[];
  enemies: JournalEntry[];
  progress: JournalEntry[];
  locations: JournalEntry[];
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
    revelations: [],
    items: [],
    enemies: [],
    progress: [],
    locations: [],
  },
  inventory: [],
};
