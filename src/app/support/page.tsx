'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useTranslation } from '@/components/providers/language-provider';
import { Card } from '@/components/ui/card';

export default function SupportPage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container py-16 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-tech text-6xl md:text-8xl font-black uppercase tracking-widest drop-shadow-[0_0_20px_hsl(var(--primary))] mb-12">
              {t('support.title')}
            </h1>
            <Card className="bg-card/50 backdrop-blur-lg border border-primary/30 p-8 md:p-12 space-y-6">
              <p className="text-2xl text-foreground/80">
                {t('support.intro')}
              </p>
              <p className="text-lg text-muted-foreground">
                {t('support.whatsappPrompt')}
              </p>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
