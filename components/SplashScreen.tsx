import React, { useState, useEffect } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, 3500);


    return () => {
        clearTimeout(timer);
        clearTimeout(finishTimer);
    }
  }, [onFinish]);

  return (
    <div className={`transition-opacity duration-500 ease-in-out ${visible ? 'opacity-100' : 'opacity-0'} text-center flex flex-col items-center justify-center min-h-[50vh]`}>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-cinzel text-stone-300 mb-4 tracking-widest">
        Fragmentos de Memórias
      </h1>
      <p className="text-stone-500">
        Desenvolvido por @Davi.develop
      </p>
    </div>
  );
};

export default SplashScreen;