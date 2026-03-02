'use client';
import { useState, useMemo } from 'react';
import { ProductGrid } from '@/components/product-grid';
import { ProductFilters } from '@/components/product-filters';
import type { Perfume } from '@/lib/types';
import { useTranslation } from './providers/language-provider';

export function ProductListing({ perfumes }: { perfumes: Perfume[] }) {
  const { t } = useTranslation();
  const [types, setTypes] = useState<string[]>([]);
  const [genders, setGenders] = useState<string[]>([]);
  const [sizes, setSizes] = useState<(number | string)[]>([]);

  const filteredPerfumes = useMemo(() => {
    return perfumes.filter((perfume: Perfume) => {
      const typeMatch = types.length === 0 || types.includes(perfume.fragranceType);
      const genderMatch = genders.length === 0 || genders.includes(perfume.gender);
      
      const sizeMatch = sizes.length === 0 || perfume.sizes.some(s => {
        if (sizes.includes('Parfum Complet') && s.size !== 5 && s.size !== 10) {
          return true;
        }
        if (sizes.includes(s.size)) {
          return true;
        }
        return false;
      });

      return typeMatch && genderMatch && sizeMatch;
    });
  }, [perfumes, types, genders, sizes]);

  return (
    <section id="products" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-16">
            <h2 className="font-luxury text-5xl md:text-7xl font-bold uppercase tracking-widest text-accent drop-shadow-[0_0_15px_hsl(var(--accent))]">
                {t('home.discoverOurTreasures')}
            </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-8 gap-y-12">
            <aside className="lg:col-span-1">
                <div className="sticky top-24">
                    <ProductFilters
                        types={types}
                        setTypes={setTypes}
                        genders={genders}
                        setGenders={setGenders}
                        sizes={sizes}
                        setSizes={setSizes}
                    />
                </div>
            </aside>
            <main className="lg:col-span-3">
                <ProductGrid perfumes={filteredPerfumes} />
            </main>
        </div>
      </div>
    </section>
  );
}
