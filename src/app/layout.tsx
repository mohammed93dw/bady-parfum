import './globals.css';
import { cn } from '@/lib/utils';
import { RootProviders } from '@/components/providers/root-providers';
import { Allura, Cinzel, Montserrat, Orbitron } from 'next/font/google';
import type { Metadata } from 'next';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-standard',
  display: 'swap',
  weight: ['400', '500', '700'],
});

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-tech',
  display: 'swap',
  weight: ['400', '700', '900'],
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-luxury',
  display: 'swap',
  weight: ['400', '700'],
});

const allura = Allura({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-logo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bady Parfum',
  description: 'Discover your signature scent.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={cn(
        montserrat.variable, 
        orbitron.variable, 
        cinzel.variable, 
        allura.variable
      )} 
      suppressHydrationWarning
    >
      <body className={cn('font-standard antialiased min-h-screen bg-background')}>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
