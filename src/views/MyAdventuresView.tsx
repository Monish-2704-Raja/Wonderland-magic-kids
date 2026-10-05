import React, { useState } from 'react';
import { ADVENTURES } from '../data/adventures';
import { Adventure } from '../types';
import { WondiMascot } from '../components/WondiMascot';
import { playBadgeFanfare, playSparkleSound, playTapSound } from '../utils/soundEffects';

interface MyAdventuresViewProps {
  likedIds: string[];
  approvedIds: string[];
  completedIds: string[];
  earnedBadgeIds: string[];
  onSelectAdventure: (adventure: Adventure) => void;
  onExploreMore: () => void;
  onOpenGoogleDrive?: () => void;
}

export const MyAdventuresView: React.FC<MyAdventuresViewProps> = ({
  likedIds,
  approvedIds,
  completedIds,
  earnedBadgeIds,
  onSelectAdventure,
  onExploreMore,
  onOpenGoogleDrive,
}) => {
  const [activeTab, setActiveTab] = useState<'approved' | 'liked' | 'badges'>('approved');
  const [selectedBadge, setSelectedBadge] = useState<{
    title: string;
    icon: string;
    description: string;
  } | null>(null);

  const likedAdventures = ADVENTURES.filter(a => likedIds.includes(a.id));
  const approvedAdventures = ADVENTURES.filter(a => approvedIds.includes(a.id));
  const completedAdventures = ADVENTURES.filter(a => completedIds.includes(a.id));

  // Collect all unique badges from completed adventures
  const earnedBadges = ADVENTURES.filter(
    a => completedIds.includes(a.id) || earnedBadgeIds.includes(a.badgeAwarded.id)
  ).map(a => a.badgeAwarded);

  // All possible badges to collect in Wonderland
  const allBadges = ADVENTURES.map(a => a.badgeAwarded).filter(
    (b, idx, arr) => arr.findIndex(item => item.id === b.id) === idx
  );

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 pb-32">
      {/* Passport Header Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-rose-400 to-purple-500 rounded-3xl sm:rounded-[36px] p-5 sm:p-6 text-white shadow-xl mb-6 border-4 border-white/80">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/30 rounded-full text-xs font-bold font-fun mb-1 text-white">
              <span>🌟</span>
              <span>OFFICIAL EXPLORER PASSPORT</span>
            </div>
            <h2 className="font-fun text-3xl sm:text-4xl font-extrabold tracking-tight">
              My Adventures & Badges
            </h2>
            <p className="font-body text-xs sm:text-sm text-amber-100 font-bold mt-1">
              Your saved trips, approved passes, and collected trophies!
            </p>
          </div>

          <WondiMascot
            size="md"
            mood={earnedBadges.length > 0 ? 'celebrating' : 'waving'}
            showSpeech={false}
          />
        </div>
      </div>

      {/* Tabs: Approved Tickets | Liked Adventures | Badges */}
      <div className="grid grid-cols-3 gap-2 p-1.5 bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl border-3 border-amber-300 shadow-md mb-6">
        <button
          onClick={() => {
            playTapSound();
            setActiveTab('approved');
          }}
          className={`py-3 px-2 rounded-xl sm:rounded-2xl font-fun font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            activeTab === 'approved'
              ? 'bg-amber-400 text-amber-950 shadow-md border border-amber-500'
              : 'text-slate-600 hover:bg-amber-50'
          }`}
        >
          <span className="text-xl">🎟️</span>
          <span>APPROVED ({approvedAdventures.length})</span>
        </button>

        <button
          onClick={() => {
            playTapSound();
            setActiveTab('liked');
          }}
          className={`py-3 px-2 rounded-xl sm:rounded-2xl font-fun font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            activeTab === 'liked'
              ? 'bg-rose-400 text-white shadow-md border border-rose-500'
              : 'text-slate-600 hover:bg-rose-50'
          }`}
        >
          <span className="text-xl">❤️</span>
          <span>SAVED ({likedAdventures.length})</span>
        </button>

        <button
          onClick={() => {
            playTapSound();
            setActiveTab('badges');
          }}
          className={`py-3 px-2 rounded-xl sm:rounded-2xl font-fun font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
            activeTab === 'badges'
              ? 'bg-purple-500 text-white shadow-md border border-purple-600'
              : 'text-slate-600 hover:bg-purple-50'
          }`}
        >
          <span className="text-xl">🏆</span>
          <span>BADGES ({earnedBadges.length})</span>
        </button>
      </div>

      {/* TAB 1: APPROVED TICKETS */}
      {activeTab === 'approved' && (
        <div>
          {/* Google Drive Banner */}
          {onOpenGoogleDrive && (
            <div className="mb-4 p-3.5 bg-blue-50/80 border-2 border-blue-200 rounded-2xl flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">📁</span>
                <div>
                  <span className="font-fun font-bold text-xs sm:text-sm text-blue-950 block">
                    Google Drive Adventure Archive
                  </span>
                  <span className="text-[11px] text-blue-700 font-body">
                    Save passes & memories directly to your family Google Drive!
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  playTapSound();
                  onOpenGoogleDrive();
                }}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-fun font-bold text-xs cursor-pointer whitespace-nowrap shadow-xs"
              >
                Sync with Drive ↗
              </button>
            </div>
          )}

          {approvedAdventures.length === 0 ? (
            <div className="bg-white/90 rounded-3xl border-3 border-amber-200 p-8 text-center shadow-md">
              <div className="text-5xl mb-3 animate-float">🎟️</div>
              <h3 className="font-fun text-2xl font-bold text-slate-800 mb-1">
                No approved tickets yet!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-body mb-6 max-w-sm mx-auto">
                Find an adventure you like and tap <strong>"ASK MY GROWN-UP"</strong> to get a real ticket!
              </p>
              <button
                onClick={onExploreMore}
                className="py-3 px-8 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-bold text-base cursor-pointer"
              >
                🌈 GO FIND AN ADVENTURE!
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {approvedAdventures.map(adv => (
                <div
                  key={adv.id}
                  className="relative bg-white rounded-3xl border-4 border-amber-400 p-4 sm:p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={adv.heroImage}
                      alt={adv.title}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-200 shrink-0"
                    />
                    <div>
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold font-fun mb-1">
                        <span>✓ APPROVED BY GROWN-UP</span>
                      </div>
                      <h4 className="font-fun text-xl font-extrabold text-slate-900 leading-tight">
                        {adv.title}
                      </h4>
                      <p className="text-xs text-slate-600 font-body mt-0.5">
                        📍 {adv.distanceShort} · ⏰ {adv.durationShort}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      playSparkleSound();
                      onSelectAdventure(adv);
                    }}
                    className="w-full sm:w-auto py-3 px-6 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-bold text-sm cursor-pointer whitespace-nowrap"
                  >
                    🌟 VIEW TICKET & ADVENTURE
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {/* TAB 2: LIKED ADVENTURES */}
      {activeTab === 'liked' && (
        <div>
          {likedAdventures.length === 0 ? (
            <div className="bg-white/90 rounded-3xl border-3 border-rose-200 p-8 text-center shadow-md">
              <div className="text-5xl mb-3 animate-float">❤️</div>
              <h3 className="font-fun text-2xl font-bold text-slate-800 mb-1">
                Your heart list is empty!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-body mb-6 max-w-sm mx-auto">
                Tap the heart button on any adventure you'd love to visit!
              </p>
              <button
                onClick={onExploreMore}
                className="py-3 px-8 rounded-2xl btn-tactile-pink text-white font-fun font-bold text-base cursor-pointer"
              >
                🌈 GO EXPLORE
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {likedAdventures.map(adv => (
                <div
                  key={adv.id}
                  onClick={() => {
                    playSparkleSound();
                    onSelectAdventure(adv);
                  }}
                  className="bg-white rounded-3xl border-3 border-rose-300 p-4 shadow-lg cursor-pointer hover:scale-102 transition-transform active:scale-98"
                >
                  <img
                    src={adv.heroImage}
                    alt={adv.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/10] rounded-2xl object-cover mb-3"
                  />
                  <div className="flex items-center justify-between text-xs font-bold text-rose-600 mb-1">
                    <span>{adv.mapIcon} {adv.funBadge}</span>
                    <span>{adv.durationShort}</span>
                  </div>
                  <h4 className="font-fun text-lg font-bold text-slate-900 leading-tight">
                    {adv.title}
                  </h4>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: COLLECTIBLE BADGES */}
      {activeTab === 'badges' && (
        <div className="bg-white/90 rounded-3xl border-4 border-amber-300 p-6 shadow-xl">
          <div className="text-center mb-6">
            <h3 className="font-fun text-2xl font-extrabold text-slate-800">
              Explorer Trophy Case
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-body">
              Visit real-world adventures with your grown-up to earn all badges!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {allBadges.map(badge => {
              const isUnlocked =
                completedIds.length > 0 &&
                ADVENTURES.some(
                  a => completedIds.includes(a.id) && a.badgeAwarded.id === badge.id
                );

              return (
                <button
                  key={badge.id}
                  onClick={() => {
                    if (isUnlocked) {
                      playBadgeFanfare();
                    } else {
                      playTapSound();
                    }
                    setSelectedBadge(badge);
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-3xl border-3 transition-transform active:scale-95 cursor-pointer text-center ${
                    isUnlocked
                      ? 'bg-gradient-to-b from-amber-100 to-amber-200 border-amber-400 shadow-md hover:scale-105'
                      : 'bg-slate-100 border-slate-200 opacity-60 hover:opacity-80'
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl mb-2 ${
                      isUnlocked
                        ? 'bg-white shadow-inner animate-wiggle'
                        : 'grayscale filter bg-slate-200'
                    }`}
                  >
                    {badge.icon}
                  </div>
                  <h5 className="font-fun font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                    {badge.title}
                  </h5>
                  <span
                    className={`text-[10px] font-bold mt-1 uppercase ${
                      isUnlocked ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {isUnlocked ? '★ EARNED!' : 'LOCKED'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Badge Showcase Popup */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-sm bg-white rounded-3xl border-4 border-amber-300 p-6 text-center shadow-2xl">
            <div className="w-24 h-24 rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center text-5xl mx-auto mb-3 animate-bounce">
              {selectedBadge.icon}
            </div>
            <h4 className="font-fun text-2xl font-extrabold text-slate-900 mb-1">
              {selectedBadge.title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 font-body mb-6">
              {selectedBadge.description}
            </p>
            <button
              onClick={() => setSelectedBadge(null)}
              className="py-3 px-8 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-bold text-sm cursor-pointer"
            >
              AWESOME!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
