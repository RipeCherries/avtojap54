import React from 'react';
import Header from '@/components/header';
import { Montserrat } from 'next/font/google';
import './globals.css';
import Hero from '@/components/hero/hero';
import Footer from '@/components/footer';

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic']
});

export const metadata = {
  title: 'AvtoJap 54 – Японские авто под ключ в РФ',
  description:
    'AvtoJap 54 покупает автомобили на японских аукционах и доставляет их в Россию быстро и безопасно. Лучшие японские авто с прозрачной историей и выгодными условиями.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${montserrat.className}`}>
        <Header />
        <Hero />
        {children}
        <Footer />
      </body>
    </html>
  );
}
