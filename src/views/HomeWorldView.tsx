import React, { useState } from 'react';
import { CATEGORIES, ADVENTURES } from '../data/adventures';
import { CategoryId, Adventure } from '../types';
import { WondiMascot } from '../components/WondiMascot';
import { playSparkleSound, playTapSound } from '../utils/soundEffects';

interface HomeWorldViewProps {
  onSelectCategory: (categoryId: CategoryId) => void;
  onSelectAdventure: (adventure: Adventure) => void;
}

export const HomeWorldView: React.FC<HomeWorldViewProps> = ({
  onSelectCategory,
  onSelectAdventure,
}) => {
  const [showSearchModal, setShowSearchModal] = useState(false);

  const quickVisualSearches = [
    { label: 'Cuddle Fluffy Animals', icon: '🦙', categoryId: 'animals' as CategoryId },
    { label: 'Paint & Get Messy', icon: '🎨', categoryId: 'art' as CategoryId },
    { label: 'Fly to the Stars', icon: '🚀', categoryId: 'science' as CategoryId },
    { label: 'Eat Sweet Treats', icon: '🧁', categoryId: 'food' as CategoryId },
    { label: 'Bounce in Trees', icon: '🌲', categoryId: 'play' as CategoryId },
    { label: 'Find Castle Keys', icon: '🏰', categoryId: 'places' as CategoryId },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 pb-28">
      {/* Top Explorer Greeting Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/90 backdrop-blur-md rounded-3xl sm:rounded-[36px] p-4 sm:p-6 border-4 border-amber-300 shadow-xl mb-6">
        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold font-fun mb-2">
            <span>✨</span>
            <span>TODAY'S ADVENTURE</span>
          </div>
          <h2 className="font-fun text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight leading-tight">
            Hi, Explorer! 👋
          </h2>
          <p className="font-fun text-xl sm:text-2xl font-bold text-amber-600 mt-0.5">
            Where should we go?
          </p>
        </div>

        {/* Mascot */}
        <WondiMascot
          size="md"
          mood="waving"
          speechText="Tap any big portal to explore!"
        />
      </div>

      {/* Visual Search Bar Button */}
      <div className="mb-6">
        <button
          onClick={() => {
            playTapSound();
            setShowSearchModal(true);
          }}
          className="w-full py-4 px-6 rounded-3xl bg-white/95 hover:bg-amber-50/90 border-3 border-amber-300 shadow-md flex items-center justify-between text-left transition-all active:scale-98 cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl group-hover:scale-125 transition-transform">🔍</span>
            <div>
              <span className="font-fun text-base sm:text-lg font-bold text-slate-700 block">
                Find something fun...
              </span>
              <span className="text-xs text-slate-400 font-body">
                Animals, paint, rockets, sweets, and castles!
              </span>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-fun font-bold text-xs uppercase tracking-wide">
            EXPLORE
          </span>
        </button>
      </div>

      {/* GIANT ANIMATED CARTOON PORTALS */}
      <div className="space-y-3 mb-6">
        <h3 className="font-fun text-xl sm:text-2xl font-extrabold text-slate-800 flex items-center gap-2">
          <span>🌟</span>
          <span>PICK AN ADVENTURE WORLD:</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map(cat => {
            return (
              <div
                key={cat.id}
                onClick={() => {
                  playSparkleSound();
                  onSelectCategory(cat.id);
                }}
                className={`relative overflow-hidden rounded-3xl sm:rounded-[32px] bg-gradient-to-br ${cat.bgGradient} p-5 text-white shadow-xl cursor-pointer group transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 border-4 border-white/60 min-h-[170px] flex flex-col justify-between`}
              >
                {/* Background decorative bubble rings */}
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/20 blur-xs pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-black/10 blur-xs pointer-events-none" />

                {/* Top Row: Icon & Category name */}
                <div className="flex items-start justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-xs flex items-center justify-center text-4xl shadow-inner group-hover:scale-115 group-hover:rotate-6 transition-transform">
                    {cat.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/30 backdrop-blur-xs text-[11px] font-extrabold tracking-wider font-fun uppercase text-white shadow-xs">
                    {cat.name}
                  </span>
                </div>

                {/* Bottom Row: Big Bold Child Callout */}
                <div className="mt-4">
                  <h4 className="font-fun text-2xl font-extrabold tracking-tight text-white leading-tight drop-shadow-md">
                    {cat.childLabel}
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-white/90 font-bold mt-0.5 line-clamp-1">
                    {cat.subLabel}
                  </p>
                </div>

                {/* Obvious Main Action Indicator */}
                <div className="mt-3 flex items-center justify-end">
                  <div className="px-3.5 py-1.5 rounded-xl bg-white text-slate-900 font-fun font-extrabold text-xs shadow-md group-hover:bg-yellow-300 transition-colors flex items-center gap-1">
                    <span>EXPLORE</span>
                    <span className="text-sm">➔</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured Surprise Adventure Highlight */}
      <div className="mt-8 bg-gradient-to-r from-amber-100 via-rose-100 to-indigo-100 rounded-3xl sm:rounded-[36px] border-4 border-amber-300 p-5 sm:p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl animate-bounce">⭐</span>
          <h4 className="font-fun text-xl font-extrabold text-slate-800">
            Wondi's Favorite Pick of the Day!
          </h4>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 border-2 border-amber-200 shadow-md">
          <img
            src={ADVENTURES[0].heroImage}
            alt={ADVENTURES[0].title}
            referrerPolicy="no-referrer"
            className="w-full sm:w-36 h-36 rounded-2xl object-cover"
          />
          <div className="flex-1 text-center sm:text-left">
            <span className="text-xs font-bold text-emerald-700 block mb-1">
              {ADVENTURES[0].funBadge} · {ADVENTURES[0].durationShort}
            </span>
            <h5 className="font-fun text-xl font-bold text-slate-900 leading-tight">
              {ADVENTURES[0].title}
            </h5>
            <p className="text-xs sm:text-sm text-slate-600 font-body mt-1">
              {ADVENTURES[0].childTagline}
            </p>
            <button
              onClick={() => {
                playSparkleSound();
                onSelectAdventure(ADVENTURES[0]);
              }}
              className="mt-3 py-2.5 px-6 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-bold text-sm cursor-pointer"
            >
              🌟 WOW! SHOW ME!
            </button>
          </div>
        </div>
      </div>

      {/* Visual Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-3xl sm:rounded-[36px] border-4 border-amber-300 shadow-2xl p-6 text-center">
            <h3 className="font-fun text-2xl font-bold text-slate-900 mb-2">
              What sounds fun right now?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-4 font-body">
              Tap any picture that looks exciting!
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {quickVisualSearches.map(item => (
                <button
                  key={item.label}
                  onClick={() => {
                    playSparkleSound();
                    setShowSearchModal(false);
                    onSelectCategory(item.categoryId);
                  }}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 active:scale-95 transition-transform cursor-pointer"
                >
                  <span className="text-3xl mb-1">{item.icon}</span>
                  <span className="font-fun text-xs font-bold text-slate-800 text-center">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowSearchModal(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
