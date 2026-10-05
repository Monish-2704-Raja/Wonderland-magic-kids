import React from 'react';
import { ScreenView } from '../types';
import { playTapSound } from '../utils/soundEffects';

interface NavBarProps {
  activeScreen: ScreenView;
  onNavigate: (screen: ScreenView) => void;
  likedCount: number;
  approvedCount: number;
}

export const NavBar: React.FC<NavBarProps> = ({
  activeScreen,
  onNavigate,
  likedCount,
  approvedCount,
}) => {
  const items: { screen: ScreenView; label: string; icon: string; activeColor: string }[] = [
    {
      screen: 'home',
      label: 'WORLD',
      icon: '🌈',
      activeColor: 'bg-amber-400 text-amber-950 border-amber-500 shadow-amber-300/50',
    },
    {
      screen: 'map',
      label: 'MAGIC MAP',
      icon: '🗺️',
      activeColor: 'bg-emerald-400 text-emerald-950 border-emerald-500 shadow-emerald-300/50',
    },
    {
      screen: 'category',
      label: 'ADVENTURES',
      icon: '🎴',
      activeColor: 'bg-sky-400 text-sky-950 border-sky-500 shadow-sky-300/50',
    },
    {
      screen: 'my_adventures',
      label: 'MY PASSPORT',
      icon: '❤️',
      activeColor: 'bg-rose-400 text-rose-950 border-rose-500 shadow-rose-300/50',
    },
  ];

  const handleSelect = (screen: ScreenView) => {
    playTapSound();
    onNavigate(screen);
  };

  const totalPassportItems = likedCount + approvedCount;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t-3 border-amber-200/90 shadow-2xl px-2 py-1.5 sm:px-4 sm:py-2">
      <div className="max-w-xl mx-auto grid grid-cols-4 gap-1.5 sm:gap-3">
        {items.map(item => {
          const isActive =
            activeScreen === item.screen ||
            (item.screen === 'category' && activeScreen === 'detail');

          return (
            <button
              key={item.screen}
              onClick={() => handleSelect(item.screen)}
              className={`relative flex flex-col items-center justify-center py-1.5 sm:py-2 px-1 rounded-2xl sm:rounded-3xl border-2 transition-all cursor-pointer min-h-[58px] ${
                isActive
                  ? `${item.activeColor} border-b-4 scale-105 shadow-md -translate-y-1`
                  : 'bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-amber-50 active:scale-95'
              }`}
            >
              {/* Icon */}
              <span className={`text-2xl sm:text-3xl leading-none ${isActive ? 'animate-bounce-slow' : ''}`}>
                {item.icon}
              </span>

              {/* Label */}
              <span className={`font-fun text-[11px] sm:text-xs font-extrabold tracking-wide mt-0.5 whitespace-nowrap`}>
                {item.label}
              </span>

              {/* Passport Badge Count */}
              {item.screen === 'my_adventures' && totalPassportItems > 0 && (
                <span className="absolute -top-1.5 -right-1 px-1.5 py-0.5 min-w-[20px] bg-rose-500 text-white font-fun font-bold text-[10px] rounded-full border-2 border-white shadow-xs">
                  {totalPassportItems}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
