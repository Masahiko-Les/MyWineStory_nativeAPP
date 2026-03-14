import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

const normalizeAuthError = (error: unknown): string => {
  if (!(error instanceof Error)) {
    return '不明なエラーが発生しました。';
  }

  const message = error.message;

  if (message.includes('auth/invalid-email')) {
    return 'メールアドレスの形式が正しくありません。';
  }
  if (message.includes('auth/email-already-in-use')) {
    return 'このメールアドレスはすでに登録されています。';
  }
  if (message.includes('auth/weak-password')) {
    return 'パスワードは6文字以上で入力してください。';
  }
  if (message.includes('auth/invalid-credential')) {
    return 'メールアドレスまたはパスワードが正しくありません。';
  }

  return '認証に失敗しました。時間をおいて再度お試しください。';
};

export const registerWithEmail = async (email: string, password: string): Promise<void> => {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, 'users', credential.user.uid), {
      email: credential.user.email,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    throw new Error(normalizeAuthError(error));
  }
};

export const loginWithEmail = async (email: string, password: string): Promise<void> => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw new Error(normalizeAuthError(error));
  }
};

export const logout = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    throw new Error(normalizeAuthError(error));
  }
};
