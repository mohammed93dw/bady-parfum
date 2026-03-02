'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { useTranslation } from './providers/language-provider';

export function HeroSection() {
  const { t } = useTranslation();
  
  return (
    <section className="w-full relative h-screen min-h-[700px] max-h-[1000px] flex items-center justify-center overflow-hidden">
       <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
       <div className="container relative z-20 flex flex-col justify-center items-center text-center text-foreground">
        <div className="max-w-5xl space-y-8">
          <h1 className="font-luxury text-6xl md:text-7xl lg:text-8xl font-bold tracking-wider drop-shadow-[0_0_25px_hsl(var(--primary))]">
            {t('home.heroHeadline')}
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto font-standard">
            {t('home.heroSubtext')}
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild className="font-tech text-lg py-7 px-10 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_30px_hsl(var(--primary))] transition-all duration-300 hover:scale-105 animate-pulse hover:animate-none">
              <Link href="#products">{t('home.discoverOurTreasures')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
