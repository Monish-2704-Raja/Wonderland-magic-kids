import React, { useState } from 'react';
import { WondiMascot } from './WondiMascot';
import { playSuccessChime, playTapSound } from '../utils/soundEffects';

interface WouldILikeThisModalProps {
  isOpen: boolean;
  onClose: () => void;
  adventureTitle: string;
  categoryName: string;
  onConfirmLove: () => void;
}

export const WouldILikeThisModal: React.FC<WouldILikeThisModalProps> = ({
  isOpen,
  onClose,
  adventureTitle,
  categoryName,
  onConfirmLove,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<'yes' | 'little' | 'nope' | null>(null);

  if (!isOpen) return null;

  const handlePick = (answer: 'yes' | 'little' | 'nope') => {
    setSelectedAnswer(answer);
    if (answer === 'yes') {
      playSuccessChime();
    } else {
      playTapSound();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl sm:rounded-[36px] border-4 border-amber-300 shadow-2xl p-6 sm:p-8 text-center overflow-hidden">
        {/* Background Sparkles */}
        <div className="absolute top-2 left-4 text-2xl animate-float opacity-70">✨</div>
        <div className="absolute top-4 right-4 text-2xl animate-bounce-slow opacity-70">⭐</div>

        {/* Mascot */}
        <div className="mb-4">
          <WondiMascot
            size="md"
            mood={selectedAnswer === 'yes' ? 'celebrating' : selectedAnswer === 'nope' ? 'thinking' : 'happy'}
            speechText={
              selectedAnswer === 'yes'
                ? "HOORAY! 🎉 You are going to have SO much fun!"
                : selectedAnswer === 'little'
                ? "Cool! There are lots of fun gentle things to do!"
                : selectedAnswer === 'nope'
                ? "That's okay! We can explore other fun things!"
                : `Would you like ${adventureTitle}?`
            }
          />
        </div>

        {/* Question */}
        {!selectedAnswer ? (
          <>
            <h3 className="font-fun text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight mb-2">
              Do you like {categoryName.toLowerCase()}?
            </h3>
            <p className="text-slate-600 text-sm font-body mb-6">
              Tap the face that feels like you!
            </p>

            {/* 3 Enormous Tactile Animated Buttons */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
              {/* YES */}
              <button
                onClick={() => handlePick('yes')}
                className="group flex flex-col items-center justify-center p-3 sm:p-4 rounded-3xl bg-emerald-100 hover:bg-emerald-200 border-3 border-emerald-400 border-b-6 active:border-b-3 active:translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-4xl sm:text-5xl group-hover:scale-125 transition-transform">
                  ❤️
                </span>
                <span className="font-fun font-extrabold text-emerald-900 text-base sm:text-lg mt-2">
                  YES!
                </span>
                <span className="text-xs text-emerald-700 font-bold">Love it!</span>
              </button>

              {/* A LITTLE */}
              <button
                onClick={() => handlePick('little')}
                className="group flex flex-col items-center justify-center p-3 sm:p-4 rounded-3xl bg-amber-100 hover:bg-amber-200 border-3 border-amber-400 border-b-6 active:border-b-3 active:translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-4xl sm:text-5xl group-hover:scale-125 transition-transform">
                  🙂
                </span>
                <span className="font-fun font-extrabold text-amber-900 text-base sm:text-lg mt-2">
                  A LITTLE
                </span>
                <span className="text-xs text-amber-700 font-bold">Maybe!</span>
              </button>

              {/* NOPE */}
              <button
                onClick={() => handlePick('nope')}
                className="group flex flex-col items-center justify-center p-3 sm:p-4 rounded-3xl bg-rose-100 hover:bg-rose-200 border-3 border-rose-400 border-b-6 active:border-b-3 active:translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-4xl sm:text-5xl group-hover:scale-125 transition-transform">
                  🙈
                </span>
                <span className="font-fun font-extrabold text-rose-900 text-base sm:text-lg mt-2">
                  NOPE!
                </span>
                <span className="text-xs text-rose-700 font-bold">Not for me</span>
              </button>
            </div>
          </>
        ) : (
          /* Result state */
          <div className="py-2">
            {selectedAnswer === 'yes' || selectedAnswer === 'little' ? (
              <div>
                <div className="text-4xl mb-2 animate-bounce">🌟🌟🌟</div>
                <h4 className="font-fun text-xl font-bold text-slate-800 mb-2">
                  This adventure is a GREAT MATCH for you!
                </h4>
                <button
                  onClick={() => {
                    onConfirmLove();
                    onClose();
                  }}
                  className="w-full py-4 px-6 rounded-3xl btn-tactile-yellow font-fun font-extrabold text-lg text-amber-950 uppercase tracking-wide cursor-pointer mt-4"
                >
                  🚀 LET'S GO EXPLORE!
                </button>
              </div>
            ) : (
              <div>
                <p className="font-fun text-lg text-slate-700 mb-4">
                  No problem! Let's pick another adventure in Wonderland!
                </p>
                <button
                  onClick={onClose}
                  className="w-full py-4 px-6 rounded-3xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-fun font-bold text-base cursor-pointer"
                >
                  LOOK AT OTHER ADVENTURES
                </button>
              </div>
            )}
          </div>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-4 text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
