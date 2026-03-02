'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { Logo } from "@/components/icons";
import { useTranslation } from '../providers/language-provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { SiteSettings } from '@/lib/types';


const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.584.07-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.552 0-3.929.016-5.298.077-2.827.129-3.924 1.229-4.052 4.052-.061 1.37-.077 1.748-.077 5.298s.016 3.929.077 5.298c.128 2.823 1.225 3.923 4.052 4.052 1.37.061 1.746.077 5.298.077s3.929-.016 5.298-.077c2.827-.129 3.924-1.229 4.052-4.052.061-1.37.077-1.748.077-5.298s-.016-3.929-.077-5.298c-.128-2.823-1.225-3.923-4.052-4.052-1.37-.061-1.748-.077-5.298-.077zm0 4.502c-2.485 0-4.498 2.013-4.498 4.498s2.013 4.498 4.498 4.498 4.498-2.013 4.498-4.498-2.013-4.498-4.498-4.498zm0 7.198c-1.491 0-2.7-1.209-2.7-2.7s1.209-2.7 2.7-2.7 2.7 1.209 2.7 2.7-1.209 2.7-2.7 2.7zm4.398-7.898c-.621 0-1.125.504-1.125 1.125s.504 1.125 1.125 1.125 1.125-.504 1.125-1.125-.504-1.125-1.125-1.125z" />
    </svg>
);


export function Footer() {
  const { t } = useTranslation();
  const firestore = useFirestore();
  const settingsRef = useMemo(() => firestore ? doc(firestore, 'settings', 'site') : null, [firestore]);
  const { data: settings } = useDoc<SiteSettings>(settingsRef);

  return (
    <footer className="border-t border-primary/20 bg-background/50">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <Logo className="h-7 w-auto text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]" />
            <p className="text-sm text-muted-foreground">
              {t('footer.slogan')}
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-md font-tech tracking-widest uppercase text-accent">{t('footer.transmit')}</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/#products" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.allScents')}</Link></li>
                <li><Link href="/#products" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.newDrops')}</Link></li>
                <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.topRated')}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-md font-tech tracking-widest uppercase text-accent">{t('footer.protocol')}</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/support" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.ourData')}</Link></li>
                <li><Link href="/support" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.contact')}</Link></li>
                <li><Link href="/support" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.faq')}</Link></li>
              </ul>
            </div>
             <div>
              <h3 className="text-md font-tech tracking-widest uppercase text-accent">{t('footer.social')}</h3>
              <div className="flex gap-4 mt-4">
                {settings?.instagramUrl && (
                  <Link href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                    <InstagramIcon className="h-6 w-6" />
                    <span className="sr-only">Instagram</span>
                  </Link>
                )}
                {settings?.facebookUrl && (
                  <Link href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                    <FacebookIcon className="h-6 w-6" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-primary/20 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  );
}
