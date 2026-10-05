/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ScreenView, CategoryId, Adventure } from './types';
import { ADVENTURES } from './data/adventures';
import { initSoundState, playSuccessChime } from './utils/soundEffects';

// Components
import { MagicBackground } from './components/MagicBackground';
import { TopBar } from './components/TopBar';
import { NavBar } from './components/NavBar';
import { ParentModal } from './components/ParentModal';
import { UnlockCelebration } from './components/UnlockCelebration';
import { JudgePresentationGuide } from './components/JudgePresentationGuide';
import { GoogleDriveSyncModal } from './components/GoogleDriveSyncModal';

// Views
import { WelcomeView } from './views/WelcomeView';
import { HomeWorldView } from './views/HomeWorldView';
import { CategoryDiscoveryView } from './views/CategoryDiscoveryView';
import { AdventureDetailView } from './views/AdventureDetailView';
import { StorybookMap } from './components/StorybookMap';
import { MyAdventuresView } from './views/MyAdventuresView';

export default function App() {
  // Screen state
  const [activeScreen, setActiveScreen] = useState<ScreenView>('welcome');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [activeAdventure, setActiveAdventure] = useState<Adventure | null>(null);

  // Passport & persistence state
  const [likedIds, setLikedIds] = useState<string[]>(['butterfly-world']);
  const [approvedIds, setApprovedIds] = useState<string[]>(['alpaca-baby-safari']);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [earnedBadgeIds, setEarnedBadgeIds] = useState<string[]>(['badge-safari']);

  // Modals
  const [showParentModal, setShowParentModal] = useState<boolean>(false);
  const [showJudgeGuide, setShowJudgeGuide] = useState<boolean>(false);
  const [showGoogleDrive, setShowGoogleDrive] = useState<boolean>(false);
  const [celebrationAdventure, setCelebrationAdventure] = useState<Adventure | null>(null);

  // Initialize state from localStorage
  useEffect(() => {
    initSoundState();
    try {
      const savedLikes = localStorage.getItem('wnd_liked');
      if (savedLikes) setLikedIds(JSON.parse(savedLikes));
      const savedApproved = localStorage.getItem('wnd_approved');
      if (savedApproved) setApprovedIds(JSON.parse(savedApproved));
      const savedCompleted = localStorage.getItem('wnd_completed');
      if (savedCompleted) setCompletedIds(JSON.parse(savedCompleted));
    } catch {
      // Ignore parse errors
    }
  }, []);

  const saveLikes = (ids: string[]) => {
    setLikedIds(ids);
    localStorage.setItem('wnd_liked', JSON.stringify(ids));
  };

  const saveApproved = (ids: string[]) => {
    setApprovedIds(ids);
    localStorage.setItem('wnd_approved', JSON.stringify(ids));
  };

  const saveCompleted = (ids: string[]) => {
    setCompletedIds(ids);
    localStorage.setItem('wnd_completed', JSON.stringify(ids));
  };

  const handleToggleLike = (adventureId: string) => {
    const next = likedIds.includes(adventureId)
      ? likedIds.filter(id => id !== adventureId)
      : [...likedIds, adventureId];
    saveLikes(next);
  };

  const handleSelectCategory = (catId: CategoryId | null) => {
    setSelectedCategory(catId);
    setActiveScreen('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAdventure = (adv: Adventure) => {
    setActiveAdventure(adv);
    setActiveScreen('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskGrownUp = (adv: Adventure) => {
    setActiveAdventure(adv);
    setShowParentModal(true);
  };

  const handleApproveAndBook = (adventureId: string) => {
    const nextApproved = approvedIds.includes(adventureId)
      ? approvedIds
      : [...approvedIds, adventureId];
    saveApproved(nextApproved);

    const adv = ADVENTURES.find(a => a.id === adventureId);
    if (adv) {
      setCelebrationAdventure(adv);
    }
  };

  const handleMarkCompleted = (adventureId: string) => {
    const nextCompleted = completedIds.includes(adventureId)
      ? completedIds
      : [...completedIds, adventureId];
    saveCompleted(nextCompleted);

    const adv = ADVENTURES.find(a => a.id === adventureId);
    if (adv && !earnedBadgeIds.includes(adv.badgeAwarded.id)) {
      setEarnedBadgeIds([...earnedBadgeIds, adv.badgeAwarded.id]);
    }
  };

  const handleBack = () => {
    if (activeScreen === 'detail') {
      setActiveScreen('category');
    } else if (activeScreen === 'category') {
      setActiveScreen('home');
    }
  };

  return (
    <MagicBackground variant={activeScreen === 'welcome' ? 'day' : 'day'}>
      {/* Top Bar for all screens except the initial welcome splash */}
      {activeScreen !== 'welcome' && (
        <TopBar
          activeScreen={activeScreen}
          onNavigate={screen => {
            setActiveScreen(screen);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenParentGate={() => setShowParentModal(true)}
          onOpenJudgeGuide={() => setShowJudgeGuide(true)}
          onOpenGoogleDrive={() => setShowGoogleDrive(true)}
          onBack={handleBack}
        />
      )}

      {/* Main View Router */}
      <main className="min-h-screen">
        {activeScreen === 'welcome' && (
          <WelcomeView onEnter={() => setActiveScreen('home')} />
        )}

        {activeScreen === 'home' && (
          <HomeWorldView
            onSelectCategory={handleSelectCategory}
            onSelectAdventure={handleSelectAdventure}
          />
        )}

        {activeScreen === 'category' && (
          <CategoryDiscoveryView
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectAdventure={handleSelectAdventure}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
          />
        )}

        {activeScreen === 'detail' && activeAdventure && (
          <AdventureDetailView
            adventure={activeAdventure}
            onBack={() => setActiveScreen('category')}
            onAskGrownUp={handleAskGrownUp}
            onToggleLike={handleToggleLike}
            isLiked={likedIds.includes(activeAdventure.id)}
            isApproved={approvedIds.includes(activeAdventure.id)}
            isCompleted={completedIds.includes(activeAdventure.id)}
            onMarkCompleted={handleMarkCompleted}
          />
        )}

        {activeScreen === 'map' && (
          <div className="pb-28">
            <StorybookMap onSelectAdventure={handleSelectAdventure} />
          </div>
        )}

        {activeScreen === 'my_adventures' && (
          <MyAdventuresView
            likedIds={likedIds}
            approvedIds={approvedIds}
            completedIds={completedIds}
            earnedBadgeIds={earnedBadgeIds}
            onSelectAdventure={handleSelectAdventure}
            onExploreMore={() => setActiveScreen('home')}
            onOpenGoogleDrive={() => setShowGoogleDrive(true)}
          />
        )}
      </main>

      {/* Bottom Sticky Tab Navigation for child explorers */}
      {activeScreen !== 'welcome' && (
        <NavBar
          activeScreen={activeScreen}
          onNavigate={screen => {
            setActiveScreen(screen);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          likedCount={likedIds.length}
          approvedCount={approvedIds.length}
        />
      )}

      {/* Parent Modal Gate & Booking Desk */}
      <ParentModal
        isOpen={showParentModal}
        onClose={() => setShowParentModal(false)}
        activeAdventure={activeAdventure}
        onApproveAndBook={handleApproveAndBook}
        approvedIds={approvedIds}
        onOpenGoogleDrive={() => setShowGoogleDrive(true)}
      />

      {/* Google Drive Archive & Memory Sync Modal */}
      <GoogleDriveSyncModal
        isOpen={showGoogleDrive}
        onClose={() => setShowGoogleDrive(false)}
        approvedAdventureIds={approvedIds}
      />

      {/* In-App Judge Presentation Guide */}
      <JudgePresentationGuide
        isOpen={showJudgeGuide}
        onClose={() => setShowJudgeGuide(false)}
        onNavigateScreen={screen => {
          setActiveScreen(screen);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectAdventure={adv => {
          setActiveAdventure(adv);
          setActiveScreen('detail');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onTriggerParentHandoff={adv => {
          setActiveAdventure(adv);
          setShowParentModal(true);
        }}
      />

      {/* Adventure Unlocked Celebration with Confetti */}
      {celebrationAdventure && (
        <UnlockCelebration
          adventure={celebrationAdventure}
          onClose={() => setCelebrationAdventure(null)}
          onGoToPassport={() => {
            setCelebrationAdventure(null);
            setShowParentModal(false);
            setActiveScreen('my_adventures');
          }}
        />
      )}
    </MagicBackground>
  );
}
