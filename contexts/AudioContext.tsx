
import React, { createContext, useContext, useState, useRef, useEffect, useCallback, ReactNode } from 'react';

const AUDIO_SETTINGS_KEY = 'fragmentosDeMemoriasAudioSettings';

export const musicTracks = [
  { name: 'Fragments of Calamitas', url: 'https://younextweb.com/fx/Fragments-of-Calamitas.mp3' },
  { name: 'Fragments of Emptiness', url: 'https://younextweb.com/fx/Fragments-of-Emptiness.mp3' },
  { name: 'Fragments of Bones', url: 'https://younextweb.com/fx/Fragments-of-Bones.mp3' },
  { name: 'Fragments of Silence', url: 'https://younextweb.com/fx/Fragments-of-Silence.mp3' },
  { name: 'Fragments of Memories', url: 'https://younextweb.com/fx/Fragments-of-Memories.mp3' },
  { name: 'Fragments of the Hell', url: 'https://younextweb.com/fx/Fragments-of-the-Hell.mp3' },
  { name: 'Fragments of the Past', url: 'https://younextweb.com/fx/Fragments-of-the-Past.mp3' },
  { name: 'Fragments of Moon', url: 'https://younextweb.com/fx/Fragments%20of%20Moon.mp3' },
  { name: 'Fragments of Dark', url: 'https://younextweb.com/fx/Fragments-of-Dark.mp3' },
];

const defaultTrackUrl = musicTracks[0].url;

interface AudioSettings {
  trackUrl: string;
  isMuted: boolean;
}

interface AudioContextType {
  selectTrack: (url: string) => void;
  toggleMute: () => void;
  isMuted: boolean;
  currentTrack: string;
  playOnInteraction: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

interface AudioProviderProps {
    children: ReactNode;
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [settings, setSettings] = useState<AudioSettings>(() => {
    try {
      const savedSettings = localStorage.getItem(AUDIO_SETTINGS_KEY);
      if (savedSettings) {
        return JSON.parse(savedSettings);
      }
    } catch (error) {
      console.error("Could not load audio settings", error);
    }
    return { trackUrl: defaultTrackUrl, isMuted: false };
  });
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (audioRef.current) {
        if (audioRef.current.src !== settings.trackUrl) {
            audioRef.current.src = settings.trackUrl;
            // if it has already interacted, we want to play the new track right away
            if(hasInteracted){
                 audioRef.current.play().catch(error => console.error("Audio play failed:", error));
            }
        }
        audioRef.current.muted = settings.isMuted;
        if (hasInteracted && audioRef.current.paused) {
          audioRef.current.play().catch(error => console.error("Audio play failed:", error));
        }
    }
  }, [settings, hasInteracted]);

  const selectTrack = useCallback((url: string) => {
    setSettings(prev => ({ ...prev, trackUrl: url }));
  }, []);

  const toggleMute = useCallback(() => {
    setSettings(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }, []);

  const playOnInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      // The useEffect hook will now attempt to play the audio
    }
  }, [hasInteracted]);
  
  const value = {
    selectTrack,
    toggleMute,
    isMuted: settings.isMuted,
    currentTrack: settings.trackUrl,
    playOnInteraction
  };

  return (
    <AudioContext.Provider value={value}>
      <audio ref={audioRef} loop playsInline />
      {children}
    </AudioContext.Provider>
  );
};
