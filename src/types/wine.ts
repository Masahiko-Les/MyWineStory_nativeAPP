import { Timestamp } from 'firebase/firestore';

export type WineRecord = {
  id: string;
  uid: string;
  wineName: string;
  impression: string;
  imageUrl: string;
  trivia: string;
  createdAt: Timestamp | null;
};

export type CreateWineRecordInput = {
  uid: string;
  wineName: string;
  impression: string;
  imageUrl: string;
  trivia: string;
};

export type TriviaResponse = {
  trivia: string;
};

export type AuthUser = {
  uid: string;
  email: string | null;
};
