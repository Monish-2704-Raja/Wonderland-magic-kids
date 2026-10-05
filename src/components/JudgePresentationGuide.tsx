import React, { useState } from 'react';
import { ScreenView, Adventure } from '../types';
import { ADVENTURES } from '../data/adventures';
import { playSparkleSound, playTapSound } from '../utils/soundEffects';

interface JudgePresentationGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateScreen: (screen: ScreenView) => void;
  onSelectAdventure: (adventure: Adventure) => void;
  onTriggerParentHandoff: (adventure: Adventure) => void;
}

export const JudgePresentationGuide: React.FC<JudgePresentationGuideProps> = ({
  isOpen,
  onClose,
  onNavigateScreen,
  onSelectAdventure,
  onTriggerParentHandoff,
}) => {
  const [activeTab, setActiveTab] = useState<'pitch' | 'shortcuts' | 'ux_principles' | 'qa'>('pitch');

  if (!isOpen) return null;

  const sampleAdv = ADVENTURES[0]; // Butterfly World

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-white/20 rounded-xl text-xl">🏆</span>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-fun leading-tight text-white">
                Wonderland · Event Presentation & Judge Guide
              </h2>
              <p className="text-xs text-amber-100 font-body">
                3–5 Minute Pitch Script, Live Demo Shortcuts & UX Defense
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playTapSound();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white font-bold cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Tab Bar */}
        <div className="grid grid-cols-4 gap-1 p-2 bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-700 font-body">
          <button
            onClick={() => setActiveTab('pitch')}
            className={`py-2 px-1 rounded-xl transition-all cursor-pointer ${
              activeTab === 'pitch' ? 'bg-white shadow-xs text-slate-900' : 'hover:bg-slate-200'
            }`}
          >
            🎤 3-Min Pitch
          </button>
          <button
            onClick={() => setActiveTab('shortcuts')}
            className={`py-2 px-1 rounded-xl transition-all cursor-pointer ${
              activeTab === 'shortcuts' ? 'bg-white shadow-xs text-slate-900' : 'hover:bg-slate-200'
            }`}
          >
            ⚡ Demo Clicks
          </button>
          <button
            onClick={() => setActiveTab('ux_principles')}
            className={`py-2 px-1 rounded-xl transition-all cursor-pointer ${
              activeTab === 'ux_principles' ? 'bg-white shadow-xs text-slate-900' : 'hover:bg-slate-200'
            }`}
          >
            🧠 UX Science
          </button>
          <button
            onClick={() => setActiveTab('qa')}
            className={`py-2 px-1 rounded-xl transition-all cursor-pointer ${
              activeTab === 'qa' ? 'bg-white shadow-xs text-slate-900' : 'hover:bg-slate-200'
            }`}
          >
            🛡️ Judge Q&A
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 overflow-y-auto font-body text-slate-800 text-sm space-y-4">
          {/* TAB 1: 1-2 MIN PITCH */}
          {activeTab === 'pitch' && (
            <div className="space-y-4 leading-relaxed">
              <div className="p-3 bg-amber-100/70 border border-amber-300 rounded-2xl flex items-center justify-between text-xs font-bold text-amber-950">
                <span>⚡ Target Duration: 90–120 Seconds (~220 words)</span>
                <span>Audience: UI/UX Judges</span>
              </div>

              <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl space-y-3 text-slate-800 text-xs sm:text-sm">
                <p>
                  <strong>[0:00 - 0:25 · The Hook]</strong><br />
                  "Judges, current travel apps like TripAdvisor or Airbnb are built strictly for adults: text-dense, filter-heavy, and transactional. When parents plan a weekend outing, a 6-year-old child is completely locked out. We created <strong>Wonderland</strong> — the first <em>child-first</em> local adventure discovery platform designed specifically for kids aged 5 to 8, turning real-world tourism into a playable storybook game."
                </p>

                <p>
                  <strong>[0:25 - 0:50 · World Hub & Wondi]</strong> <em>(Tap 🦁 SEE ANIMALS)</em><br />
                  "Our guide is <strong>Wondi</strong>, an expressive mascot with animated blinking eyes and tap-to-speak voice synthesis for pre-readers. Notice the design discipline: zero cognitive clutter, no confusing dropdowns. Instead, giant cartoon portals and 3D collectible adventure cards with one obvious action: <strong>'WOW! SHOW ME!'</strong>"
                </p>

                <p>
                  <strong>[0:50 - 1:20 · Sensory Journey & Storybook Map]</strong> <em>(Tap Butterfly World)</em><br />
                  "Inside each experience, we eliminate text itineraries in favor of a 5-step <strong>Visual Journey Track</strong> and a <strong>Sensory Guide</strong> — what children will See, Hear, and Touch. Children can also explore our storybook map with an animated flying butterfly guide, or take a 1-tap personality quiz."
                </p>

                <p>
                  <strong>[1:20 - 1:45 · Parent Handoff & Confetti]</strong> <em>(Tap 'ASK MY GROWN-UP' ➔ Approve)</em><br />
                  "Most importantly, children never handle payments. Tapping <strong>'ASK MY GROWN-UP'</strong> triggers a child-proof math gate (`4 + 3 = ?`). Parents review verified safety specs and complete booking. Once approved — <em>(Tap Approve)</em> — confetti explodes, and a golden pass is stamped into the child’s Passport! Wonderland proves that digital design can spark real-world exploration safely. Thank you!"
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: SHORTCUTS */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500 font-semibold">
                Use these 1-click shortcuts during your live presentation to instantly jump to key demo highlights:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    playTapSound();
                    onClose();
                    onNavigateScreen('home');
                  }}
                  className="p-3 bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 rounded-2xl text-left transition-all cursor-pointer"
                >
                  <span className="font-fun font-bold text-amber-950 block text-sm">
                    🌈 1. Home World & Portals
                  </span>
                  <span className="text-[11px] text-slate-600">Show Wondi greeting & cartoon portals</span>
                </button>

                <button
                  onClick={() => {
                    playTapSound();
                    onClose();
                    onSelectAdventure(sampleAdv);
                  }}
                  className="p-3 bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-300 rounded-2xl text-left transition-all cursor-pointer"
                >
                  <span className="font-fun font-bold text-emerald-950 block text-sm">
                    🦋 2. Experience Detail View
                  </span>
                  <span className="text-[11px] text-slate-600">Visual journey & sensory guide breakdown</span>
                </button>

                <button
                  onClick={() => {
                    playTapSound();
                    onClose();
                    onNavigateScreen('map');
                  }}
                  className="p-3 bg-sky-50 hover:bg-sky-100 border-2 border-sky-300 rounded-2xl text-left transition-all cursor-pointer"
                >
                  <span className="font-fun font-bold text-sky-950 block text-sm">
                    🗺️ 3. Storybook Adventure Map
                  </span>
                  <span className="text-[11px] text-slate-600">Interactive landmarks & butterfly guide</span>
                </button>

                <button
                  onClick={() => {
                    playSparkleSound();
                    onClose();
                    onTriggerParentHandoff(sampleAdv);
                  }}
                  className="p-3 bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 rounded-2xl text-left transition-all cursor-pointer"
                >
                  <span className="font-fun font-bold text-rose-950 block text-sm">
                    🔒 4. Grown-Up Gate & Approval
                  </span>
                  <span className="text-[11px] text-slate-600">Show math gate, safety check & confetti</span>
                </button>

                <button
                  onClick={() => {
                    playTapSound();
                    onClose();
                    onNavigateScreen('my_adventures');
                  }}
                  className="p-3 bg-purple-50 hover:bg-purple-100 border-2 border-purple-300 rounded-2xl text-left transition-all cursor-pointer sm:col-span-2"
                >
                  <span className="font-fun font-bold text-purple-950 block text-sm">
                    🎟️ 5. Child Passport & Trophies
                  </span>
                  <span className="text-[11px] text-slate-600">Golden tickets, saved tours & collectible badges</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: UX PRINCIPLES */}
          {activeTab === 'ux_principles' && (
            <div className="space-y-3">
              <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50">
                <h4 className="font-bold text-xs uppercase text-slate-700 mb-1">
                  1. Cognitive Scaffolding for Ages 5–8
                </h4>
                <p className="text-xs text-slate-600">
                  Children in early childhood struggle with textual abstractions. We use multi-modal redundancy: every concept is anchored by color coding, recognizable character silhouettes, and built-in speech narration.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50">
                <h4 className="font-bold text-xs uppercase text-slate-700 mb-1">
                  2. Tactile 3D Ergonomics for Small Hands
                </h4>
                <p className="text-xs text-slate-600">
                  Every button features physical 3D extrusion (`btn-tactile-*`), a satisfying physical compression on tap, and synthesized Web Audio bubble pops. Minimum hitboxes exceed 48px to prevent touch fatigue and mis-taps.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50">
                <h4 className="font-bold text-xs uppercase text-slate-700 mb-1">
                  3. Zero-Pill & Anti-Slop Discipline
                </h4>
                <p className="text-xs text-slate-600">
                  Standard AI designs stack endless rounded pill badges on cards. Wonderland uses unboxed typographic separation, collectible game-card depth, and a strict rule of <strong>one dominant action</strong> per viewport.
                </p>
              </div>

              <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50">
                <h4 className="font-bold text-xs uppercase text-slate-700 mb-1">
                  4. Sensory Inclusivity
                </h4>
                <p className="text-xs text-slate-600">
                  Parents of neurodiverse or sensory-sensitive children can check quiet zones, sound levels, and stroller accessibility before booking, eliminating unpredictable outings.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: JUDGE Q&A */}
          {activeTab === 'qa' && (
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <strong className="text-xs font-bold text-slate-900 block mb-1">
                  "Why not use real Google Maps with pins?"
                </strong>
                <p className="text-xs text-slate-600">
                  "Children under 8 cannot interpret dense street grids or aerial satellite layers. A storybook landscape with clear environmental zones (Castle, Beach, Forest, Space Dome) mirrors how young children spatially map their world."
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <strong className="text-xs font-bold text-slate-900 block mb-1">
                  "How do you prevent children from making purchases?"
                </strong>
                <p className="text-xs text-slate-600">
                  "The child UI contains zero pricing, billing, or card inputs. The 'Ask My Grown-Up' flow hands off to a parental math gate (`4 + 3 = ?`). All commercial checkout is strictly sequestered in the adult layer."
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <strong className="text-xs font-bold text-slate-900 block mb-1">
                  "Why synthesized Web Audio instead of MP3 files?"
                </strong>
                <p className="text-xs text-slate-600">
                  "Synthesizing tones directly in the browser via the Web Audio API guarantees zero network latency, zero broken assets, and instantaneous tactile feedback on any mobile connection."
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>Wonderland UI/UX Pitch Kit</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold cursor-pointer hover:bg-slate-800"
          >
            Back to App
          </button>
        </div>
      </div>
    </div>
  );
};
