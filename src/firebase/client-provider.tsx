'use client';
import { ReactNode, useState, useEffect } from 'react';
import { initializeFirebase, FirebaseProvider } from '@/firebase';
import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { Loader2 } from 'lucide-react';

type FirebaseInstances = {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
};

// A function to get or initialize Firebase.
// This is moved outside the component to be callable from the effect.
let firebaseCache: FirebaseInstances | null = null;
function getOrInitializeFirebase(): FirebaseInstances | null {
  if (typeof window === 'undefined') {
    return null; // Never initialize on the server
  }
  if (firebaseCache) {
    return firebaseCache;
  }
  firebaseCache = initializeFirebase();
  return firebaseCache;
}

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const [firebase, setFirebase] = useState<FirebaseInstances | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect runs only on the client
    setFirebase(getOrInitializeFirebase());
    setLoading(false);
  }, []);

  // While initializing on the client, show a loader.
  // This prevents children from rendering with null firebase instances.
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return <FirebaseProvider value={firebase}>{children}</FirebaseProvider>;
}
