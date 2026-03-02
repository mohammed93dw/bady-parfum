'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { WhatsAppIcon } from '@/components/icons';
import { useTranslation } from './providers/language-provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { SiteSettings } from '@/lib/types';


export function WhatsAppButton() {
  const { t } = useTranslation();
  const firestore = useFirestore();
  const settingsRef = useMemo(() => firestore ? doc(firestore, 'settings', 'site') : null, [firestore]);
  const { data: settings } = useDoc<SiteSettings>(settingsRef);
  
  const number = settings?.whatsappNumber;
  
  if (!number) {
    return null;
  }
  
  const href = `https://wa.me/${number.replace(/\D/g, '')}`;

  return (
    <Link 
      href={href}
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 h-14 w-14 bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110 hover:bg-green-700"
      aria-label={t('support.whatsappSr')}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="sr-only">{t('support.whatsappSr')}</span>
    </Link>
  );
}
