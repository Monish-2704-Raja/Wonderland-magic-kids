import React from 'react';
import { WondiMascot } from '../components/WondiMascot';
import { playSparkleSound, playSuccessChime } from '../utils/soundEffects';

interface WelcomeViewProps {
  onEnter: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({ onEnter }) => {
  const handleStart = () => {
    playSuccessChime();
    playSparkleSound();
    onEnter();
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-8 text-center max-w-xl mx-auto">
      {/* Sparkle Icons */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-3xl animate-bounce">🌈</span>
        <span className="text-2xl animate-float">✨</span>
        <span className="text-3xl animate-bounce" style={{ animationDelay: '0.3s' }}>⭐</span>
      </div>

      {/* Main Title */}
      <h1 className="font-fun text-5xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm mb-2">
        WONDERLAND
      </h1>

      <p className="font-fun text-xl sm:text-2xl font-bold text-amber-900/90 mb-6">
        “Where will we go today?”
      </p>

      {/* Wondi Greeting */}
      <div className="my-4">
        <WondiMascot
          size="hero"
          mood="waving"
          outfit="safari"
          speechText="Hi, Explorer! 👋 I'm Wondi! Come explore the world with me!"
        />
      </div>

      {/* Big Single Call to Action */}
      <div className="w-full max-w-xs sm:max-w-sm mt-6">
        <button
          onClick={handleStart}
          className="w-full py-5 px-8 rounded-3xl btn-tactile-yellow text-amber-950 font-fun font-extrabold text-2xl sm:text-3xl tracking-wider cursor-pointer active:scale-95 shadow-xl animate-pulse-glow"
        >
          🚀 LET'S GO!
        </button>
      </div>

      <p className="text-xs sm:text-sm text-slate-500 font-bold mt-6">
        Made for curious kids aged 5–8 · Tap anywhere to discover!
      </p>
    </div>
  );
};
