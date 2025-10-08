import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AvtoJap 54 – Страница не найдена'
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24 lg:py-32 flex flex-col justify-center items-center min-h-[calc(100vh-200px)]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center w-full">
        <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-center md:text-left order-2 md:order-1">
          <div className="space-y-2">
            <h1 className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-primary tracking-tight">
              404
            </h1>
            <div className="h-1 w-16 sm:w-20 lg:w-24 bg-primary mx-auto md:mx-0" />
          </div>
          <div className="space-y-2 sm:space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground">Вы свернули не туда</h2>
            <p className="text-base sm:text-lg lg:text-xl text-primary-foreground max-w-md mx-auto md:mx-0">
              Похоже, эта страница отправилась на японский аукцион раньше Вас. Давайте вернём Вас на правильный маршрут!
            </p>
          </div>
          <Button asChild className="w-full sm:w-auto">
            <Link href="/" className="inline-flex items-center gap-2">
              <Home className="w-4 h-4 sm:w-5 sm:h-5" />
              На главную
            </Link>
          </Button>
        </div>
        <div className="flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative w-full max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] aspect-[3/2]">
            <Image
              src="/not-found-decorative-element.webp"
              alt="Сломанный японский автомобиль 404"
              fill
              className="rounded-lg object-contain"
              sizes="(max-width: 640px) 280px, (max-width: 768px) 400px, (max-width: 1024px) 500px, 600px"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
