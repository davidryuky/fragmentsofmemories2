
import React from 'react';

const GlyphWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-24 h-24 mx-auto mb-8 text-red-900 drop-shadow-[0_0_10px_rgba(255,0,0,0.5)] animate-fade-in">
    {children}
  </div>
);

export const ViolinGlyph: React.FC = () => (
  <GlyphWrapper>
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M40 20 C40 10 60 10 60 20 L60 80 C60 90 40 90 40 80 Z" />
      <path d="M30 30 C20 40 20 60 30 70 M70 30 C80 40 80 60 70 70" />
      <path d="M50 20 V80" strokeWidth="0.5" />
      <path d="M45 40 L55 40 M45 60 L55 60" />
      <path d="M85 10 L15 90" stroke="rgba(255,255,255,0.2)" />
    </svg>
  </GlyphWrapper>
);

export const NoteGlyph: React.FC = () => (
  <GlyphWrapper>
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" className="music-note">
      <circle cx="35" cy="75" r="10" fill="currentColor" />
      <path d="M45 75 V25 L75 35 V85" />
      <circle cx="65" cy="85" r="10" fill="currentColor" />
      <path d="M45 45 L75 55" />
    </svg>
  </GlyphWrapper>
);

export const GhostGlyph: React.FC = () => (
  <GlyphWrapper>
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M50 15 C30 15 20 40 20 60 C20 80 30 85 50 85 C70 85 80 80 80 60 C80 40 70 15 50 15Z" strokeDasharray="4 4" />
      <circle cx="40" cy="45" r="3" fill="currentColor" />
      <circle cx="60" cy="45" r="3" fill="currentColor" />
      <path d="M30 70 Q50 80 70 70" strokeDasharray="2 2" />
    </svg>
  </GlyphWrapper>
);

export const VoidGlyph: React.FC = () => (
  <GlyphWrapper>
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="50" cy="50" r="40" strokeDasharray="1 5" />
      <circle cx="50" cy="50" r="20" stroke="red" />
      <path d="M50 50 L90 90 M50 50 L10 10 M50 50 L90 10 M50 50 L10 90" opacity="0.3" />
    </svg>
  </GlyphWrapper>
);

export const BloodGlyph: React.FC = () => (
  <GlyphWrapper>
    <svg viewBox="0 0 100 100" fill="currentColor">
      <path d="M50 10 Q70 40 70 65 A20 20 0 1 1 30 65 Q30 40 50 10" />
    </svg>
  </GlyphWrapper>
);

export const HeartGlyph: React.FC = () => (
  <GlyphWrapper>
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M50 80 L45 75 C25 55 15 45 15 30 A15 15 0 0 1 45 15 L50 20 L55 15 A15 15 0 0 1 85 30 C85 45 75 55 55 75 Z" />
    </svg>
  </GlyphWrapper>
);
