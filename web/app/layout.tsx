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
    'AvtoJap 54 покупает автомобили на японских аукционах и доставляет их в Россию быстро и безопасно. Лучшие японские авто с прозрачной историей и выгодными условиями.',
  keywords: [
    'японские автомобили',
    'авто из Японии',
    'аукционы Японии',
    'автоподбор из Японии',
    'доставка авто из Японии',
    'купить авто из Японии',
    'AvtoJap 54',
    'авто под ключ',
    'импорт авто в Россию',
    'праворульные автомобили'
  ],
  authors: [{ name: 'AvtoJap 54', url: 'https://avtojap54.ru' }],
  creator: 'AvtoJap 54',
  publisher: 'AvtoJap 54',
  metadataBase: new URL('https://avtojap54.ru'),
  openGraph: {
    title: 'AvtoJap 54 – Японские авто под ключ в РФ',
    description:
      'Покупаем авто на аукционах Японии и доставляем в Россию под ключ. Надёжно, быстро и выгодно.',
    url: 'https://avtojap54.ru',
    siteName: 'AvtoJap 54',
    locale: 'ru_RU',
    type: 'website',
  },
  themeColor: '#ffffff',
  alternates: {
    canonical: 'https://avtojap54.ru'
  },
  category: 'Автомобили, импорт, аукционы'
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
