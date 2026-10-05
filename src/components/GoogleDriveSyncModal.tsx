import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import {
  googleSignIn,
  logout,
  getAccessToken,
  initAuth,
  listWonderlandDriveFiles,
  saveAdventureToDrive,
  deleteDriveFile,
  DriveFileItem,
} from '../utils/googleDriveService';
import { Adventure } from '../types';
import { ADVENTURES } from '../data/adventures';
import { playBadgeFanfare, playSuccessChime, playTapSound } from '../utils/soundEffects';

interface GoogleDriveSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  approvedAdventureIds: string[];
}

export const GoogleDriveSyncModal: React.FC<GoogleDriveSyncModalProps> = ({
  isOpen,
  onClose,
  approvedAdventureIds,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);

  // Destructive deletion confirmation state (Mandatory per Workspace Skill)
  const [fileToDelete, setFileToDelete] = useState<DriveFileItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, currentToken) => {
        setUser(currentUser);
        setToken(currentToken);
        fetchFiles(currentToken);
      },
      () => {
        setUser(null);
        setToken(null);
        setDriveFiles([]);
      }
    );
    return () => unsubscribe();
  }, []);

  const fetchFiles = async (authToken?: string) => {
    const activeToken = authToken || token || (await getAccessToken());
    if (!activeToken) return;

    setIsLoadingFiles(true);
    try {
      const files = await listWonderlandDriveFiles(activeToken);
      setDriveFiles(files);
    } catch (err) {
      console.error('Failed to load Drive files:', err);
    } finally {
      setIsLoadingFiles(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        playSuccessChime();
        fetchFiles(result.accessToken);
      }
    } catch (err) {
      console.error('Login error:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    playTapSound();
    await logout();
    setUser(null);
    setToken(null);
    setDriveFiles([]);
  };

  const handleSavePass = async (adventure: Adventure) => {
    const activeToken = token || (await getAccessToken());
    if (!activeToken) {
      handleLogin();
      return;
    }

    setUploadingId(adventure.id);
    setUploadSuccessMsg(null);
    try {
      const uploaded = await saveAdventureToDrive(activeToken, adventure, user?.displayName || 'Little Explorer');
      playBadgeFanfare();
      setUploadSuccessMsg(`Saved "${adventure.title}" to Google Drive!`);
      fetchFiles(activeToken);
      setTimeout(() => setUploadSuccessMsg(null), 5000);
    } catch (err) {
      console.error('Upload error:', err);
      alert('Could not save to Google Drive. Please try again.');
    } finally {
      setUploadingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!fileToDelete) return;
    const activeToken = token || (await getAccessToken());
    if (!activeToken) return;

    setIsDeleting(true);
    try {
      await deleteDriveFile(activeToken, fileToDelete.id);
      playTapSound();
      setFileToDelete(null);
      fetchFiles(activeToken);
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete file from Google Drive');
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isOpen) return null;

  const approvedAdventures = ADVENTURES.filter(a => approvedAdventureIds.includes(a.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs">
              {/* Official Google Drive triangle icon */}
              <svg className="w-6 h-6" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
                <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
                <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
                <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
                <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
                <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
                <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
              </svg>
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-fun">
                Google Drive Adventure Archive
              </h2>
              <p className="text-xs text-blue-100 font-body">
                Save passes, memory tickets & badges to your family Google Drive
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playTapSound();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 font-body text-slate-800">
          {/* Auth State Banner */}
          {!user ? (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-5 text-center">
              <div className="text-3xl mb-2">📁</div>
              <h3 className="font-bold text-slate-900 text-base mb-1">
                Connect Your Google Drive
              </h3>
              <p className="text-xs text-slate-600 mb-4 max-w-md mx-auto">
                Sign in with Google to automatically backup your child's approved passes, collectible badges, and tour memory scrapbooks into a dedicated <strong>"Wonderland Adventures"</strong> folder.
              </p>

              {/* Official Google Sign-In Button */}
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="inline-flex items-center gap-3 px-5 py-2.5 bg-white border border-slate-300 rounded-xl shadow-xs hover:shadow-md hover:bg-slate-50 active:scale-98 transition-all font-medium text-slate-700 text-sm cursor-pointer mx-auto"
              >
                <svg className="w-4 h-4" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
                <span>{isLoggingIn ? 'Connecting...' : 'Sign in with Google'}</span>
              </button>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Google User'}
                    className="w-10 h-10 rounded-full border border-slate-300"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                    {user.email?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="font-bold text-sm text-slate-900">
                    {user.displayName || 'Google Drive Connected'}
                  </div>
                  <div className="text-xs text-slate-500">{user.email}</div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 cursor-pointer"
              >
                Sign out
              </button>
            </div>
          )}

          {uploadSuccessMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <span>✓</span>
              <span>{uploadSuccessMsg}</span>
            </div>
          )}

          {/* Sync Approved Passes to Drive */}
          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-2 flex items-center justify-between">
              <span>🎟️ Save Adventure Passes to Drive</span>
              <span className="text-xs font-normal text-slate-500">
                Creates HTML souvenir pass in Drive
              </span>
            </h4>

            {approvedAdventures.length === 0 ? (
              <p className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
                No approved adventures yet. When you approve an adventure from an adventure screen or the Grown-Up Corner, it will appear here ready to sync to Google Drive!
              </p>
            ) : (
              <div className="space-y-2">
                {approvedAdventures.map(adv => (
                  <div
                    key={adv.id}
                    className="flex items-center justify-between p-3 bg-amber-50/70 border border-amber-200 rounded-xl"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{adv.mapIcon}</span>
                      <div>
                        <div className="font-fun font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                          {adv.title}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {adv.durationShort} · {adv.parentInfo.venueName}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSavePass(adv)}
                      disabled={uploadingId === adv.id}
                      className="px-3 py-1.5 rounded-xl btn-tactile-yellow text-amber-950 font-fun font-bold text-xs cursor-pointer flex items-center gap-1.5 active:scale-95 disabled:opacity-50"
                    >
                      <span>💾</span>
                      <span>{uploadingId === adv.id ? 'Saving...' : 'Save to Drive'}</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Google Drive Saved Files List */}
          {user && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-sm text-slate-900">
                  📁 Your "Wonderland Adventures" Folder ({driveFiles.length})
                </h4>
                <button
                  onClick={() => fetchFiles()}
                  disabled={isLoadingFiles}
                  className="text-xs text-blue-600 font-bold hover:underline cursor-pointer"
                >
                  {isLoadingFiles ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>

              {isLoadingFiles ? (
                <div className="text-center py-6 text-xs text-slate-400">
                  Loading files from Google Drive...
                </div>
              ) : driveFiles.length === 0 ? (
                <p className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  No Wonderland passes saved to your Drive yet. Tap "Save to Drive" on any adventure above!
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {driveFiles.map(file => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className="text-base">📄</span>
                        <div className="truncate">
                          <div className="font-semibold text-slate-800 truncate">{file.name}</div>
                          {file.createdTime && (
                            <div className="text-[10px] text-slate-400">
                              {new Date(file.createdTime).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {file.webViewLink && (
                          <a
                            href={file.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg font-bold text-[11px]"
                          >
                            Open in Drive ↗
                          </a>
                        )}
                        <button
                          onClick={() => setFileToDelete(file)}
                          className="px-2 py-1 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                          title="Delete from Google Drive"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>Protected by Google Drive OAuth & Firebase Auth</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold cursor-pointer hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>

      {/* Mandatory User Confirmation Dialog for Destructive Delete Operations */}
      {fileToDelete && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border-2 border-rose-300 shadow-2xl text-center">
            <div className="text-3xl mb-2">⚠️</div>
            <h4 className="font-bold text-base text-slate-900 mb-1">
              Delete from Google Drive?
            </h4>
            <p className="text-xs text-slate-600 mb-4 font-body">
              Are you sure you want to permanently delete <strong>"{fileToDelete.name}"</strong> from your Google Drive? This action cannot be undone.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setFileToDelete(null)}
                disabled={isDeleting}
                className="py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                {isDeleting ? 'Deleting...' : 'Delete File'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
