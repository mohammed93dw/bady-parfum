'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { addDoc, collection } from 'firebase/firestore';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useTranslation } from '@/components/providers/language-provider';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/components/providers/cart-provider';
import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function CheckoutPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { cartItems, total, subtotal, clearCart } = useCart();
  const router = useRouter();
  const firestore = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSchema = z.object({
    fullName: z.string().min(2, { message: t('checkout.validation.required') }),
    whatsappNumber: z.string().min(5, { message: t('checkout.validation.required') }),
    address: z.string().min(5, { message: t('checkout.validation.required') }),
    city: z.string().min(2, { message: t('checkout.validation.required') }),
    country: z.string().min(2, { message: t('checkout.validation.required') }),
    postalCode: z.string().min(2, { message: t('checkout.validation.required') }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      whatsappNumber: '',
      address: '',
      city: '',
      country: 'Morocco',
      postalCode: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore || cartItems.length === 0) return;
    setIsSubmitting(true);

    const orderData = {
      ...values,
      userId: 'anonymous', // For guest checkouts
      items: cartItems.map(item => ({
        productId: item.perfume.id,
        productName: item.perfume.name,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
      })),
      subtotal,
      total,
      status: 'Processing',
      createdAt: new Date(),
    };

    const ordersCollection = collection(firestore, 'orders');
    
    addDoc(ordersCollection, orderData)
      .then(() => {
        toast({
          title: t('checkout.orderSuccessTitle'),
          description: t('checkout.orderSuccessDescription'),
        });
        clearCart();
        router.push('/');
      })
      .catch((serverError) => {
        const permissionError = new FirestorePermissionError({
            path: ordersCollection.path,
            operation: 'create',
            requestResourceData: orderData
        });
        errorEmitter.emit('permission-error', permissionError);
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: "Could not place your order. Please try again later.",
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container py-16 md:py-32">
        <h1 className="font-tech text-6xl md:text-8xl font-black uppercase tracking-widest drop-shadow-[0_0_20px_hsl(var(--primary))] mb-16 text-center">
          {t('checkout.title')}
        </h1>

        <Card className="max-w-4xl mx-auto bg-card/50 backdrop-blur-lg border border-primary/30 p-8 md:p-12">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <h2 className="font-luxury text-3xl font-bold uppercase tracking-wider mb-6 border-b border-primary/30 pb-3">{t('checkout.shippingInfo')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-widest text-muted-foreground">{t('checkout.fullName')}</FormLabel>
                        <FormControl>
                          <Input placeholder={t('checkout.fullNamePlaceholder')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsappNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-widest text-muted-foreground">{t('checkout.whatsappNumber')}</FormLabel>
                        <FormControl>
                          <Input placeholder={t('checkout.whatsappNumberPlaceholder')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm uppercase tracking-widest text-muted-foreground">{t('checkout.address')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('checkout.addressPlaceholder')} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-widest text-muted-foreground">{t('checkout.city')}</FormLabel>
                        <FormControl>
                          <Input placeholder={t('checkout.cityPlaceholder')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-widest text-muted-foreground">{t('checkout.country')}</FormLabel>
                        <FormControl>
                          <Input placeholder={t('checkout.countryPlaceholder')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="postalCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-widest text-muted-foreground">{t('checkout.postalCode')}</FormLabel>
                        <FormControl>
                          <Input placeholder={t('checkout.postalCodePlaceholder')} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              
              <Button type="submit" size="lg" className="w-full text-lg py-7 shadow-[0_0_15px_hsl(var(--primary))] hover:shadow-[0_0_25px_hsl(var(--primary))] transition-all duration-300 hover:scale-105" disabled={isSubmitting || cartItems.length === 0}>
                  {isSubmitting ? <Loader2 className="h-6 w-6 animate-spin" /> : t('checkout.placeOrder')}
              </Button>
            </form>
          </Form>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
