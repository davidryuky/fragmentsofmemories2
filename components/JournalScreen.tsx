
import React, { useState } from 'react';
import { Journal, JournalEntry, JournalCategory } from '../types';

type TabType = 'mysteries' | 'characters' | 'places' | 'inventory';

const JournalScreen: React.FC<{ journal: Journal; inventory: string[]; onClose: () => void }> = ({ journal, inventory, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('mysteries');

  const tabs = [
    { id: 'mysteries', name: 'Mistérios' },
    { id: 'characters', name: 'Personagens' },
    { id: 'places', name: 'Lugares' },
    { id: 'inventory', name: 'Inventário' },
  ];

  // Agrupamento de categorias para as abas da UI
  const getEntriesForTab = (tab: TabType): JournalEntry[] => {
    switch (tab) {
      case 'mysteries':
        return [...journal.mysteries, ...journal.revelations, ...journal.progress, ...journal.fragments];
      case 'characters':
        return [...journal.characters, ...journal.enemies];
      case 'places':
        return [...journal.places, ...journal.locations];
      default:
        return [];
    }
  };

  const renderEntry = (entry: JournalEntry) => (
    <div key={entry.id} className="border-b border-red-950/20 py-6 last:border-b-0">
        <h3 className="font-cinzel text-xl text-red-900 mb-2">{entry.title}</h3>
        <span className="text-[10px] uppercase tracking-widest text-red-800/50 mb-2 block">{entry.category}</span>
        {entry.text.map((p, i) => (
            <p key={i} className="text-stone-800 mb-2 leading-relaxed italic">{p}</p>
        ))}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-[60] p-4" onClick={onClose}>
      <div className="w-full max-w-5xl h-[85vh] bg-stone-100 shadow-2xl flex flex-col md:flex-row relative ornate-box !p-0 overflow-hidden" onClick={(e) => e.stopPropagation()}>
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-red-950 text-white rounded-full hover:bg-red-700 transition-all shadow-xl border border-red-500/30 scale-100 hover:scale-110"
          aria-label="Fechar Diário"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <aside className="w-full md:w-64 bg-stone-200 border-r border-stone-300 p-4 flex flex-col justify-between">
            <div>
              <h2 className="font-cinzel text-2xl text-stone-800 mb-6 text-center border-b border-stone-400 pb-2">O Livro de Elian</h2>
              <nav className="flex flex-col gap-1">
                  {tabs.map(tab => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as TabType)}
                      className={`font-cinzel p-3 text-left transition-all ${activeTab === tab.id ? 'bg-red-950 text-white shadow-lg' : 'text-stone-600 hover:bg-stone-300'}`}
                    >
                      {tab.name}
                    </button>
                  ))}
              </nav>
            </div>
            
            <button 
              onClick={onClose}
              className="mt-4 p-4 font-cinzel text-sm border-t-2 border-stone-400 bg-stone-300 text-stone-800 hover:bg-red-950 hover:text-white transition-all uppercase tracking-widest font-bold"
            >
              RETORNAR
            </button>
        </aside>
        
        <main className="flex-grow p-8 overflow-y-auto parchment bg-[#f4ece1]">
            {activeTab === 'inventory' ? (
                <div className="animate-fade-in">
                    <h2 className="font-cinzel text-3xl text-red-900 mb-8 border-b-2 border-red-950/30">Posses Malditas</h2>
                    {inventory.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {inventory.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 bg-red-900/5 p-4 border border-red-900/10 shadow-sm animate-reveal-fragment">
                                    <div className="w-10 h-10 bg-red-950 flex items-center justify-center text-white font-cinzel text-xl">∮</div>
                                    <span className="font-cinzel text-red-950 text-lg uppercase tracking-widest">{item}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="italic text-stone-500 text-center py-12">Seus bolsos estão vazios. Apenas poeira e o eco de melodias perdidas.</p>
                    )}
                </div>
            ) : (
                <div className="animate-fade-in">
                    <h2 className="font-cinzel text-3xl text-red-900 mb-8 border-b-2 border-red-950/30">{tabs.find(c => c.id === activeTab)?.name}</h2>
                    {getEntriesForTab(activeTab).length > 0 ? (
                        getEntriesForTab(activeTab).map(renderEntry)
                    ) : (
                        <p className="italic text-stone-500 text-center py-12">Nenhuma anotação foi feita sobre este assunto ainda.</p>
                    )}
                </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default JournalScreen;
