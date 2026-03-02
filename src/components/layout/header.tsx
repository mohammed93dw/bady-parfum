'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Search, ShoppingCart } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useTranslation } from '../providers/language-provider';
import { LanguageSwitcher } from '../language-switcher';
import { useCart } from '../providers/cart-provider';
import { ThemeSwitcher } from '../theme-switcher';
import { Badge } from '../ui/badge';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();
  const { cartCount } = useCart();

  const navItems = [
    { href: '/#products', label: t('header.shop') },
    { href: '/#products', label: t('header.newArrivals') },
    { href: '/support', label: t('header.support') },
  ];
  

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = (
    <>
      {navItems.map((item) => (
        <Button key={item.label} variant="ghost" asChild>
          <Link href={item.href} className="text-sm font-medium transition-colors hover:text-primary uppercase tracking-widest font-tech">
            {item.label}
          </Link>
        </Button>
      ))}
    </>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'border-b border-primary/20 bg-background/90 backdrop-blur-lg shadow-[0_5px_15px_-5px_hsl(var(--primary)/0.2)]' : 'bg-transparent'
      )}
    >
      <div className="container flex h-20 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-7 w-auto text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]" />
          </Link>
          <nav className="hidden gap-6 md:flex">
            {navLinks}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2 sm:space-x-4">
          <div className="hidden sm:flex flex-1 max-w-xs items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t('header.searchPlaceholder')}
              className="h-9 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:uppercase placeholder:tracking-widest"
            />
          </div>
          <LanguageSwitcher />
          <ThemeSwitcher />

          <Button asChild variant="ghost" size="icon" className="relative hover:text-accent">
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{cartCount}</Badge>
              )}
              <span className="sr-only">{t('header.shoppingCart')}</span>
            </Link>
          </Button>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">{t('header.toggleMenu')}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background/95 backdrop-blur-lg">
                <nav className="grid gap-6 text-lg font-medium mt-10">
                    <Link href="/" className="flex items-center space-x-2 mb-4">
                        <Logo className="h-7 w-auto text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]" />
                    </Link>
                    {navItems.map((item) => (
                        <Link key={item.label} href={item.href} className="transition-colors hover:text-primary uppercase tracking-widest font-tech">
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
