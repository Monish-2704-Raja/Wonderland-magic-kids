import React, { useState } from 'react';
import { ADVENTURES } from '../data/adventures';
import { Adventure } from '../types';
import { playSparkleSound, playTapSound } from '../utils/soundEffects';
import { WondiMascot } from './WondiMascot';

interface StorybookMapProps {
  onSelectAdventure: (adventure: Adventure) => void;
}

export const StorybookMap: React.FC<StorybookMapProps> = ({ onSelectAdventure }) => {
  const [selectedSpot, setSelectedSpot] = useState<Adventure | null>(null);
  const [butterflyTarget, setButterflyTarget] = useState<number>(0);
  const [butterflyHint, setButterflyHint] = useState<string>('Follow the butterfly to find secrets!');

  const handleFollowButterfly = () => {
    playSparkleSound();
    const nextIdx = (butterflyTarget + 1) % ADVENTURES.length;
    setButterflyTarget(nextIdx);
    const targetAdv = ADVENTURES[nextIdx];
    setSelectedSpot(targetAdv);
    setButterflyHint(`The butterfly found: ${targetAdv.title}!`);
  };

  const currentButterflyAdv = ADVENTURES[butterflyTarget];

  return (
    <div className="relative w-full max-w-4xl mx-auto px-3 py-4 sm:px-6">
      {/* Top Banner with Wondi prompt & Butterfly Guide */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white/90 backdrop-blur-md rounded-3xl p-3 sm:p-4 border-3 border-amber-300 shadow-md mb-4">
        <div className="flex items-center gap-3">
          <WondiMascot size="sm" mood="pointing" showSpeech={false} />
          <div>
            <h2 className="font-fun text-lg sm:text-xl font-extrabold text-slate-800">
              🗺️ Wonderland Storybook Map
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-body">
              Tap any magical place to explore, or follow the guide!
            </p>
          </div>
        </div>

        {/* Big Action Button: Follow Butterfly */}
        <button
          onClick={handleFollowButterfly}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-bold text-sm cursor-pointer whitespace-nowrap active:scale-95"
        >
          <span className="text-xl animate-bounce">🦋</span>
          <span>FOLLOW THE BUTTERFLY!</span>
        </button>
      </div>

      {/* Storybook Map Canvas Container */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-gradient-to-b from-sky-200 via-amber-50 to-emerald-200 rounded-3xl sm:rounded-[40px] border-6 border-amber-400/90 shadow-2xl overflow-hidden p-2">
        {/* Storybook Canvas SVG Decorative World */}
        <svg
          viewBox="0 0 1000 650"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Sunny Bay / Water pond */}
          <path
            d="M 0 450 Q 200 400 350 480 Q 500 550 450 650 L 0 650 Z"
            fill="#7DD3FC"
            opacity="0.8"
          />
          {/* Mini sail boat */}
          <g transform="translate(180, 520)">
            <path d="M 0 10 L 25 10 L 20 20 L 5 20 Z" fill="#D97706" />
            <polygon points="12,10 12,-15 24,10" fill="#FFFFFF" />
            <polygon points="10,10 10,-8 2,10" fill="#EF4444" />
          </g>

          {/* Golden Winding Paths */}
          <path
            d="M 150 400 Q 260 250 500 180 T 800 220 Q 820 450 620 520 T 380 480"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="24"
            strokeLinecap="round"
            strokeDasharray="4 2"
          />
          <path
            d="M 150 400 Q 260 250 500 180 T 800 220 Q 820 450 620 520 T 380 480"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="12 12"
          />

          {/* Toy Train Track Loop */}
          <path
            d="M 100 150 Q 500 40 900 120 Q 950 550 500 600 Q 80 550 100 150"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="6"
            strokeDasharray="10 8"
          />

          {/* Little Toy Train chugging on tracks */}
          <g transform="translate(320, 75)">
            <rect x="0" y="0" width="30" height="18" rx="4" fill="#EF4444" />
            <rect x="22" y="-8" width="8" height="12" rx="2" fill="#1E293B" />
            <circle cx="8" cy="18" r="4" fill="#334155" />
            <circle cx="22" cy="18" r="4" fill="#334155" />
            <text x="35" y="10" fontSize="14">🚂💨</text>
          </g>

          {/* Illustrated Trees & Mountains in background */}
          <polygon points="460,80 500,20 540,80" fill="#93C5FD" opacity="0.6" />
          <polygon points="520,90 570,30 620,90" fill="#BFDBFE" opacity="0.6" />

          {/* Forests clumps */}
          <text x="70" y="240" fontSize="28">🌲🌲</text>
          <text x="350" y="320" fontSize="26">🌳🌳</text>
          <text x="680" y="380" fontSize="28">🌲🌳</text>
          <text x="880" y="440" fontSize="30">🌴🏖️</text>
        </svg>

        {/* Animated Flying Butterfly */}
        <div
          className="absolute z-20 transition-all duration-1000 ease-out pointer-events-none"
          style={{
            left: `${currentButterflyAdv.mapCoords.x}%`,
            top: `${currentButterflyAdv.mapCoords.y - 10}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="relative">
            <span className="text-3xl sm:text-4xl animate-wiggle block filter drop-shadow-lg">
              🦋
            </span>
            <span className="absolute -top-1 -right-1 text-xs text-yellow-500 font-bold animate-ping">
              ✨
            </span>
          </div>
        </div>

        {/* Interactive Landmarks for each Adventure */}
        {ADVENTURES.map(adv => {
          const isSelected = selectedSpot?.id === adv.id;
          const isButterflyTarget = currentButterflyAdv.id === adv.id;

          return (
            <div
              key={adv.id}
              className="absolute z-10 transition-transform"
              style={{
                left: `${adv.mapCoords.x}%`,
                top: `${adv.mapCoords.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setSelectedSpot(adv);
                }}
                className={`group flex flex-col items-center cursor-pointer transition-all active:scale-95 ${
                  isSelected ? 'scale-125 z-30' : 'hover:scale-115'
                }`}
                aria-label={`Explore ${adv.title}`}
              >
                {/* Visual landmark pin button */}
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center border-3 sm:border-4 shadow-lg transition-all ${
                    isButterflyTarget
                      ? 'bg-amber-300 border-amber-500 animate-bounce-slow shadow-amber-400/60'
                      : isSelected
                      ? 'bg-white border-rose-500 ring-4 ring-rose-300'
                      : 'bg-white/95 border-amber-300 shadow-md group-hover:border-amber-400'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl select-none">{adv.mapIcon}</span>
                </div>

                {/* Tactile Name Tag */}
                <div
                  className={`mt-1 px-2 py-0.5 rounded-xl font-fun font-bold text-[11px] sm:text-xs whitespace-nowrap shadow-xs border transition-colors ${
                    isSelected
                      ? 'bg-rose-500 text-white border-rose-600'
                      : 'bg-white/90 text-slate-800 border-amber-200'
                  }`}
                >
                  {adv.mapLandmarkName}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Adventure Popup Preview */}
      {selectedSpot && (
        <div className="mt-4 bg-white rounded-3xl border-4 border-amber-300 p-4 sm:p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border-2 border-amber-200">
              <img
                src={selectedSpot.heroImage}
                alt={selectedSpot.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold mb-0.5">
                <span>{selectedSpot.funBadge}</span>
                <span>·</span>
                <span>{selectedSpot.durationShort}</span>
              </div>
              <h3 className="font-fun text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                {selectedSpot.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-body line-clamp-1">
                {selectedSpot.childTagline}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playSparkleSound();
              onSelectAdventure(selectedSpot);
            }}
            className="w-full sm:w-auto py-3 px-6 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-extrabold text-base tracking-wide whitespace-nowrap cursor-pointer active:scale-95"
          >
            🌟 WOW! SHOW ME!
          </button>
        </div>
      )}
    </div>
  );
};
