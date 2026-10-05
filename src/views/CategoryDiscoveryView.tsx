import React from 'react';
import { CATEGORIES, ADVENTURES } from '../data/adventures';
import { CategoryId, Adventure } from '../types';
import { WondiMascot } from '../components/WondiMascot';
import { playSparkleSound, playTapSound } from '../utils/soundEffects';

interface CategoryDiscoveryViewProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (categoryId: CategoryId | null) => void;
  onSelectAdventure: (adventure: Adventure) => void;
  likedIds: string[];
  onToggleLike: (adventureId: string) => void;
}

export const CategoryDiscoveryView: React.FC<CategoryDiscoveryViewProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectAdventure,
  likedIds,
  onToggleLike,
}) => {
  const currentCategory = CATEGORIES.find(c => c.id === selectedCategory);

  const filteredAdventures = selectedCategory
    ? ADVENTURES.filter(a => a.categoryId === selectedCategory)
    : ADVENTURES;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 pb-28">
      {/* Category Pills Scroller */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
        <button
          onClick={() => {
            playTapSound();
            onSelectCategory(null);
          }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-fun font-bold text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
            selectedCategory === null
              ? 'bg-amber-400 text-amber-950 border-2 border-amber-500 shadow-sm scale-105'
              : 'bg-white/90 text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
          }`}
        >
          <span>🌈</span>
          <span>ALL ADVENTURES</span>
        </button>

        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => {
              playTapSound();
              onSelectCategory(cat.id);
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl font-fun font-bold text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all ${
              selectedCategory === cat.id
                ? 'bg-amber-400 text-amber-950 border-2 border-amber-500 shadow-sm scale-105'
                : 'bg-white/90 text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Wondi Greeting Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/90 backdrop-blur-md rounded-3xl p-4 sm:p-5 border-4 border-amber-300 shadow-lg mb-6">
        <div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block font-fun">
            {currentCategory ? `Exploring: ${currentCategory.name}` : 'All Adventures'}
          </span>
          <h2 className="font-fun text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight">
            Look what I found! 🎉
          </h2>
          <p className="font-body text-xs sm:text-sm text-slate-600 mt-1 font-bold">
            Tap the yellow button to see what we can do!
          </p>
        </div>

        <WondiMascot
          size="md"
          mood="excited"
          outfit={currentCategory?.wondiOutfit || 'safari'}
          speechText="Look at these awesome places! Which one do you like?"
        />
      </div>

      {/* COLLECTIBLE ADVENTURE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAdventures.map(adv => {
          const isLiked = likedIds.includes(adv.id);

          return (
            <div
              key={adv.id}
              className="adventure-card-3d relative bg-white rounded-3xl sm:rounded-[36px] border-4 border-amber-300/80 overflow-hidden flex flex-col justify-between"
            >
              {/* Card Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={adv.heroImage}
                  alt={adv.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />

                {/* Character Sticker / Badge Top Left */}
                <div className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-amber-300 shadow-md flex items-center gap-1.5 font-fun text-xs font-extrabold text-slate-800">
                  <span>{adv.mapIcon}</span>
                  <span>{adv.funBadge}</span>
                </div>

                {/* Favorite Heart Button Top Right */}
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    playTapSound();
                    onToggleLike(adv.id);
                  }}
                  className={`absolute top-3 right-3 w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-transform active:scale-75 cursor-pointer shadow-md ${
                    isLiked
                      ? 'bg-rose-500 border-rose-600 text-white'
                      : 'bg-white/90 border-slate-200 text-slate-400 hover:text-rose-500'
                  }`}
                  aria-label="Add to My Adventures"
                  title="Save to My Adventures"
                >
                  <span className="text-xl">{isLiked ? '❤️' : '🤍'}</span>
                </button>

                {/* Child-friendly bottom overlay indicators */}
                <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] font-bold text-white bg-slate-950/65 backdrop-blur-sm px-3 py-1.5 rounded-xl">
                  <span>⏰ {adv.durationShort}</span>
                  <span>📍 {adv.distanceShort}</span>
                  <span>👧 {adv.ageShort}</span>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-fun text-2xl font-extrabold text-slate-900 leading-tight mb-1">
                    {adv.title}
                  </h3>
                  <p className="font-body text-slate-600 text-sm font-semibold line-clamp-2 mb-4">
                    {adv.childTagline}
                  </p>
                </div>

                {/* 1 OBVIOUS MAIN ACTION: WOW! SHOW ME! */}
                <div>
                  <button
                    onClick={() => {
                      playSparkleSound();
                      onSelectAdventure(adv);
                    }}
                    className="w-full py-4 px-6 rounded-2xl sm:rounded-3xl btn-tactile-yellow text-amber-950 font-fun font-extrabold text-lg uppercase tracking-wider cursor-pointer active:scale-95 shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>🌟</span>
                    <span>WOW! SHOW ME!</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
