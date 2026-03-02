import type { Perfume } from '@/lib/types';
import { ProductCard } from './product-card';
import { useTranslation } from './providers/language-provider';

interface ProductGridProps {
  perfumes: Perfume[];
}

export function ProductGrid({ perfumes }: ProductGridProps) {
  const { t } = useTranslation();

  if (perfumes.length === 0) {
    return <p className="text-center text-muted-foreground col-span-full h-full flex items-center justify-center">{t('productGrid.noResults')}</p>
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
      {perfumes.map((perfume) => (
        <ProductCard key={perfume.id} perfume={perfume} />
      ))}
    </div>
  );
}
