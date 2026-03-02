'use client';
import { useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { doc, type DocumentReference } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ProductDetails } from '@/components/perfume/product-details';
import { useFirestore } from '@/firebase';
import { useDoc } from '@/firebase/firestore/use-doc';
import type { Perfume } from '@/lib/types';

export default function PerfumePage() {
  const params = useParams<{ id: string }>();
  const firestore = useFirestore();
  const perfumeRef = useMemo(() => 
    firestore && params.id
      ? doc(firestore, 'products', params.id) as DocumentReference<Perfume> 
      : null, 
    [firestore, params.id]
  );
  const { data: perfume, loading } = useDoc<Perfume>(perfumeRef);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    )
  }

  if (!perfume) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 md:py-24">
          <div className="container">
            {perfume && <ProductDetails perfume={perfume} />}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
