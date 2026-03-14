import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { AuthUser } from '../types/wine';

type AuthContextValue = {
  user: AuthUser | null;
  firebaseUser: User | null;
  isInitializing: boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const toAuthUser = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setIsInitializing(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: firebaseUser ? toAuthUser(firebaseUser) : null,
      firebaseUser,
      isInitializing,
    }),
    [firebaseUser, isInitializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};
