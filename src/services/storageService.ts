import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../lib/firebase';

const createFilePath = (uid: string): string => {
  const uniquePart = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `users/${uid}/wines/${uniquePart}.jpg`;
};

export const uploadWineImage = async (uid: string, imageUri: string): Promise<string> => {
  try {
    const response = await fetch(imageUri);
    const blob = await response.blob();

    const filePath = createFilePath(uid);
    const storageRef = ref(storage, filePath);

    await uploadBytes(storageRef, blob, {
      contentType: 'image/jpeg',
    });

    return await getDownloadURL(storageRef);
  } catch {
    throw new Error('画像のアップロードに失敗しました。');
  }
};
