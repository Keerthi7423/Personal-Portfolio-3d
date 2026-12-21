import { useEffect, useState } from 'react';
import TitleCorridorScene from '../intro/TitleCorridorScene';

const IntroScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState('title'); // 'title' | 'split'

  const finish = () => {
    sessionStorage.setItem('kkv_intro_played', 'true');
    onComplete();
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
    }
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <style>{`
        @keyframes doorLeft  { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }
        @keyframes doorRight { 0% { transform: translateX(0); } 100% { transform: translateX(100%); } }
        @keyframes seamGlow  { 0% { opacity: 1; transform: scaleY(0.2); } 40% { opacity: 1; transform: scaleY(1); } 100% { opacity: 0; transform: scaleY(1); } }
      `}</style>

      <button
        type="button"
        onClick={finish}
        className="absolute top-6 right-6 z-30 px-3.5 py-1.5 rounded-lg bg-bg-card/90 border border-border/60 text-xs text-text-secondary hover:text-emerald hover:border-emerald/50 transition-colors cursor-pointer"
      >
        Skip Intro →
      </button>

      {phase === 'title' ? (
        <div className="absolute inset-0 bg-bg-primary">
          <TitleCorridorScene onComplete={() => setPhase('split')} />
        </div>
      ) : (
        <>
          {/* Left Steel Vault Door */}
          <div
            className="absolute inset-y-0 left-0 w-1/2 bg-bg-primary border-r border-gold/60"
            style={{ animation: 'doorLeft 1.1s cubic-bezier(0.77, 0, 0.175, 1) forwards' }}
          />
          {/* Right Steel Vault Door */}
          <div
            onAnimationEnd={finish}
            className="absolute inset-y-0 right-0 w-1/2 bg-bg-primary border-l border-gold/60"
            style={{ animation: 'doorRight 1.1s cubic-bezier(0.77, 0, 0.175, 1) forwards' }}
          />
          {/* Center Emerald/Gold Seam */}
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-emerald shadow-[0_0_20px_#2EFF8B] pointer-events-none"
            style={{ animation: 'seamGlow 1.1s ease-out forwards' }}
          />
        </>
      )}
    </div>
  );
};

export default IntroScreen;
