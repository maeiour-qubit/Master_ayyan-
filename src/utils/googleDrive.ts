import { getAccessToken } from '../auth';

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
}

interface SearchResponse {
  files: DriveFile[];
}

/**
 * Searches for a folder by name in the user's Google Drive.
 * Returns the folder ID if found, otherwise null.
 */
async function findFolderByName(token: string, folderName: string): Promise<string | null> {
  const query = encodeURIComponent(`name = '${folderName}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`);
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`;

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[DriveSearch] Search failed:', errText);
      return null;
    }

    const data: SearchResponse = await res.json();
    if (data.files && data.files.length > 0) {
      return data.files[0].id;
    }
  } catch (err) {
    console.error('[DriveSearch] Error during search:', err);
  }
  return null;
}

/**
 * Creates a folder with the specified name in Google Drive.
 * Returns the created folder ID.
 */
async function createFolder(token: string, folderName: string): Promise<string | null> {
  const url = 'https://www.googleapis.com/drive/v3/files';
  const body = {
    name: folderName,
    mimeType: 'application/vnd.google-apps.folder',
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[DriveCreateFolder] Creation failed:', errText);
      return null;
    }

    const data: DriveFile = await res.json();
    return data.id;
  } catch (err) {
    console.error('[DriveCreateFolder] Error during folder creation:', err);
  }
  return null;
}

/**
 * Retrieves the folder ID for log storage, creating the folder if it does not exist.
 */
export async function getOrCreateStorageFolder(token: string): Promise<string | null> {
  const folderName = 'SovereignLogCore Telemetry';
  let folderId = await findFolderByName(token, folderName);
  
  if (!folderId) {
    console.log('[DriveStorage] Folder not found. Creating brand new folder...');
    folderId = await createFolder(token, folderName);
  }

  return folderId;
}

/**
 * Uploads a JSON telemetry report file into the specified Google Drive folder.
 */
export async function uploadTelemetryReport(
  token: string, 
  filename: string, 
  logs: any[]
): Promise<boolean> {
  try {
    const folderId = await getOrCreateStorageFolder(token);
    if (!folderId) {
       console.error('[DriveUpload] Failed to resolve storage folder.');
       return false;
    }

    const boundary = 'SovereignLogCore_Boundary_Marker';
    const metadata = {
      name: filename,
      mimeType: 'application/json',
      parents: [folderId],
    };

    const multipartBody = 
      `\r\n--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${JSON.stringify(metadata)}\r\n` +
      `\r\n--${boundary}\r\n` +
      `Content-Type: application/json\r\n\r\n` +
      `${JSON.stringify(logs, null, 2)}\r\n` +
      `\r\n--${boundary}--`;

    const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: multipartBody,
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[DriveUpload] File upload failed:', errText);
      return false;
    }

    console.log('[DriveUpload] Daily telemetry logs synced successfully to Google Drive folder:', filename);
    return true;
  } catch (err) {
    console.error('[DriveUpload] Connection error during upload:', err);
    return false;
  }
}
