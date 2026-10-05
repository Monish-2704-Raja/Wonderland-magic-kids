import React, { useState } from 'react';
import { ScreenView } from '../types';
import { isSoundEnabled, setSoundEnabled, playTapSound } from '../utils/soundEffects';

interface TopBarProps {
  activeScreen: ScreenView;
  onNavigate: (screen: ScreenView) => void;
  onOpenParentGate: () => void;
  onOpenJudgeGuide?: () => void;
  onOpenGoogleDrive?: () => void;
  onBack?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeScreen,
  onNavigate,
  onOpenParentGate,
  onOpenJudgeGuide,
  onOpenGoogleDrive,
  onBack,
}) => {
  const [soundOn, setSoundOn] = useState(isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playTapSound();
  };

  const showBackButton = activeScreen === 'category' || activeScreen === 'detail';

  return (
    <header className="sticky top-0 z-30 w-full px-3 py-2.5 sm:px-6 sm:py-3.5 bg-white/85 backdrop-blur-md border-b-2 border-amber-200/80 shadow-xs flex items-center justify-between">
      {/* Left Slot: Back Button or Brand Logo */}
      <div className="flex items-center gap-2">
        {showBackButton && onBack ? (
          <button
            onClick={() => {
              playTapSound();
              onBack();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 rounded-2xl font-fun font-bold text-sm sm:text-base border-2 border-amber-300 transition-all cursor-pointer min-h-[44px]"
            title="Go back"
          >
            <span className="text-lg">⬅️</span>
            <span>BACK</span>
          </button>
        ) : (
          <button
            onClick={() => {
              playTapSound();
              onNavigate('home');
            }}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">🌈</span>
            <div>
              <span className="font-fun text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-amber-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                WONDERLAND
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Right Slot: Presentation Guide, Google Drive, Sound Toggle & Grown-Up Corner */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Google Drive Button */}
        {onOpenGoogleDrive && (
          <button
            onClick={() => {
              playTapSound();
              onOpenGoogleDrive();
            }}
            className="flex items-center gap-1.5 px-2.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 active:scale-95 rounded-2xl font-body font-bold text-xs border border-blue-200 transition-all cursor-pointer min-h-[44px]"
            title="Google Drive Adventure Archive"
          >
            {/* Google Drive icon */}
            <svg className="w-4 h-4" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
              <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
              <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
              <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
              <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
              <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
              <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
            </svg>
            <span className="hidden md:inline">Google Drive</span>
          </button>
        )}

        {/* Judge / Pitch Presentation Guide Button */}
        {onOpenJudgeGuide && (
          <button
            onClick={() => {
              playTapSound();
              onOpenJudgeGuide();
            }}
            className="flex items-center gap-1 px-2.5 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white hover:from-amber-600 hover:to-rose-600 active:scale-95 rounded-2xl font-body font-bold text-xs border border-amber-400 transition-all cursor-pointer min-h-[44px] shadow-xs"
            title="Judge & Event Presentation Guide"
          >
            <span>🏆</span>
            <span className="hidden md:inline">Pitch & Demo Guide</span>
            <span className="md:hidden">Pitch</span>
          </button>
        )}

        {/* Sound Toggle */}
        <button
          onClick={handleToggleSound}
          className={`flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border-2 transition-transform active:scale-90 cursor-pointer ${
            soundOn
              ? 'bg-amber-100 border-amber-300 text-amber-900 shadow-xs'
              : 'bg-slate-100 border-slate-300 text-slate-400'
          }`}
          title={soundOn ? 'Sound is ON (Tap to mute)' : 'Sound is OFF (Tap to enable)'}
          aria-label="Toggle sound"
        >
          <span className="text-xl sm:text-2xl">{soundOn ? '🔊' : '🔇'}</span>
        </button>

        {/* Grown-Up Corner (Child-proof parent link) */}
        <button
          onClick={() => {
            playTapSound();
            onOpenParentGate();
          }}
          className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 rounded-2xl font-body font-bold text-xs sm:text-sm border-2 border-slate-200/90 transition-all cursor-pointer min-h-[44px]"
          title="Parent & Booking Portal"
        >
          <span className="text-sm">🔒</span>
          <span className="hidden sm:inline">Grown-Up Corner</span>
          <span className="sm:hidden">Parents</span>
        </button>
      </div>
    </header>
  );
};
