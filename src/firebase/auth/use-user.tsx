'use client';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, type User, type Auth } from 'firebase/auth';

interface UseUser {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export function useAuthHook(auth: Auth | null): UseUser {
  const [user, setUser] = useState<User | null>(auth?.currentUser ?? null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      setUser(null);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const signOut = async () => {
    if (auth) {
      await auth.signOut();
    }
  };

  return { user, loading, signOut };
}
