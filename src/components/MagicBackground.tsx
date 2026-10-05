import React, { useState } from 'react';
import { playSparkleSound } from '../utils/soundEffects';

interface MagicBackgroundProps {
  variant?: 'day' | 'sunset' | 'starry';
  children?: React.ReactNode;
}

export const MagicBackground: React.FC<MagicBackgroundProps> = ({
  variant = 'day',
  children,
}) => {
  const [butterflyBurst, setButterflyBurst] = useState(false);

  const handleButterflyClick = () => {
    playSparkleSound();
    setButterflyBurst(true);
    setTimeout(() => setButterflyBurst(false), 1200);
  };

  const bgGradient =
    variant === 'sunset'
      ? 'from-amber-200 via-rose-200 to-indigo-300'
      : variant === 'starry'
      ? 'from-indigo-900 via-purple-900 to-slate-900'
      : 'from-sky-200 via-amber-100 to-emerald-100';

  return (
    <div className={`relative min-h-screen w-full bg-gradient-to-b ${bgGradient} overflow-x-hidden`}>
      {/* Decorative Cartoon Nature Scene (Fixed in background) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Sun / Glow */}
        <div className="absolute top-6 right-8 w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-yellow-300/40 blur-2xl animate-pulse-glow" />
        <div className="absolute top-10 right-12 w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-amber-300 border-4 border-amber-200 shadow-lg shadow-amber-300/50 flex items-center justify-center animate-spin" style={{ animationDuration: '40s' }}>
          {/* Smiling face on sun */}
          <div className="relative w-12 h-12">
            <span className="absolute top-2 left-1.5 w-2 h-2 rounded-full bg-amber-900" />
            <span className="absolute top-2 right-1.5 w-2 h-2 rounded-full bg-amber-900" />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-3 border-b-3 border-amber-900 rounded-b-full" />
          </div>
        </div>

        {/* Floating Clouds */}
        <div className="absolute top-16 -left-12 sm:left-10 w-44 h-16 bg-white/80 rounded-full blur-[0.5px] shadow-sm animate-float" style={{ animationDuration: '6s' }}>
          <div className="absolute -top-6 left-6 w-20 h-20 bg-white/80 rounded-full" />
          <div className="absolute -top-3 left-18 w-16 h-16 bg-white/80 rounded-full" />
        </div>

        <div className="absolute top-32 right-1/4 w-36 h-14 bg-white/70 rounded-full blur-[0.5px] shadow-sm animate-float" style={{ animationDuration: '8s', animationDelay: '1s' }}>
          <div className="absolute -top-5 left-5 w-16 h-16 bg-white/70 rounded-full" />
        </div>

        {/* Rainbow Arc */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[360px] opacity-35 sm:opacity-45 pointer-events-none">
          <svg viewBox="0 0 400 200" className="w-full h-full">
            <ellipse cx="200" cy="200" rx="190" ry="170" fill="none" stroke="#EF4444" strokeWidth="6" />
            <ellipse cx="200" cy="200" rx="184" ry="164" fill="none" stroke="#F97316" strokeWidth="6" />
            <ellipse cx="200" cy="200" rx="178" ry="158" fill="none" stroke="#FBBF24" strokeWidth="6" />
            <ellipse cx="200" cy="200" rx="172" ry="152" fill="none" stroke="#10B981" strokeWidth="6" />
            <ellipse cx="200" cy="200" rx="166" ry="146" fill="none" stroke="#3B82F6" strokeWidth="6" />
            <ellipse cx="200" cy="200" rx="160" ry="140" fill="none" stroke="#8B5CF6" strokeWidth="6" />
          </svg>
        </div>

        {/* Hot Air Balloon */}
        <div className="absolute top-44 left-6 sm:left-24 animate-float" style={{ animationDuration: '5s' }}>
          <span className="text-3xl filter drop-shadow-md">🎈</span>
        </div>

        {/* Little Floating Stars */}
        <div className="absolute top-28 left-1/3 animate-bounce-slow text-yellow-400 text-lg opacity-80">⭐</div>
        <div className="absolute top-48 right-12 animate-bounce-slow text-yellow-400 text-xl opacity-80" style={{ animationDelay: '0.8s' }}>✨</div>
        <div className="absolute top-72 left-8 animate-bounce-slow text-pink-400 text-base opacity-70" style={{ animationDelay: '1.4s' }}>🌟</div>

        {/* Rolling Cartoon Hills at Bottom */}
        <div className="absolute -bottom-10 left-0 right-0 h-44 sm:h-56 pointer-events-none">
          {/* Back Teal Hill */}
          <div className="absolute -bottom-16 -left-20 w-[600px] h-[300px] bg-teal-200/50 rounded-full" />
          {/* Middle Emerald Hill */}
          <div className="absolute -bottom-12 -right-20 w-[700px] h-[320px] bg-emerald-300/40 rounded-full" />
          {/* Little distant Castle */}
          <div className="absolute bottom-28 right-16 sm:right-32 text-4xl opacity-75">🏰</div>
          {/* Little green trees */}
          <div className="absolute bottom-20 left-12 text-3xl">🌳</div>
          <div className="absolute bottom-24 left-24 text-2xl">🌲</div>
          <div className="absolute bottom-20 right-28 text-3xl">🌳</div>
          {/* Front Green Meadow */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-emerald-300/60 to-transparent" />
        </div>
      </div>

      {/* Interactive Floating Butterfly */}
      <button
        type="button"
        onClick={handleButterflyClick}
        aria-label="Tap the magical butterfly"
        className={`fixed top-24 right-6 sm:right-28 z-20 cursor-pointer pointer-events-auto p-3 transition-transform ${
          butterflyBurst ? 'scale-150 rotate-45' : 'hover:scale-125 animate-float'
        }`}
        style={{ animationDuration: '3.8s' }}
        title="Tap the magical butterfly!"
      >
        <span className="text-3xl filter drop-shadow-md select-none">🦋</span>
        {butterflyBurst && (
          <span className="absolute -top-2 -right-2 text-yellow-400 text-xs font-bold animate-ping">
            ✨
          </span>
        )}
      </button>

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
