'use client';

import { ExternalLink, Car, Shield, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
      {/* Подложка на фон */}
      <div className="absolute inset-0 bg-background/70 md:bg-background/50"></div>
      <div className="relative z-10 flex flex-col justify-center h-full max-w-4xl px-6 sm:px-8">
        {/* Заголовок */}
        <h1 className="mb-4 text-3xl font-bold text-primary-foreground sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
          <span className="text-primary">
            Прозрачность
            <br />
          </span>
          на каждом этапе
        </h1>
        {/* Подзаголовок */}
        <p className="mb-6 max-w-full text-base font-medium text-primary-foreground sm:mb-8 sm:max-w-3xl sm:text-lg lg:text-xl">
          Ознакомьтесь с японскими аукционами: выберите автомобиль, изучите его историю и текущее состояние в режиме
          реального времени
        </p>
        <div className="mb-8 sm:mb-12">
          <Button>
            Перейти на аукцион
            <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>
        {/* Факты */}
        <div className="grid max-w-2xl grid-cols-3 gap-4 sm:gap-8 md:grid-cols-3">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="mb-2 rounded-full bg-primary p-2 backdrop-blur-sm sm:mb-3 sm:p-3">
                <stat.icon className="h-4 w-4 text-background sm:h-6 sm:w-6" />
              </div>
              <div className="text-lg font-bold text-primary-foreground sm:text-2xl">{stat.value}</div>
              <div className="text-center text-xs font-bold text-primary-foreground sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slide2;
