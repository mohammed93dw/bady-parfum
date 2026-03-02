'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product, Settings, Order } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Loader2, ShoppingCart, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBuying, setIsBuying] = useState(false);
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    phone: '',
    address: '',
  });
  const { toast } = useToast();

  useEffect(() => {
    const productsUnsubscribe = onSnapshot(
      query(collection(db, 'products'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[]);
        setLoading(false);
      }
    );

    const settingsUnsubscribe = onSnapshot(doc(db, 'settings', 'store'), (snapshot) => {
      if (snapshot.exists()) {
        setSettings(snapshot.data() as Settings);
      }
    });

    return () => {
      productsUnsubscribe();
      settingsUnsubscribe();
    };
  }, []);

  const handleBuyNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setIsBuying(true);

    try {
      await addDoc(collection(db, 'orders'), {
        ...orderForm,
        productId: selectedProduct.id,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      toast({
        title: 'Order Placed!',
        description: 'We will contact you soon for confirmation.',
      });
      setSelectedProduct(null);
      setOrderForm({ customerName: '', phone: '', address: '' });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } finally {
      setIsBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      {settings?.bannerText && (
        <div className="bg-primary text-primary-foreground py-2 text-center text-sm font-medium">
          {settings.bannerText}
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">{settings?.storeName || 'Store'}</h1>
          {settings?.whatsappNumber && (
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-green-600 font-medium"
            >
              <Phone className="h-4 w-4 mr-1" /> Contact Us
            </a>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden flex flex-col">
              <div className="relative h-64 w-full bg-gray-100">
                <Image
                  src={product.image || '/images/default.jpg'}
                  alt={product.name}
                  fill
                  className="object-cover"
                  onError={(e: any) => {
                    e.target.src = '/images/default.jpg';
                  }}
                />
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                <div className="text-sm text-gray-500 uppercase tracking-wider">{product.category}</div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-gray-600 line-clamp-3 text-sm">{product.description}</p>
                <div className="mt-4 text-xl font-bold text-primary">
                  {settings?.currency || '$'}{product.price.toFixed(2)}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => setSelectedProduct(product)}>
                  <ShoppingCart className="h-4 w-4 mr-2" /> Buy Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      {/* Buy Now Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Complete Your Order</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBuyNow} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">Full Name</Label>
              <Input
                id="customerName"
                value={orderForm.customerName}
                onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={orderForm.phone}
                onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Delivery Address</Label>
              <Input
                id="address"
                value={orderForm.address}
                onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                required
              />
            </div>
            <div className="bg-gray-50 p-3 rounded text-sm text-gray-600">
              Payment Method: <strong>Cash on Delivery</strong>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full" disabled={isBuying}>
                {isBuying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Place Order'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <footer className="bg-white border-t mt-12 py-8">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {settings?.storeName || 'Store'}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
