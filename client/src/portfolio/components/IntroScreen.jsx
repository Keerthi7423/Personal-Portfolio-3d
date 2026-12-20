import { useEffect } from 'react';
import TitleCorridorScene from '../intro/TitleCorridorScene';

const IntroScreen = ({ onComplete }) => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
    }
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('kkv_intro_played', 'true');
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 bg-bg-primary overflow-hidden">
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 z-20 px-3.5 py-1.5 rounded-lg bg-bg-card/90 border border-border/60 text-xs text-text-secondary hover:text-emerald hover:border-emerald/50 transition-colors cursor-pointer"
      >
        Skip Intro →
      </button>

      <TitleCorridorScene
        onComplete={() => {
          sessionStorage.setItem('kkv_intro_played', 'true');
          onComplete();
        }}
      />
    </div>
  );
};

export default IntroScreen;
