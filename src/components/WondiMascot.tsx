import React, { useState, useEffect } from 'react';
import { playTapSound, speakWondi } from '../utils/soundEffects';

export type WondiOutfit = 'safari' | 'ranger' | 'artist' | 'astronaut' | 'chef' | 'knight' | 'superhero' | 'default';
export type WondiMood = 'waving' | 'happy' | 'excited' | 'thinking' | 'pointing' | 'celebrating';

interface WondiMascotProps {
  mood?: WondiMood;
  outfit?: WondiOutfit;
  speechText?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showSpeech?: boolean;
  interactive?: boolean;
  className?: string;
}

export const WondiMascot: React.FC<WondiMascotProps> = ({
  mood = 'happy',
  outfit = 'default',
  speechText,
  size = 'md',
  showSpeech = true,
  interactive = true,
  className = '',
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [isGiggling, setIsGiggling] = useState(false);

  // Natural blinking cycle
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleTap = () => {
    if (!interactive) return;
    setIsGiggling(true);
    playTapSound();
    if (speechText) {
      speakWondi(speechText);
    } else {
      speakWondi("Yay! Let's explore together!");
    }
    setTimeout(() => setIsGiggling(false), 800);
  };

  // Dimensions
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    hero: 'w-48 h-48 md:w-56 md:h-56',
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {/* Speech Bubble */}
      {showSpeech && speechText && (
        <div
          onClick={handleTap}
          className="cursor-pointer group relative mb-2.5 max-w-[280px] sm:max-w-[340px] px-4 py-2.5 bg-white text-slate-900 rounded-2xl sm:rounded-3xl border-3 border-amber-300 shadow-md transform transition-transform group-hover:scale-105 active:scale-95 text-center"
        >
          <div className="font-fun text-sm sm:text-base font-semibold leading-snug text-slate-800">
            {speechText}
          </div>
          <div className="text-[11px] text-amber-600 font-bold mt-1 flex items-center justify-center gap-1">
            <span>🔊</span>
            <span className="underline">Tap me to listen!</span>
          </div>
          {/* Speech bubble pointer */}
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-amber-300"></div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[9px] border-t-white"></div>
        </div>
      )}

      {/* Mascot Graphic */}
      <div
        onClick={handleTap}
        className={`${sizeMap[size]} relative cursor-pointer transition-transform duration-200 ${
          isGiggling ? 'animate-wiggle scale-110' : 'hover:scale-105 active:scale-95'
        }`}
        title="Tap Wondi to hear him!"
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-lg filter overflow-visible"
        >
          {/* Subtle Glow behind Wondi */}
          <circle cx="100" cy="100" r="75" fill="#FEF3C7" opacity="0.6" />

          {/* Explorer Backpack behind */}
          <rect
            x="50"
            y="95"
            width="100"
            height="55"
            rx="18"
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="4"
          />
          <rect
            x="70"
            y="120"
            width="60"
            height="18"
            rx="6"
            fill="#B45309"
          />
          {/* Tiny compass on backpack */}
          <circle cx="100" cy="129" r="6" fill="#FDE047" stroke="#92400E" strokeWidth="2" />

          {/* Cute Round Ears */}
          <g>
            {/* Left Ear */}
            <circle cx="48" cy="65" r="24" fill="#FBBF24" stroke="#D97706" strokeWidth="4" />
            <circle cx="48" cy="65" r="14" fill="#F472B6" />
            {/* Right Ear */}
            <circle cx="152" cy="65" r="24" fill="#FBBF24" stroke="#D97706" strokeWidth="4" />
            <circle cx="152" cy="65" r="14" fill="#F472B6" />
          </g>

          {/* Main Body & Head (Soft rounded golden bear/fox creature) */}
          <ellipse
            cx="100"
            cy="110"
            rx="62"
            ry="58"
            fill="#FBBF24"
            stroke="#D97706"
            strokeWidth="5"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="62" cy="122" rx="10" ry="7" fill="#F472B6" opacity="0.7" />
          <ellipse cx="138" cy="122" rx="10" ry="7" fill="#F472B6" opacity="0.7" />

          {/* Snout */}
          <ellipse
            cx="100"
            cy="118"
            rx="28"
            ry="20"
            fill="#FEF3C7"
            stroke="#F59E0B"
            strokeWidth="2"
          />
          {/* Nose */}
          <ellipse cx="100" cy="112" rx="8" ry="6" fill="#78350F" />
          <ellipse cx="98" cy="110" rx="2.5" ry="1.5" fill="#FFFFFF" />

          {/* Happy Mouth */}
          {mood === 'excited' || mood === 'celebrating' || isGiggling ? (
            <path
              d="M 88 120 Q 100 134 112 120 Z"
              fill="#BE185D"
              stroke="#78350F"
              strokeWidth="2.5"
            />
          ) : mood === 'thinking' ? (
            <path
              d="M 94 124 Q 102 120 108 125"
              fill="none"
              stroke="#78350F"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M 90 120 Q 100 130 110 120"
              fill="none"
              stroke="#78350F"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}

          {/* Big Oversized Eyes */}
          {isBlinking ? (
            /* Closed Blinking Eyes */
            <g stroke="#78350F" strokeWidth="4" strokeLinecap="round">
              <path d="M 68 96 Q 78 102 88 96" fill="none" />
              <path d="M 112 96 Q 122 102 132 96" fill="none" />
            </g>
          ) : (
            /* Open Sparkly Eyes */
            <g>
              {/* Left Eye */}
              <circle cx="78" cy="94" r="14" fill="#1E293B" />
              <circle cx="74" cy="90" r="5" fill="#FFFFFF" />
              <circle cx="82" cy="97" r="2.5" fill="#FFFFFF" />
              {/* Right Eye */}
              <circle cx="122" cy="94" r="14" fill="#1E293B" />
              <circle cx="118" cy="90" r="5" fill="#FFFFFF" />
              <circle cx="126" cy="97" r="2.5" fill="#FFFFFF" />
            </g>
          )}

          {/* Eyebrows */}
          <g stroke="#78350F" strokeWidth="3" strokeLinecap="round">
            <path d="M 70 76 Q 78 72 86 76" fill="none" />
            <path d="M 114 76 Q 122 72 130 76" fill="none" />
          </g>

          {/* Little Front Paws */}
          {mood === 'waving' || mood === 'celebrating' ? (
            <g>
              {/* Waving Right Paw */}
              <g className="origin-[145px_130px] animate-wiggle">
                <circle cx="152" cy="115" r="14" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
                <circle cx="152" cy="115" r="7" fill="#F472B6" />
              </g>
              {/* Left Paw resting */}
              <circle cx="68" cy="145" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
            </g>
          ) : mood === 'pointing' ? (
            <g>
              {/* Pointing Right Paw */}
              <path
                d="M 140 135 L 175 110"
                stroke="#D97706"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx="175" cy="110" r="9" fill="#FBBF24" />
              {/* Left Paw */}
              <circle cx="68" cy="145" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
            </g>
          ) : (
            <g>
              <circle cx="68" cy="145" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
              <circle cx="132" cy="145" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="3" />
            </g>
          )}

          {/* OUTFIT / HAT ACCESSORIES */}
          {/* Default or Safari Explorer Hat */}
          {(outfit === 'default' || outfit === 'safari') && (
            <g>
              {/* Hat brim */}
              <ellipse cx="100" cy="62" rx="48" ry="12" fill="#78350F" />
              {/* Hat top */}
              <path
                d="M 68 60 Q 72 32 100 30 Q 128 32 132 60 Z"
                fill="#92400E"
                stroke="#78350F"
                strokeWidth="3"
              />
              {/* Green adventure hat band */}
              <path
                d="M 70 54 Q 100 58 130 54"
                stroke="#10B981"
                strokeWidth="7"
                fill="none"
              />
              {/* Shiny star badge on hat */}
              <polygon
                points="100,42 103,48 109,49 104,53 106,59 100,56 94,59 96,53 91,49 97,48"
                fill="#FDE047"
              />
            </g>
          )}

          {/* Artist Beret & Palette */}
          {outfit === 'artist' && (
            <g>
              <ellipse cx="96" cy="46" rx="42" ry="20" fill="#EC4899" stroke="#BE185D" strokeWidth="3" />
              <circle cx="96" cy="26" r="5" fill="#EC4899" />
            </g>
          )}

          {/* Astronaut Glass Bubble Helmet */}
          {outfit === 'astronaut' && (
            <g>
              <circle
                cx="100"
                cy="100"
                r="72"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="6"
                opacity="0.85"
              />
              <path
                d="M 50 70 A 65 65 0 0 1 120 40"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          )}

          {/* Chef Hat */}
          {outfit === 'chef' && (
            <g>
              <rect x="75" y="46" width="50" height="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx="80" cy="38" r="16" fill="#FFFFFF" />
              <circle cx="100" cy="30" r="20" fill="#FFFFFF" />
              <circle cx="120" cy="38" r="16" fill="#FFFFFF" />
            </g>
          )}

          {/* Knight Helmet & Crown */}
          {outfit === 'knight' && (
            <g>
              <path
                d="M 70 58 L 74 38 L 86 48 L 100 32 L 114 48 L 126 38 L 130 58 Z"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="3"
              />
              <circle cx="100" cy="44" r="5" fill="#EF4444" />
              <circle cx="86" cy="48" r="3.5" fill="#3B82F6" />
              <circle cx="114" cy="48" r="3.5" fill="#10B981" />
            </g>
          )}

          {/* Ranger Green Cap */}
          {outfit === 'ranger' && (
            <g>
              <ellipse cx="100" cy="62" rx="46" ry="10" fill="#166534" />
              <path
                d="M 72 60 Q 76 36 100 34 Q 124 36 128 60 Z"
                fill="#15803D"
                stroke="#166534"
                strokeWidth="3"
              />
              <circle cx="100" cy="48" r="5" fill="#FDE047" />
            </g>
          )}

          {/* Superhero Mask & Cape */}
          {outfit === 'superhero' && (
            <g>
              <path
                d="M 64 92 Q 100 86 136 92 Q 126 106 100 102 Q 74 106 64 92 Z"
                fill="#EF4444"
                opacity="0.9"
              />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
