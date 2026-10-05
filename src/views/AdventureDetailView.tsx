import React, { useState } from 'react';
import { Adventure, Category } from '../types';
import { CATEGORIES } from '../data/adventures';
import { WondiMascot } from '../components/WondiMascot';
import { WouldILikeThisModal } from '../components/WouldILikeThisModal';
import { playSparkleSound, playSuccessChime, playTapSound } from '../utils/soundEffects';

interface AdventureDetailViewProps {
  adventure: Adventure;
  onBack: () => void;
  onAskGrownUp: (adventure: Adventure) => void;
  onToggleLike: (adventureId: string) => void;
  isLiked: boolean;
  isApproved: boolean;
  isCompleted: boolean;
  onMarkCompleted: (adventureId: string) => void;
}

export const AdventureDetailView: React.FC<AdventureDetailViewProps> = ({
  adventure,
  onBack,
  onAskGrownUp,
  onToggleLike,
  isLiked,
  isApproved,
  isCompleted,
  onMarkCompleted,
}) => {
  const [showQuizModal, setShowQuizModal] = useState(false);

  const category = CATEGORIES.find(c => c.id === adventure.categoryId) as Category;

  const handleLikeClick = () => {
    playTapSound();
    onToggleLike(adventure.id);
  };

  const handleAskClick = () => {
    playSuccessChime();
    onAskGrownUp(adventure);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 pb-32">
      {/* Top Navigation Row */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <button
          onClick={() => {
            playTapSound();
            onBack();
          }}
          className="flex items-center gap-1.5 px-4 py-2 bg-white/90 hover:bg-amber-100 text-slate-800 rounded-2xl font-fun font-bold text-sm border-2 border-amber-300 shadow-sm transition-transform active:scale-95 cursor-pointer min-h-[44px]"
        >
          <span>⬅️</span>
          <span>ALL ADVENTURES</span>
        </button>

        {/* Favorite Button */}
        <button
          onClick={handleLikeClick}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-fun font-bold text-sm border-2 transition-all cursor-pointer min-h-[44px] ${
            isLiked
              ? 'bg-rose-500 border-rose-600 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-rose-50'
          }`}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <span>{isLiked ? 'I LIKE THIS!' : 'SAVE'}</span>
        </button>
      </div>

      {/* Hero Visual Container */}
      <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full rounded-3xl sm:rounded-[40px] overflow-hidden border-4 border-amber-300 shadow-2xl mb-6">
        <img
          src={adventure.heroImage}
          alt={adventure.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        {/* Soft bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

        {/* Badge in image */}
        <div className="absolute top-4 left-4 px-3.5 py-1.5 bg-white/95 rounded-2xl border-2 border-amber-300 shadow-md font-fun text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
          <span>{adventure.mapIcon}</span>
          <span>{adventure.funBadge}</span>
        </div>

        {/* Title over Hero */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 text-white">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-yellow-300 font-fun font-bold mb-1">
            <span>⏰ {adventure.durationShort}</span>
            <span>·</span>
            <span>📍 {adventure.distanceShort}</span>
            <span>·</span>
            <span>👧 {adventure.ageShort}</span>
          </div>
          <h1 className="font-fun text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
            {adventure.title}
          </h1>
          <p className="font-body text-sm sm:text-base text-amber-100 font-bold mt-1 max-w-2xl line-clamp-2">
            {adventure.childTagline}
          </p>
        </div>
      </div>

      {/* Mascot Guide Speech Bubble Banner */}
      <div className="bg-white/95 rounded-3xl sm:rounded-[36px] border-4 border-amber-300 p-5 sm:p-6 shadow-xl mb-6 flex flex-col sm:flex-row items-center gap-5">
        <WondiMascot
          size="md"
          mood="excited"
          outfit={category?.wondiOutfit || 'safari'}
          speechText={adventure.wondiSpeech}
        />
        <div className="flex-1 text-center sm:text-left">
          <div className="text-xs font-bold text-amber-600 uppercase tracking-wider font-fun mb-1">
            Wondi's Secret Explorer Tip
          </div>
          <p className="font-fun text-lg sm:text-xl font-bold text-slate-800">
            "{adventure.wondiSpeech}"
          </p>

          {/* Mini personality trigger: WOULD I LIKE THIS? */}
          <button
            onClick={() => {
              playSparkleSound();
              setShowQuizModal(true);
            }}
            className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 font-fun font-bold text-xs sm:text-sm text-amber-900 transition-transform active:scale-95 cursor-pointer"
          >
            <span>🤔</span>
            <span>WOULD I LIKE THIS? TAP TO FIND OUT!</span>
          </button>
        </div>
      </div>

      {/* WHAT WILL WE DO? (Visual Step Journey Track) */}
      <div className="bg-white/95 rounded-3xl sm:rounded-[36px] border-4 border-amber-300 p-5 sm:p-6 shadow-xl mb-6">
        <h3 className="font-fun text-2xl sm:text-3xl font-extrabold text-slate-800 mb-1 flex items-center gap-2">
          <span>👣</span>
          <span>WHAT WILL WE DO?</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 font-body mb-5 font-semibold">
          Follow the journey from start to finish!
        </p>

        {/* Visual Journey Steps Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {adventure.visualSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative flex flex-col items-center text-center p-3 rounded-2xl bg-amber-50/80 border-2 border-amber-200"
            >
              {/* Step number badge */}
              <div className="w-6 h-6 rounded-full bg-amber-400 text-amber-950 font-fun font-extrabold text-xs flex items-center justify-center mb-1.5 shadow-xs">
                {idx + 1}
              </div>

              {/* Step Icon */}
              <span className="text-3xl sm:text-4xl my-1 animate-bounce-slow" style={{ animationDelay: `${idx * 0.2}s` }}>
                {step.icon}
              </span>

              {/* Step Title */}
              <h4 className="font-fun text-sm font-bold text-slate-900 mt-1">
                {step.title}
              </h4>
              <p className="font-body text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                {step.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SENSORY CARDS: SEE, HEAR, TOUCH */}
      <div className="bg-white/95 rounded-3xl sm:rounded-[36px] border-4 border-amber-300 p-5 sm:p-6 shadow-xl mb-6">
        <h3 className="font-fun text-xl sm:text-2xl font-extrabold text-slate-800 mb-4 flex items-center gap-2">
          <span>👀</span>
          <span>WHAT WILL YOU SENSE?</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* SEE */}
          <div className="p-4 rounded-2xl bg-sky-50 border-2 border-sky-200">
            <div className="flex items-center gap-2 font-fun font-bold text-sky-900 text-base mb-2">
              <span className="text-2xl">👀</span>
              <span>YOU WILL SEE</span>
            </div>
            <ul className="text-xs text-sky-800 space-y-1 font-semibold">
              {adventure.sensory.see.map((item, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="text-sky-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* HEAR */}
          <div className="p-4 rounded-2xl bg-purple-50 border-2 border-purple-200">
            <div className="flex items-center gap-2 font-fun font-bold text-purple-900 text-base mb-2">
              <span className="text-2xl">👂</span>
              <span>YOU WILL HEAR</span>
            </div>
            <ul className="text-xs text-purple-800 space-y-1 font-semibold">
              {adventure.sensory.hear.map((item, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="text-purple-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* TOUCH / DO */}
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
            <div className="flex items-center gap-2 font-fun font-bold text-emerald-900 text-base mb-2">
              <span className="text-2xl">🖐️</span>
              <span>YOU WILL TOUCH</span>
            </div>
            <ul className="text-xs text-emerald-800 space-y-1 font-semibold">
              {adventure.sensory.doOrTouch.map((item, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="text-emerald-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* OBVIOUS PRIMARY ACTION: ASK GROWN-UP / COLLECT BADGE */}
      <div className="bg-gradient-to-r from-amber-100 via-rose-100 to-indigo-100 rounded-3xl sm:rounded-[36px] border-4 border-amber-300 p-6 shadow-xl text-center">
        {isCompleted ? (
          <div>
            <div className="text-5xl mb-2 animate-bounce">🏆</div>
            <h3 className="font-fun text-2xl sm:text-3xl font-extrabold text-emerald-900 mb-1">
              ADVENTURE COMPLETED!
            </h3>
            <p className="text-sm font-body text-slate-700 font-bold mb-4">
              You earned the "{adventure.badgeAwarded.title}" collectible badge!
            </p>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-2xl border-2 border-emerald-400 font-fun font-bold text-emerald-800">
              <span className="text-2xl">{adventure.badgeAwarded.icon}</span>
              <span>Badge in Your Passport!</span>
            </div>
          </div>
        ) : isApproved ? (
          <div>
            <div className="text-4xl mb-2 animate-bounce">🎟️</div>
            <h3 className="font-fun text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              Your Grown-Up Approved This!
            </h3>
            <p className="text-sm font-body text-slate-700 font-semibold mb-4">
              Have you visited this place? Tap below to collect your badge!
            </p>
            <button
              onClick={() => {
                playSuccessChime();
                onMarkCompleted(adventure.id);
              }}
              className="py-4 px-8 rounded-3xl btn-tactile-green text-white font-fun font-extrabold text-lg sm:text-xl uppercase tracking-wider cursor-pointer active:scale-95 shadow-xl"
            >
              🏆 I WENT HERE! (COLLECT BADGE)
            </button>
          </div>
        ) : (
          <div>
            <div className="text-4xl mb-1 animate-bounce">💌</div>
            <h3 className="font-fun text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              Ready to go on this adventure?
            </h3>
            <p className="text-xs sm:text-sm font-body text-slate-600 font-bold mb-5 max-w-md mx-auto">
              Children don't handle payments. Tap below to send a special request to your grown-up!
            </p>

            <button
              onClick={handleAskClick}
              className="w-full sm:w-auto py-5 px-10 rounded-3xl btn-tactile-pink text-white font-fun font-extrabold text-xl sm:text-2xl uppercase tracking-wider cursor-pointer active:scale-95 shadow-2xl flex items-center justify-center gap-3 mx-auto animate-pulse-glow"
            >
              <span>👨👩👧</span>
              <span>ASK MY GROWN-UP!</span>
            </button>
          </div>
        )}
      </div>

      {/* Would I Like This Modal */}
      <WouldILikeThisModal
        isOpen={showQuizModal}
        onClose={() => setShowQuizModal(false)}
        adventureTitle={adventure.title}
        categoryName={category.name}
        onConfirmLove={handleLikeClick}
      />
    </div>
  );
};
