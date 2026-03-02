'use client';

import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/components/providers/cart-provider';
import { useTranslation } from '@/components/providers/language-provider';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { generateImagePath } from '@/lib/utils';

export default function CartPage() {
  const { t } = useTranslation();
  const { cartItems, removeFromCart, updateQuantity, subtotal, tax, total, cartCount } = useCart();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container py-16 md:py-24">
        <h1 className="font-tech text-6xl md:text-8xl font-black uppercase tracking-widest drop-shadow-[0_0_20px_hsl(var(--primary))] mb-12 text-center">
          {t('cart.title')}
        </h1>

        {cartCount > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <Card className="bg-card/50 backdrop-blur-lg border border-primary/30 p-6 space-y-6">
                {cartItems.map((item, index) => {
                    return (
                    <div key={item.id}>
                        {index > 0 && <Separator className="my-6 bg-primary/20" />}
                        <div className="flex flex-col sm:flex-row gap-6">
                          <div className="relative w-full sm:w-32 h-40 sm:h-32 rounded-md overflow-hidden border border-primary/30 shrink-0">
                            <img
                                src={generateImagePath(item.perfume.name)}
                                alt={t(item.perfume.name)}
                                className="w-full h-full object-cover"
                                onError={(e) => { (e.target as HTMLImageElement).src = '/images/default.jpg'; }}
                            />
                          </div>
                          <div className="flex-grow flex flex-col">
                            <h3 className="font-luxury text-2xl uppercase tracking-wider">{t(item.perfume.name)}</h3>
                            <p className="text-sm text-muted-foreground">
                                {item.size === 5 || item.size === 10 ? `${item.size}ml` : t('productDetails.fullBottle')}
                            </p>
                            <div className="flex items-center gap-4 mt-4">
                              <div className="flex items-center border border-primary/30 rounded-md overflow-hidden bg-background/50">
                                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-none hover:bg-primary/20" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                    <Minus className="h-4 w-4"/>
                                </Button>
                                <Input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                                    className="h-10 w-16 text-center border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                                 />
                                 <Button variant="ghost" size="icon" className="h-10 w-10 rounded-none hover:bg-primary/20" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                    <Plus className="h-4 w-4"/>
                                </Button>
                              </div>
                            </div>
                            <div className="flex-grow" />
                            <div className="flex justify-between items-end mt-4">
                                <p className="font-luxury text-2xl text-accent drop-shadow-[0_0_8px_hsl(var(--accent))]">
                                    {(item.price * item.quantity).toFixed(2)} MAD
                                </p>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                                    <Trash2 className="h-5 w-5" />
                                    <span className="sr-only">{t('cart.removeItem')}</span>
                                </Button>
                            </div>
                          </div>
                        </div>
                    </div>
                  )}
                )}
              </Card>
            </div>
            
            <div className="lg:col-span-1">
              <Card className="bg-card/50 backdrop-blur-lg border border-primary/30 p-6 sticky top-24">
                <h2 className="font-luxury text-3xl font-bold uppercase tracking-wider mb-6 border-b border-primary/30 pb-4">{t('cart.summary')}</h2>
                <div className="space-y-4 text-lg">
                    <div className="flex justify-between font-luxury">
                        <span className="text-muted-foreground">{t('cart.subtotal')}</span>
                        <span>{subtotal.toFixed(2)} MAD</span>
                    </div>
                    <div className="flex justify-between font-luxury">
                        <span className="text-muted-foreground">{t('cart.shipping')}</span>
                        <span>{t('cart.shippingValue')}</span>
                    </div>
                    <div className="flex justify-between font-luxury">
                        <span className="text-muted-foreground">{t('cart.taxes')}</span>
                        <span>{tax.toFixed(2)} MAD</span>
                    </div>
                    <Separator className="my-4 bg-primary/30" />
                    <div className="flex justify-between text-2xl font-bold">
                        <span className="font-luxury uppercase tracking-wider">{t('cart.total')}</span>
                        <span className="font-luxury text-accent drop-shadow-[0_0_8px_hsl(var(--accent))]">{total.toFixed(2)} MAD</span>
                    </div>
                </div>
                <Button size="lg" asChild className="w-full mt-8 text-lg py-7 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))] transition-shadow duration-300">
                    <Link href="/checkout">{t('cart.checkout')}</Link>
                </Button>
              </Card>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-luxury text-4xl text-muted-foreground mb-8">{t('cart.empty')}</p>
            <Button size="lg" asChild className="font-tech text-lg py-7 px-10 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_30px_hsl(var(--primary))] transition-all duration-300 hover:scale-105">
                <Link href="/#products">{t('home.discoverOurTreasures')}</Link>
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
