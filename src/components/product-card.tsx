'use client';

import Link from 'next/link';
import React, { useRef } from 'react';

import type { Perfume } from '@/lib/types';
import { cn, generateImagePath } from '@/lib/utils';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useTranslation } from './providers/language-provider';
import { Badge } from './ui/badge';
import { Star } from 'lucide-react';

interface ProductCardProps {
  perfume: Perfume;
  className?: string;
  hidePrice?: boolean;
}

const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  const { t } = useTranslation();
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className="h-4 w-4 text-primary fill-primary" />
        ))}
        {halfStar && <Star key="half" className="h-4 w-4 text-primary" style={{ clipPath: 'inset(0 50% 0 0)' }} fill="currentColor" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="h-4 w-4 text-primary/30 fill-transparent" />
        ))}
      </div>
      <span className="text-xs text-muted-foreground">({reviewCount})</span>
    </div>
  );
};


export function ProductCard({ perfume, className, hidePrice = false }: ProductCardProps) {
  const { t } = useTranslation();
  const linkRef = useRef<HTMLAnchorElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!linkRef.current) return;
    const { left, top, width, height } = linkRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;

    requestAnimationFrame(() => {
      if (linkRef.current) {
        linkRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) scale(1.05)`;
      }
    });
  };

  const onMouseLeave = () => {
    if (!linkRef.current) return;
    requestAnimationFrame(() => {
      if (linkRef.current) {
        linkRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
      }
    });
  };

  return (
    <Link 
        href={`/perfume/${perfume.id}`} 
        ref={linkRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="block group break-inside-avoid"
        style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s ease-out'
        }}
    >
      <Card 
        className={cn(
          'h-full flex flex-col overflow-hidden rounded-lg bg-card/50 backdrop-blur-lg border border-primary/20',
          {
            'group-hover:border-blue-500 group-hover:shadow-[0_0_30px_#3b82f6]': perfume.gender === 'Men',
            'group-hover:border-pink-500 group-hover:shadow-[0_0_30px_#ec4899]': perfume.gender === 'Women',
            'group-hover:border-green-500 group-hover:shadow-[0_0_30px_#22c55e]': perfume.gender === 'Unisex',
          },
          className
      )}>
        <CardContent className="p-0 relative [transform:translateZ(40px)]">
          {perfume.promotion && (
            <Badge variant="destructive" className="absolute top-3 right-3 z-10 bg-primary text-primary-foreground border-none shadow-lg">
              {perfume.promotion}
            </Badge>
          )}
          <div className="aspect-[4/5] overflow-hidden relative">
            <img
              src={generateImagePath(perfume.name)}
              alt={t(perfume.name)}
              className="w-full h-full object-cover transition-all duration-500 opacity-90 group-hover:opacity-100"
              onError={(e) => { (e.target as HTMLImageElement).src = '/images/default.jpg'; }}
            />
          </div>
        </CardContent>
        <CardFooter className="p-4 flex flex-col items-start flex-grow bg-transparent mt-auto [transform:translateZ(20px)]">
          <h3 className="font-luxury text-2xl font-bold uppercase tracking-wider">{t(perfume.name)}</h3>
          <div className="mt-1">
            <StarRating rating={perfume.rating} reviewCount={perfume.reviewCount} />
          </div>
          <p className="text-sm text-muted-foreground mt-2 flex-grow min-h-[40px] line-clamp-2">{t(perfume.description)}</p>
          {!hidePrice && (
            <div className="flex justify-between items-center w-full mt-3">
              <div className="flex items-baseline gap-2">
                <p className="font-luxury text-2xl font-bold text-accent drop-shadow-[0_0_8px_hsl(var(--accent))]">
                  {perfume.sizes[0].price.toFixed(2)} MAD
                </p>
                {perfume.sizes[0].originalPrice && perfume.sizes[0].originalPrice > 0 && (
                  <p className="text-sm font-luxury text-muted-foreground line-through">
                    {perfume.sizes[0].originalPrice.toFixed(2)} MAD
                  </p>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {perfume.sizes[0].size === 5 || perfume.sizes[0].size === 10
                  ? `${perfume.sizes[0].size}ml`
                  : t('productDetails.fullBottle')}
              </p>
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
