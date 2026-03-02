'use client';

import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "./providers/language-provider";
import type { Category, SiteSettings } from "@/lib/types";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useDoc } from "@/firebase/firestore/use-doc";
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useFirestore } from "@/firebase";
import { Skeleton } from "@/components/ui/skeleton";

const GENDERS = ['Women', 'Men', 'Unisex'];

interface ProductFiltersProps {
  types: string[];
  setTypes: (types: string[]) => void;
  genders: string[];
  setGenders: (genders: string[]) => void;
  sizes: (number | string)[];
  setSizes: (sizes: (number | string)[]) => void;
  className?: string;
}

export function ProductFilters({
  types,
  setTypes,
  genders,
  setGenders,
  sizes,
  setSizes,
  className
}: ProductFiltersProps) {
  const { t } = useTranslation();
  const firestore = useFirestore();

  const categoriesQuery = useMemo(() => firestore ? query(collection(firestore, 'categories'), orderBy('name')) : null, [firestore]);
  const { data: categories, loading: loadingCategories } = useCollection<Category>(categoriesQuery);

  const settingsRef = useMemo(() => firestore ? doc(firestore, 'settings', 'site') : null, [firestore]);
  const { data: settings, loading: loadingSettings } = useDoc<SiteSettings>(settingsRef);
  const sizeFilters = useMemo(() => settings?.sizeFilters?.sort((a, b) => a - b) || [], [settings]);


  const handleToggle = <T extends string | number>(setter: (value: T[]) => void, currentValues: T[], value: T) => {
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    setter(newValues as any);
  };

  const handleClearFilters = () => {
    setTypes([]);
    setGenders([]);
    setSizes([]);
  };

  const hasActiveFilters = types.length > 0 || genders.length > 0 || sizes.length > 0;

  return (
    <Card className={cn('bg-card/50 backdrop-blur-lg border border-primary/20 p-4 md:p-6 mb-12', className)}>
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-luxury uppercase tracking-widest text-accent mb-3 text-sm">{t('productFilters.fragranceType')}</h3>
          <div className="flex flex-wrap gap-2">
            {loadingCategories && (
              <>
                <Skeleton className="h-10 w-20" />
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-28" />
              </>
            )}
            {categories && categories.map(type => (
              <Button
                key={type.id}
                variant={types.includes(type.name) ? "default" : "outline"}
                onClick={() => handleToggle(setTypes, types, type.name)}
                className={cn(
                  'transition-all duration-300 border-primary/50',
                  types.includes(type.name)
                    ? "shadow-[0_0_15px_hsl(var(--primary))]"
                    : "hover:bg-primary/10 hover:text-primary"
                )}
              >
                {t(`perfumes.fragranceTypes.${type.name}`, { defaultValue: type.name })}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-luxury uppercase tracking-widest text-accent mb-3 text-sm">{t('productFilters.gender')}</h3>
          <div className="flex flex-wrap gap-2">
            {GENDERS.map(gender => (
              <Button
                key={gender}
                variant={genders.includes(gender) ? "default" : "outline"}
                onClick={() => handleToggle(setGenders, genders, gender)}
                className={cn(
                  'transition-all duration-300 border-primary/50',
                  genders.includes(gender)
                    ? "shadow-[0_0_15px_hsl(var(--primary))]"
                    : "hover:bg-primary/10 hover:text-primary"
                )}
              >
                {t(`perfumes.genders.${gender}`)}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-luxury uppercase tracking-widest text-accent mb-3 text-sm">{t('productFilters.size')}</h3>
           <div className="flex flex-wrap gap-2">
           {loadingSettings && (
              <>
                <Skeleton className="h-10 w-16" />
                <Skeleton className="h-10 w-16" />
                <Skeleton className="h-10 w-16" />
              </>
            )}
            {sizeFilters.map(size => (
              <Button
                key={size}
                variant={sizes.includes(size) ? "default" : "outline"}
                onClick={() => handleToggle(setSizes, sizes, size)}
                className={cn(
                  'transition-all duration-300 border-primary/50',
                  sizes.includes(size)
                    ? "shadow-[0_0_15px_hsl(var(--primary))]"
                    : "hover:bg-primary/10 hover:text-primary"
                )}
              >
                {size}ml
              </Button>
            ))}
            <Button
              key="parfum-complet"
              variant={sizes.includes('Parfum Complet') ? "default" : "outline"}
              onClick={() => handleToggle(setSizes, sizes, 'Parfum Complet')}
              className={cn(
                'transition-all duration-300 border-primary/50',
                sizes.includes('Parfum Complet')
                  ? "shadow-[0_0_15px_hsl(var(--primary))]"
                  : "hover:bg-primary/10 hover:text-primary"
              )}
            >
              {t('productDetails.fullBottle')}
            </Button>
          </div>
        </div>
        {hasActiveFilters && (
          <div className="pt-4 border-t border-primary/20">
            <Button variant="ghost" onClick={handleClearFilters} className="text-muted-foreground hover:text-destructive">
                <X className="mr-2 h-4 w-4" />
                {t('productFilters.clearFilters')}
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
