import RNBlobUtil from 'react-native-blob-util';
import { getApiKey } from '../utils/storage';
import { API_URL } from '../config';
import { Platform } from 'react-native';

async function normalizeIosUri(uri: string) {
  if (!uri.startsWith('file://')) return uri;

  const sourcePath = uri.replace('file://', '');
  const destPath = `${RNBlobUtil.fs.dirs.DocumentDir}/upload_${Date.now()}.jpg`;

  await RNBlobUtil.fs.cp(sourcePath, destPath);

  return destPath; // already a real filesystem path
}

export async function uploadLunaImageMobile(payload: {
  uri: string;
  fileName?: string;
  type?: string;
}) {
  const apiKey = await getApiKey();
  if (!apiKey) throw new Error('X-API-KEY not found');

  const filePath =
    Platform.OS === 'ios' ? await normalizeIosUri(payload.uri) : payload.uri;

  const exists = await RNBlobUtil.fs.exists(filePath);
  if (!exists) {
    throw new Error(`File not found: ${filePath}`);
  }

  const res = await RNBlobUtil.fetch(
    'POST',
    `${API_URL}/v1/liveness/lu`,
    {
      'x-api-key': apiKey,
      Accept: 'application/json',
      'Content-Type': 'multipart/form-data',
    },
    [
      {
        name: 'image',
        filename: payload.fileName?.replace(/\s/g, '_') ?? 'face.jpg',
        type: 'image/jpeg',
        data: RNBlobUtil.wrap(filePath),
      },
    ],
  );

  const status = res.info().status;
  const data = res.json();

  if (status < 200 || status >= 300) {
    throw new Error(res.data);
  }

  return data;
}
