'use client';

import { ExternalLink, Car, Shield, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Slide2 = () => {
  const stats = [
    { icon: ExternalLink, value: '24/7', label: 'доступ к аукциону' },
    { icon: Car, value: '1000+', label: 'авто ежедневно' },
    { icon: Shield, value: 'Полная', label: 'прозрачность' }
  ];

  return (
    <div
      className="relative h-full w-full"
      style={{
        backgroundImage: `url('./slide-2-background.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-background/75 md:bg-background/60"></div>
      <div className="relative z-10 flex flex-col justify-center h-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12">
        <h1 className="mb-2 text-2xl font-bold leading-tight text-primary-foreground sm:mb-3 sm:text-3xl md:text-4xl lg:mb-4 lg:text-5xl xl:text-6xl">
          <span className="text-primary">
            Прозрачность
            <br />
          </span>
          на каждом этапе
        </h1>
        <p className="mb-3 max-w-full text-sm font-medium leading-relaxed text-primary-foreground sm:mb-4 sm:max-w-2xl sm:text-base md:text-lg lg:mb-5 lg:max-w-3xl lg:text-xl">
          Ознакомьтесь с японскими аукционами: выберите автомобиль, изучите его историю и текущее состояние в режиме
          реального времени
        </p>
        <div className="mb-4 sm:mb-5 lg:mb-6">
          <Button asChild className="h-10 text-sm sm:h-11 sm:text-base">
            <Link href="/#auction" className="inline-flex items-center gap-2">
              Перейти на аукцион
              <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </Button>
        </div>
        <div className="grid max-w-2xl grid-cols-3 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="mb-1.5 rounded-full bg-primary p-2 backdrop-blur-sm sm:mb-2 sm:p-2.5 md:p-3">
                <stat.icon className="h-4 w-4 text-background sm:h-5 sm:w-5 md:h-6 md:w-6" />
              </div>
              <div className="text-base font-bold text-primary-foreground sm:text-xl md:text-2xl lg:text-3xl">
                {stat.value}
              </div>
              <div className="text-center text-[10px] font-bold leading-tight text-primary-foreground sm:text-xs md:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slide2;
