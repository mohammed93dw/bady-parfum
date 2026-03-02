'use client';
import { useMemo } from 'react';
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';
import { firebaseConfig } from './config';

import { useCollection } from './firestore/use-collection';
import { useDoc } from './firestore/use-doc';
import {
  FirebaseProvider,
  useFirebaseApp,
  useFirestore,
  useAuth,
} from './provider';
import { FirebaseClientProvider } from './client-provider';

function initializeFirebase(): {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
} | null {
  if (!firebaseConfig.apiKey) {
    if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
        console.warn("Firebase config is invalid, so Firebase was not initialized. Check your environment variables.");
    }
    return null;
  }

  const isInitialized = getApps().length > 0;
  const firebaseApp = isInitialized
    ? getApps()[0]
    : initializeApp(firebaseConfig);
  const firestore = getFirestore(firebaseApp);
  const auth = getAuth(firebaseApp);
  return { firebaseApp, firestore, auth };
}

function useMemoFirebase<T>(
  factory: () => T,
  deps: React.DependencyList | undefined
) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}


export {
  initializeFirebase,
  FirebaseProvider,
  FirebaseClientProvider,
  useCollection,
  useDoc,
  useFirebaseApp,
  useFirestore,
  useMemoFirebase,
};
