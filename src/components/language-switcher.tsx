'use client';

import { Globe } from 'lucide-react';
import { useTranslation, type Locale } from '@/components/providers/language-provider';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function LanguageSwitcher() {
  const { setLocale, t } = useTranslation();

  return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="hover:text-accent">
            <Globe className="h-5 w-5" />
            <span className="sr-only">{t('header.changeLanguage')}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="bg-background/80 backdrop-blur-lg border-primary/50"
        >
          <DropdownMenuItem onClick={() => setLocale('en')}>
            {t('languageSwitcher.en')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setLocale('fr')}>
            {t('languageSwitcher.fr')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setLocale('ar')}>
            {t('languageSwitcher.ar')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
  );
}
