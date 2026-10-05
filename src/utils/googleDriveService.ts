import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
  signOut,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { Adventure } from '../types';

export const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.apps.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.install',
  'https://www.googleapis.com/auth/drive.meet.readonly',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.metadata.readonly',
  'https://www.googleapis.com/auth/drive.photos.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.scripts',
];

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
SCOPES.forEach(scope => provider.addScope(scope));

// In-memory token cache (never stored in localStorage or sessionStorage per security guidelines)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Google sign in');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error) {
    console.error('Google sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const logout = async () => {
  await signOut(auth);
  cachedAccessToken = null;
};

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  createdTime?: string;
  webViewLink?: string;
  iconLink?: string;
  thumbnailLink?: string;
}

/**
 * Searches for or creates a dedicated "🌈 Wonderland Adventures" folder in the user's Drive.
 */
async function getOrCreateWonderlandFolder(accessToken: string): Promise<string> {
  const query = "mimeType = 'application/vnd.google-apps.folder' and name = 'Wonderland Adventures' and trashed = false";
  const searchUrl = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&fields=files(id,name)`;

  const searchRes = await fetch(searchUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!searchRes.ok) {
    throw new Error('Failed to search Google Drive folders');
  }

  const searchData = await searchRes.json();
  if (searchData.files && searchData.files.length > 0) {
    return searchData.files[0].id;
  }

  // Create folder
  const createRes = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'Wonderland Adventures',
      mimeType: 'application/vnd.google-apps.folder',
      description: 'Saved tour tickets, souvenir memory certificates, and badges from Wonderland app',
    }),
  });

  if (!createRes.ok) {
    throw new Error('Failed to create Wonderland folder in Google Drive');
  }

  const folderData = await createRes.json();
  return folderData.id;
}

/**
 * Saves a beautiful HTML ticket and memory scrapbook directly to Google Drive.
 */
export async function saveAdventureToDrive(
  accessToken: string,
  adventure: Adventure,
  childName = 'Explorer'
): Promise<DriveFileItem> {
  const folderId = await getOrCreateWonderlandFolder(accessToken);

  const timestamp = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const fileHtmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Wonderland Pass: ${adventure.title}</title>
  <style>
    body { font-family: 'Comic Sans MS', cursive, sans-serif; background: #FFFBEB; color: #1E293B; padding: 30px; text-align: center; }
    .card { max-width: 600px; margin: 0 auto; background: white; border: 6px solid #F59E0B; border-radius: 28px; padding: 25px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
    h1 { color: #D97706; margin-bottom: 5px; }
    .badge { display: inline-block; background: #FEF3C7; color: #B45309; padding: 6px 14px; border-radius: 20px; font-weight: bold; margin-bottom: 15px; }
    .steps { text-align: left; background: #F8FAFC; padding: 15px 20px; border-radius: 16px; margin: 20px 0; }
    .step-item { margin: 8px 0; font-size: 14px; }
    .footer { font-size: 12px; color: #64748B; margin-top: 20px; border-top: 1px dashed #CBD5E1; padding-top: 15px; }
  </style>
</head>
<body>
  <div class="card">
    <div style="font-size: 40px;">🌈🎟️⭐</div>
    <h1>OFFICIAL WONDERLAND PASS</h1>
    <div class="badge">${adventure.badgeAwarded.icon} ${adventure.badgeAwarded.title} · ${timestamp}</div>
    <h2>${adventure.title}</h2>
    <p><strong>Approved for:</strong> ${childName}</p>
    <p><strong>Location:</strong> ${adventure.parentInfo.venueName} · ${adventure.parentInfo.address}</p>
    <p><strong>Duration:</strong> ${adventure.durationShort} | <strong>Age:</strong> ${adventure.ageShort}</p>

    <div class="steps">
      <h3 style="margin-top:0;">👣 Journey Plan:</h3>
      ${adventure.visualSteps.map(s => `<div class="step-item">${s.icon} <strong>${s.title}:</strong> ${s.caption}</div>`).join('')}
    </div>

    <div class="footer">
      Generated with Wonderland Child-First Tour Discovery · Keep this memory forever in Google Drive!
    </div>
  </div>
</body>
</html>`;

  const metadata = {
    name: `Wonderland Pass - ${adventure.title} (${timestamp}).html`,
    mimeType: 'text/html',
    parents: [folderId],
  };

  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' })
  );
  form.append('file', new Blob([fileHtmlContent], { type: 'text/html' }));

  const uploadRes = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink,createdTime',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: form,
    }
  );

  if (!uploadRes.ok) {
    const errorText = await uploadRes.text();
    console.error('Drive upload failed:', errorText);
    throw new Error('Failed to upload adventure pass to Google Drive');
  }

  return await uploadRes.json();
}

/**
 * Lists all saved Wonderland adventure files in the user's Drive.
 */
export async function listWonderlandDriveFiles(accessToken: string): Promise<DriveFileItem[]> {
  try {
    const folderQuery = "mimeType = 'application/vnd.google-apps.folder' and name = 'Wonderland Adventures' and trashed = false";
    const folderRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(folderQuery)}&fields=files(id)`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    if (!folderRes.ok) return [];
    const folderData = await folderRes.json();
    if (!folderData.files || folderData.files.length === 0) return [];

    const folderId = folderData.files[0].id;

    const filesQuery = `'${folderId}' in parents and trashed = false`;
    const filesRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(filesQuery)}&fields=files(id,name,mimeType,webViewLink,createdTime)&orderBy=createdTime desc`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    if (!filesRes.ok) return [];
    const filesData = await filesRes.json();
    return filesData.files || [];
  } catch (err) {
    console.error('Error listing Drive files:', err);
    return [];
  }
}

/**
 * Permanently deletes a file from Google Drive.
 * (MANDATORY: Caller must display explicit confirmation dialog before invoking this function!)
 */
export async function deleteDriveFile(accessToken: string, fileId: string): Promise<void> {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw new Error('Failed to delete file from Google Drive');
  }
}
