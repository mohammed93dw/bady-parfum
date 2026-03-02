
'use client';

import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { type ReactNode } from 'react';

export function RootProviders({ children }: { children: ReactNode }) {
    return (
        <FirebaseClientProvider>
          {children}
          <Toaster />
        </FirebaseClientProvider>
    );
}
