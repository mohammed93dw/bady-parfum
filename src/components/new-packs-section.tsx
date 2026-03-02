'use client';

import { useMemo } from 'react';
import { useTranslation } from './providers/language-provider';
import type { Perfume } from '@/lib/types';
import { ProductCard } from './product-card';
import { Button } from './ui/button';
import Link from 'next/link';
import { Skeleton } from './ui/skeleton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCart } from './providers/cart-provider';
import { useToast } from '@/hooks/use-toast';


export function NewPacksSection({ perfumes, loading }: { perfumes: Perfume[], loading: boolean }) {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCartPack = (pack: any) => {
    if (!pack.perfumes || !pack.size) return;

    pack.perfumes.forEach((perfume: Perfume) => {
        const sizeOption = perfume.sizes.find(s => s.size === pack.size);
        if (sizeOption) {
            addToCart(perfume, sizeOption);
        }
    });
    toast({
        title: t('productDetails.addedToCartTitle'),
        description: t('cart.packAdded')
    });
  };

  const packs = useMemo(() => {
    if (!perfumes) return [];

    const getPerfume = (nameKey: string) => perfumes.find(p => t(p.name).toLowerCase().includes(nameKey.toLowerCase()));

    const paradoxe = getPerfume("Paradoxe");
    const divine = getPerfume("Divine");
    const redTobacco = getPerfume("Red Tobacco");
    const leMaleElixir = getPerfume("Le Male Elixir");
    const swyIntensely = getPerfume("Intensely");
    const laBelle = getPerfume("La Belle");

    const pack1Perfumes = [paradoxe, divine].filter(Boolean) as Perfume[];
    const pack2Perfumes = [paradoxe, divine].filter(Boolean) as Perfume[];
    const pack3Perfumes = [redTobacco, leMaleElixir].filter(Boolean) as Perfume[];
    const pack4Perfumes = [swyIntensely, redTobacco, leMaleElixir].filter(Boolean) as Perfume[];
    const pack5Perfumes = [laBelle, divine].filter(Boolean) as Perfume[];
    
    return [
      {
        id: 'pack1',
        description: '5ml : paradox + divine',
        price: '140 د.م',
        perfumes: pack1Perfumes,
        itemCount: 2,
        size: 5,
      },
      {
        id: 'pack3',
        description: '10 ml : Red tobacco + le male elixir',
        price: '199 د.م',
        perfumes: pack3Perfumes,
        itemCount: 2,
        size: 10,
      },
      {
        id: 'pack5',
        description: 'La belle edp + divine + livraison gratuit',
        price: '230 د.م',
        perfumes: pack5Perfumes,
        itemCount: 2,
        size: 10,
      },
      {
        id: 'pack2',
        description: '10 ml : paradoxe + divine',
        price: '239 د.م',
        perfumes: pack2Perfumes,
        itemCount: 2,
        size: 10,
      },
      {
        id: 'pack4',
        description: '10 ml : you Intensely + red tobacco + le male elixir',
        price: '299 د.م',
        perfumes: pack4Perfumes,
        itemCount: 3,
        size: 10,
      },
    ].filter(pack => pack.perfumes.length === pack.itemCount); // Only show packs where all perfumes were found

  }, [perfumes, t]);


  return (
    <section className="py-16 md:py-24 bg-card/20">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-luxury text-5xl md:text-7xl font-bold uppercase tracking-widest text-primary drop-shadow-[0_0_15px_hsl(var(--primary))]">
            {t('home.newPacksTitle')}
          </h2>
          <p className="text-lg text-muted-foreground mt-4">
            {t('home.newPacksSubtext')}
          </p>
        </div>

        { loading && (
            <div className="w-full max-w-6xl mx-auto space-y-4">
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </div>
        )}

        { !loading && perfumes.length > 0 && (
          <Accordion type="single" collapsible className="w-full max-w-6xl mx-auto space-y-4">
            {packs.map(pack => (
              <AccordionItem key={pack.id} value={pack.id} className="border border-primary/30 rounded-lg bg-card/50 backdrop-blur-lg">
                <AccordionTrigger className="font-luxury justify-center p-6 hover:no-underline [&>svg]:hidden">
                    <div className="flex flex-col items-center gap-y-2 text-center">
                        <div className="flex flex-col md:flex-row items-baseline gap-x-4">
                            <span className="font-luxury text-3xl text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">{pack.price}</span>
                        </div>
                        <p className="text-sm font-standard normal-case tracking-normal text-muted-foreground">
                            {pack.description}
                        </p>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-0">
                    <div className={`grid grid-cols-1 sm:grid-cols-2 ${pack.itemCount > 2 ? 'lg:grid-cols-3' : ''} gap-8`}>
                        {pack.perfumes.map(perfume => <ProductCard key={perfume.id} perfume={perfume} hidePrice />)}
                    </div>
                    <div className="mt-8 text-center">
                        <Button
                            size="lg"
                            className="font-tech text-lg py-6 px-8 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))] transition-all duration-300 hover:scale-105"
                            onClick={() => handleAddToCartPack(pack)}
                        >
                            {t('productDetails.addToCart')}
                        </Button>
                    </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
        
        <div className="text-center mt-20">
            <Button size="lg" asChild className="font-tech text-lg py-7 px-10 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_30px_hsl(var(--primary))] transition-all duration-300 hover:scale-105">
                <Link href="#products">{t('home.discoverOurTreasures')}</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
