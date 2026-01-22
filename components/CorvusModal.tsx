
import React from 'react';

interface CorvusModalProps {
  imageUrl: string;
  title?: string;
  subtitle?: string;
  onClose: () => void;
}

const CorvusModal: React.FC<CorvusModalProps> = ({ 
  imageUrl, 
  title = "ELIAN", 
  subtitle = "O Portador do Calamitas", 
  onClose 
}) => {
  return (
    <div
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 animate-fade-in p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative animate-reveal-corvus"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay pointer-events-none"></div>
        <img
          src={imageUrl}
          alt={`Retrato de ${title}`}
          className="max-w-[90vw] max-h-[85vh] object-contain shadow-2xl shadow-red-900/50 border-4 border-red-950"
        />
        <div className="absolute bottom-4 left-0 right-0 text-center bg-black/40 backdrop-blur-sm py-2">
            <p className="font-cinzel text-red-600 text-2xl tracking-widest drop-shadow-md uppercase">{title}</p>
            <p className="text-stone-300 italic text-sm">{subtitle}</p>
        </div>
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 p-2 rounded-full text-stone-300 bg-stone-900 border border-red-900 hover:text-white hover:bg-black transition-colors z-20"
          aria-label="Fechar Retrato"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CorvusModal;
