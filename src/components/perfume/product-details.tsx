'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

import type { Perfume } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { TechStats } from '@/components/perfume/tech-stats';
import { useTranslation } from '../providers/language-provider';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '../providers/cart-provider';
import { generateImagePath } from '@/lib/utils';

const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
    const { t } = useTranslation();
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {[...Array(fullStars)].map((_, i) => (
            <Star key={`full-${i}`} className="h-5 w-5 text-primary fill-primary" />
          ))}
          {halfStar && <Star key="half" className="h-5 w-5 text-primary" style={{ clipPath: 'inset(0 50% 0 0)' }} fill="currentColor" />}
          {[...Array(emptyStars)].map((_, i) => (
            <Star key={`empty-${i}`} className="h-5 w-5 text-primary/30 fill-transparent" />
          ))}
        </div>
        <a href="#reviews" className="text-sm text-muted-foreground hover:underline">({reviewCount} {t('productDetails.reviews')})</a>
      </div>
    );
  };

export function ProductDetails({ perfume }: { perfume: Perfume }) {
  const { t } = useTranslation();
  const sortedSizes = useMemo(() => [...perfume.sizes].sort((a, b) => a.size - b.size), [perfume.sizes]);
  const [selectedSize, setSelectedSize] = useState(sortedSizes[0]);
  const { toast } = useToast();
  const router = useRouter();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(perfume, selectedSize);
    toast({
      title: t('productDetails.addedToCartTitle'),
      description: `${t(perfume.name)} (${selectedSize.size}ml) ${t('productDetails.addedToCartDescription')}`,
    });
  };

  const handleBuyNow = () => {
    addToCart(perfume, selectedSize);
    router.push('/checkout');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
      <div className="relative aspect-[4/5] rounded-lg border-2 border-primary/30 overflow-hidden shadow-[0_0_40px_hsl(var(--primary)/0.4)] group">
        <img
            src={generateImagePath(perfume.name)}
            alt={t(perfume.name)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => { (e.target as HTMLImageElement).src = '/images/default.jpg'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 opacity-50" />
         {perfume.promotion && (
            <Badge variant="destructive" className="absolute top-4 left-4 z-10 text-base bg-primary text-primary-foreground border-none shadow-lg">
              {perfume.promotion}
            </Badge>
          )}
      </div>

      <div className="flex flex-col">
        <h1 className="font-tech text-5xl md:text-6xl font-black tracking-widest drop-shadow-[0_0_20px_hsl(var(--primary))]">
          {t(perfume.name)}
        </h1>
        <p className="font-standard text-xl text-muted-foreground mt-2">{t(`perfumes.fragranceTypes.${perfume.fragranceType}`)} - {t(`perfumes.genders.${perfume.gender}`)}</p>

        <div className="mt-4">
            <StarRating rating={perfume.rating} reviewCount={perfume.reviewCount} />
        </div>

        <p className="text-foreground/80 mt-8 text-lg font-standard">
          {t(perfume.longDescription)}
        </p>

        <div className="mt-8">
            <h2 className="text-sm font-tech tracking-widest uppercase text-accent mb-3">{t('productDetails.size')}</h2>
            <div className="flex flex-wrap gap-2">
                {sortedSizes.map(size => (
                    <Button 
                        key={size.size}
                        variant={selectedSize.size === size.size ? "default" : "outline"}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                            'border-primary/50 text-base px-6 py-5 transition-all duration-300 font-tech',
                            selectedSize.size === size.size && "shadow-[0_0_15px_hsl(var(--primary))] scale-105"
                        )}
                    >
                        {size.size === 5 || size.size === 10 ? `${size.size}ml` : t('productDetails.fullBottle', { defaultValue: 'Parfum Complet' })}
                    </Button>
                ))}
            </div>
        </div>

        <div className="mt-auto pt-8">
            <TechStats longevity={perfume.longevity} sillage={perfume.sillage} notes={perfume.notes} />
            <div className="flex items-baseline gap-4 mt-8">
                <p className="font-luxury text-5xl font-bold text-accent drop-shadow-[0_0_12px_hsl(var(--accent))]">
                    {selectedSize.price.toFixed(2)} MAD
                </p>
                {selectedSize.originalPrice && selectedSize.originalPrice > 0 && (
                    <p className="font-luxury text-3xl text-muted-foreground line-through">
                        {selectedSize.originalPrice.toFixed(2)} MAD
                    </p>
                )}
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
                <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full text-lg py-7 font-tech transition-all duration-300 hover:scale-105"
                    onClick={handleAddToCart}
                >
                    {t('productDetails.addToCart')}
                </Button>
                <Button 
                    size="lg" 
                    className="w-full text-lg py-7 font-tech shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))] transition-all duration-300 hover:scale-105"
                    onClick={handleBuyNow}
                >
                    {t('productDetails.buyNow')}
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
