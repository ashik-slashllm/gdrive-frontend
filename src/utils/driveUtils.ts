import type { FormSubmissionData } from '../types';

export const convertToCSV = (data: FormSubmissionData): string => {
  const headers = ['Name', 'Email', 'Phone', 'Company', 'Newsletter', 'Timestamp'];
  const values = [
    data.name,
    data.email,
    data.phone,
    data.company,
    data.newsletter.toString(),
    data.timestamp,
  ];

  // Escape fields that contain commas or quotes
  const escapedValues = values.map(value => {
    if (value.includes(',') || value.includes('"')) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  });

  return `${headers.join(',')}\n${escapedValues.join(',')}`;
};

export const findOrCreateFolder = async (
  folderName: string,
  parentId?: string
): Promise<string> => {
  try {
    // Search for existing folder under parent if provided
    const qParts = [
      `name='${folderName}'`,
      `mimeType='application/vnd.google-apps.folder'`,
      `trashed=false`,
    ];
    if (parentId) {
      qParts.push(`'${parentId}' in parents`);
    }

    const response = await gapi.client.drive.files.list({
      q: qParts.join(' and '),
      spaces: 'drive',
      fields: 'files(id, name)',
    });

    if (response.result.files && response.result.files.length > 0) {
      return response.result.files[0].id;
    }

    // Create new folder if it doesn't exist
    const folderMetadata: any = {
      name: folderName,
      mimeType: 'application/vnd.google-apps.folder',
      parents: parentId ? [parentId] : undefined,
    };

    const folder = await gapi.client.drive.files.create({
      resource: folderMetadata,
      fields: 'id',
    });

    return folder.result.id;
  } catch (error) {
    console.error('Error finding/creating folder:', error);
    throw error;
  }
};


export const createFile = async (folderId: string, content: string, filename: string): Promise<void> => {
  try {
    const file = new Blob([content], { type: 'text/csv' });
    const metadata = {
      name: filename,
      mimeType: 'text/csv',
      parents: [folderId],
    };

    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    form.append('file', file);

    // Get the access token
    const token = gapi.auth.getToken().access_token;
    await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    });
  } catch (error) {
    console.error('Error creating file:', error);
    throw error;
  }
};
