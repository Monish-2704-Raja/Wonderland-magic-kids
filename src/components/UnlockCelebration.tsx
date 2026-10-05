import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Adventure } from '../types';
import { WondiMascot } from './WondiMascot';
import { playBadgeFanfare, playSparkleSound, playTapSound } from '../utils/soundEffects';

interface UnlockCelebrationProps {
  adventure: Adventure;
  onClose: () => void;
  onGoToPassport: () => void;
}

export const UnlockCelebration: React.FC<UnlockCelebrationProps> = ({
  adventure,
  onClose,
  onGoToPassport,
}) => {
  useEffect(() => {
    // Play celebratory trumpet fanfare & sparkles
    playBadgeFanfare();

    // Trigger colorful confetti shower
    const count = 200;
    const defaults = {
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#10B981', '#EC4899', '#3B82F6', '#8B5CF6'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-amber-200 via-amber-100 to-amber-50 rounded-3xl sm:rounded-[40px] border-4 sm:border-6 border-amber-400 p-6 sm:p-8 shadow-2xl text-center overflow-hidden">
        {/* Floating Sparkles */}
        <div className="absolute top-4 left-6 text-3xl animate-bounce-slow">✨</div>
        <div className="absolute top-6 right-6 text-3xl animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
          🎉
        </div>
        <div className="absolute bottom-6 left-6 text-2xl animate-float">⭐</div>
        <div className="absolute bottom-6 right-6 text-2xl animate-float" style={{ animationDelay: '0.8s' }}>
          🎈
        </div>

        {/* Mascot Celebrating */}
        <div className="mb-2">
          <WondiMascot
            size="lg"
            mood="celebrating"
            outfit="safari"
            speechText="YAY! YOUR GROWN-UP SAID YES! 🎉"
          />
        </div>

        <h2 className="font-fun text-3xl sm:text-4xl font-extrabold text-amber-950 leading-tight mb-2 tracking-wide">
          ADVENTURE UNLOCKED!
        </h2>
        <p className="font-body text-slate-700 font-bold text-sm sm:text-base mb-6">
          Your real-world adventure is ready!
        </p>

        {/* Collectible Golden Boarding Ticket */}
        <div className="relative bg-white rounded-3xl border-3 border-dashed border-amber-400 p-4 sm:p-5 shadow-lg mb-6 text-left">
          {/* Ticket punch circles */}
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-amber-100 border-r-3 border-amber-400" />
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-amber-100 border-l-3 border-amber-400" />

          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">{adventure.mapIcon}</span>
            <div>
              <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
                Official Adventure Pass
              </span>
              <h4 className="font-fun text-lg font-bold text-slate-900 leading-tight">
                {adventure.title}
              </h4>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 font-semibold pt-2 border-t border-slate-100">
            <span>📍 {adventure.distanceShort}</span>
            <span>⏰ {adventure.durationShort}</span>
            <span className="text-emerald-700 font-bold">APPROVED! ✓</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => {
              playSparkleSound();
              onGoToPassport();
            }}
            className="w-full py-4 px-6 rounded-3xl btn-tactile-yellow text-amber-950 font-fun font-extrabold text-lg sm:text-xl tracking-wide cursor-pointer active:scale-95 shadow-lg"
          >
            🎟️ PUT IN MY PASSPORT!
          </button>

          <button
            onClick={() => {
              playTapSound();
              onClose();
            }}
            className="text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer pt-1"
          >
            Keep Exploring Wonderland
          </button>
        </div>
      </div>
    </div>
  );
};
