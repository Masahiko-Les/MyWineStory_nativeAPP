import {
    Timestamp,
    addDoc,
    collection,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    where,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CreateWineRecordInput, WineRecord } from '../types/wine';

export const createWineRecord = async (input: CreateWineRecordInput): Promise<void> => {
  try {
    await addDoc(collection(db, 'wineRecords'), {
      uid: input.uid,
      wineName: input.wineName,
      impression: input.impression,
      imageUrl: input.imageUrl,
      trivia: input.trivia,
      createdAt: serverTimestamp(),
    });
  } catch {
    throw new Error('ワイン記録の保存に失敗しました。');
  }
};

export const fetchWineRecordsByUid = async (uid: string): Promise<WineRecord[]> => {
  try {
    const recordsQuery = query(
      collection(db, 'wineRecords'),
      where('uid', '==', uid),
      orderBy('createdAt', 'desc'),
    );

    const snapshot = await getDocs(recordsQuery);

    return snapshot.docs.map((docSnapshot) => {
      const data = docSnapshot.data() as Omit<WineRecord, 'id'> & {
        createdAt?: Timestamp;
      };

      return {
        id: docSnapshot.id,
        uid: data.uid,
        wineName: data.wineName ?? '',
        impression: data.impression ?? '',
        imageUrl: data.imageUrl ?? '',
        trivia: data.trivia ?? '',
        createdAt: data.createdAt ?? null,
      };
    });
  } catch {
    throw new Error('ワイン履歴の取得に失敗しました。');
  }
};
