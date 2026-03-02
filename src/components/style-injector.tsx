'use client';
import { useEffect, useMemo } from 'react';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { SiteSettings } from '@/lib/types';

export function StyleInjector() {
    const firestore = useFirestore();
    const settingsRef = useMemo(() => firestore ? doc(firestore, 'settings', 'site') : null, [firestore]);
    const { data: settings } = useDoc<SiteSettings>(settingsRef);

    useEffect(() => {
        if (settings?.primaryColor) {
            document.documentElement.style.setProperty('--primary', settings.primaryColor);
        }
    }, [settings]);

    return null;
}
