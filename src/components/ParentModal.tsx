import React, { useState } from 'react';
import { Adventure } from '../types';
import { playBadgeFanfare, playSuccessChime, playTapSound } from '../utils/soundEffects';

interface ParentModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAdventure?: Adventure | null;
  onApproveAndBook: (adventureId: string) => void;
  approvedIds: string[];
  onOpenGoogleDrive?: () => void;
}

export const ParentModal: React.FC<ParentModalProps> = ({
  isOpen,
  onClose,
  activeAdventure,
  onApproveAndBook,
  approvedIds,
  onOpenGoogleDrive,
}) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathError, setMathError] = useState(false);

  // Booking config state
  const [selectedDate, setSelectedDate] = useState('Saturday');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [childCount, setChildCount] = useState(1);
  const [adultCount, setAdultCount] = useState(1);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!isOpen) return null;

  // Simple math gate: 4 + 3 = 7
  const handleVerifyGate = (e: React.FormEvent) => {
    e.preventDefault();
    if (mathAnswer.trim() === '7') {
      setIsUnlocked(true);
      setMathError(false);
      playSuccessChime();
    } else {
      setMathError(true);
      playTapSound();
    }
  };

  const handleBookNow = () => {
    if (!activeAdventure) return;
    playBadgeFanfare();
    setBookingSuccess(true);
    onApproveAndBook(activeAdventure.id);
  };

  const info = activeAdventure?.parentInfo;
  const isAlreadyApproved = activeAdventure && approvedIds.includes(activeAdventure.id);

  const totalPrice = info
    ? childCount * info.childPrice + adultCount * info.adultPrice
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 bg-slate-800 rounded-lg text-lg">🔒</span>
            <div>
              <h2 className="text-base font-semibold text-white">
                Grown-Up Corner & Booking Desk
              </h2>
              <p className="text-xs text-slate-400">
                Adult controls · Tour safety & ticket confirmation
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playTapSound();
              onClose();
              setIsUnlocked(false);
              setBookingSuccess(false);
            }}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto font-body text-slate-800">
          {!isUnlocked ? (
            /* Parental Gate Screen */
            <div className="text-center py-8 max-w-sm mx-auto">
              <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center mx-auto mb-4 text-2xl">
                🛡️
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">
                Parent Verification Gate
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                To keep Wonderland safe for kids, please answer this quick question to access ticket details and booking:
              </p>

              <form onSubmit={handleVerifyGate} className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-slate-700">
                  <span className="text-sm font-semibold">What is 4 + 3 = ?</span>
                </div>
                <input
                  type="number"
                  value={mathAnswer}
                  onChange={e => setMathAnswer(e.target.value)}
                  placeholder="Enter number"
                  autoFocus
                  className="w-full text-center py-3 text-xl font-bold tracking-wider rounded-xl border-2 border-slate-300 focus:border-amber-500 focus:outline-hidden"
                />
                {mathError && (
                  <p className="text-xs text-rose-600 font-semibold">
                    Oops! Please try again.
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-98 text-white font-semibold text-sm transition-all cursor-pointer"
                >
                  Verify & Unlock Portal
                </button>
              </form>
            </div>
          ) : bookingSuccess ? (
            /* Booking Confirmed celebration for parent */
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-emerald-100 border-4 border-emerald-400 text-4xl flex items-center justify-center mx-auto mb-4 animate-bounce">
                🎟️
              </div>
              <h3 className="font-fun text-2xl font-bold text-emerald-800 mb-1">
                Adventure Approved & Confirmed!
              </h3>
              <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
                A golden admission ticket has been dispatched to your child's Wonderland Passport!
              </p>
              <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-4 max-w-md mx-auto text-left mb-6 space-y-1 text-xs text-emerald-900">
                <p><strong>Tour:</strong> {info?.officialTitle}</p>
                <p><strong>Slot:</strong> {selectedDate} at {selectedTime}</p>
                <p><strong>Party:</strong> {childCount} Child, {adultCount} Adult · Total Paid: ${totalPrice}</p>
                <p><strong>Confirmation #:</strong> WND-{Math.floor(100000 + Math.random() * 900000)}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    setIsUnlocked(false);
                    setBookingSuccess(false);
                  }}
                  className="w-full sm:w-auto py-3 px-6 rounded-2xl btn-tactile-yellow text-amber-950 font-fun font-bold text-base cursor-pointer"
                >
                  🎉 Hand Back to Explorer!
                </button>

                {onOpenGoogleDrive && (
                  <button
                    onClick={() => {
                      onClose();
                      setIsUnlocked(false);
                      setBookingSuccess(false);
                      onOpenGoogleDrive();
                    }}
                    className="w-full sm:w-auto py-3 px-5 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-fun font-bold text-sm border border-blue-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>📁</span>
                    <span>Save to Google Drive</span>
                  </button>
                )}
              </div>
            </div>
          ) : activeAdventure && info ? (
            /* Full Adult Details and Booking Options */
            <div className="space-y-6">
              {/* Tour Header Banner */}
              <div className="flex gap-4 items-start pb-4 border-b border-slate-200">
                <img
                  src={activeAdventure.heroImage}
                  alt={activeAdventure.title}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 mb-1">
                    <span>{info.safetyRating}</span>
                    <span>·</span>
                    <span>{info.durationMinutes} min total</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {info.officialTitle}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    📍 {info.venueName} · {info.address}, {info.city}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Provider: {info.providerName} · Emergency Desk: {info.emergencyContact}
                  </p>
                </div>
              </div>

              {/* Safety & Amenities Checklist */}
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                  Safety & Facility Amenities
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-2">
                    <span>{info.strollerFriendly ? '✅' : '❌'}</span>
                    <span>Stroller Accessible</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-2">
                    <span>{info.quietRestAreas ? '✅' : '❌'}</span>
                    <span>Sensory Calm Zone</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-2">
                    <span>{info.restroomsAvailable ? '✅' : '❌'}</span>
                    <span>Restrooms & Sinks</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-2">
                    <span>{info.snackAllowed ? '✅' : '❌'}</span>
                    <span>Snacks Welcome</span>
                  </div>
                </div>

                <ul className="text-xs text-slate-600 space-y-1 bg-amber-50/60 p-3 rounded-xl border border-amber-200">
                  {info.safetyChecklist.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking Options: Date, Time & Attendees */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Select Date
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {info.availableDates.map(date => (
                      <button
                        key={date}
                        type="button"
                        onClick={() => setSelectedDate(date)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          selectedDate === date
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {info.availableTimes.slice(0, 4).map(time => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          selectedTime === time
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Attendees Counter & Pricing */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  {/* Child Tickets */}
                  <div>
                    <span className="text-xs text-slate-500 font-bold block mb-1">
                      Child (${info.childPrice})
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChildCount(Math.max(1, childCount - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-sm hover:bg-slate-100 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold text-slate-900">
                        {childCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildCount(childCount + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-sm hover:bg-slate-100 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Adult Tickets */}
                  <div>
                    <span className="text-xs text-slate-500 font-bold block mb-1">
                      Adult (${info.adultPrice})
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdultCount(Math.max(1, adultCount - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-sm hover:bg-slate-100 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold text-slate-900">
                        {adultCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdultCount(adultCount + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-300 font-bold text-sm hover:bg-slate-100 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Total Price</span>
                  <span className="text-2xl font-bold text-slate-900">
                    ${totalPrice}.00
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2">
                {isAlreadyApproved ? (
                  <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-300 text-center">
                    <span className="text-emerald-800 font-bold text-sm">
                      ✓ This adventure is already approved and in your child's Passport!
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={handleBookNow}
                    className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:scale-98 text-white font-fun font-bold text-lg shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
                  >
                    💳 Approve Adventure & Book Tickets (${totalPrice})
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* General parent overview */
            <div className="py-4 space-y-4">
              <h3 className="font-bold text-slate-800 text-base">
                Welcome to Wonderland Parental Controls
              </h3>
              <p className="text-sm text-slate-600">
                Children can browse local sensory and educational experiences safely. Financial transactions, provider verification, and booking confirmations are kept strictly within this adult gate.
              </p>
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-2">
                <p><strong>Approved Adventures count:</strong> {approvedIds.length}</p>
                <p>To approve an experience, have your child tap "ASK MY GROWN-UP" on any adventure screen!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
