import React from 'react';
import Header from '@/components/header';
import { Montserrat } from 'next/font/google';
import './globals.css';
import Hero from '@/components/hero/hero';
import Footer from '@/components/footer';
import type { Metadata, Viewport } from 'next';

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic']
});

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  title: {
    default: 'AvtoJap 54 — Японские авто под ключ | Доставка из Японии в Россию',
    template: '%s | AvtoJap 54'
  },
  description:
    'AvtoJap 54 — покупка и доставка автомобилей с аукционов Японии под ключ в Россию. Более 100 доставленных авто, 5 лет на рынке. Прозрачная история, выгодные условия, гарантия качества. Новосибирск.',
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
    'праворульные автомобили',
    'авто из Японии Новосибирск',
    'японские авто Новосибирск',
    'растаможка авто из Японии'
  ],
  authors: [{ name: 'AvtoJap 54', url: 'https://avtojap54.ru' }],
  creator: 'AvtoJap 54',
  publisher: 'AvtoJap 54',
  metadataBase: new URL('https://avtojap54.ru'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  openGraph: {
    title: 'AvtoJap 54 — Японские авто под ключ | Доставка из Японии в Россию',
    description:
      'Покупаем авто на аукционах Японии и доставляем в Россию под ключ. Более 100 авто, 5 лет на рынке. Надёжно, быстро и выгодно.',
    url: 'https://avtojap54.ru',
    siteName: 'AvtoJap 54',
    locale: 'ru_RU',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AvtoJap 54 — Японские авто под ключ',
    description: 'Покупаем авто на аукционах Японии и доставляем в Россию под ключ. Надёжно, быстро и выгодно.'
  },
  alternates: {
    canonical: 'https://avtojap54.ru'
  },
  category: 'Автомобили, импорт, аукционы',
  other: {
    'yandex-verification': '8afeb5e21602bda0',
    'geo.region': 'RU-NVS',
    'geo.placename': 'Novosibirsk',
    'geo.position': '55.0084;82.9346',
    ICBM: '55.0084, 82.9346'
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  name: 'AvtoJap 54',
  url: 'https://avtojap54.ru',
  logo: 'https://avtojap54.ru/footer-logo.webp',
  description:
    'Покупка и доставка автомобилей с аукционов Японии под ключ в Россию. Более 100 доставленных авто, 5 лет на рынке.',
  telephone: '+7-923-171-35-85',
  email: 'avtojap54@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ул. Мясниковой, 20',
    addressLocality: 'Новосибирск',
    addressRegion: 'Новосибирская область',
    postalCode: '630000',
    addressCountry: 'RU'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 55.0084,
    longitude: 82.9346
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00',
    closes: '23:00'
  },
  sameAs: ['https://vk.com/avtojap54', 'https://t.me/avtojap54', 'https://wa.me/79231713585'],
  areaServed: {
    '@type': 'Country',
    name: 'Россия'
  },
  priceRange: '$$'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className={`${montserrat.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>
          <Hero />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
