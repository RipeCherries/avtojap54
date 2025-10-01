'use client';

import type React from 'react';
import { useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Eye, Search, CheckCircle } from 'lucide-react';

const aucUrl = process.env.NEXT_PUBLIC_AUC_URL!;
const aucUsername = process.env.NEXT_PUBLIC_AUC_USERNAME!;
const aucPassword = process.env.NEXT_PUBLIC_AUC_PASSWORD!;

interface IFeature {
  icon: React.ElementType;
  title: string;
  description: string;
}

const Feature = ({ icon: Icon, title, description }: IFeature) => (
  <div className="flex items-start space-x-3">
    <Icon className="mt-1 h-5 w-5 flex-shrink-0 text-primary sm:h-6 sm:w-6" />
    <div>
      <h4 className="text-sm font-bold text-primary sm:text-base">{title}</h4>
      <p className="text-xs text-primary-foreground sm:text-sm">{description}</p>
    </div>
  </div>
);

const AuctionSection = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const features = [
    {
      icon: Eye,
      title: 'Актуальные лоты',
      description: 'Просмотреть актуальные лоты и цены в реальном времени'
    },
    {
      icon: Search,
      title: 'Детальное сравнение',
      description: 'Сравнить модели, пробег, состояние и фотографии'
    },
    {
      icon: CheckCircle,
      title: 'Персональный отбор',
      description: 'Отобрать понравившиеся варианты для дальнейшей покупки'
    }
  ];

  const handleButtonClick = () => {
    formRef.current?.submit();
  };

  return (
    <section id="auction" className="relative px-4 py-8 sm:px-6 md:px-8 lg:py-12">
      {/* Фоновой декоративный элемент */}
      <div
        className="absolute top-0 right-[30%] hidden h-full w-full bg-contain bg-left bg-no-repeat md:block"
        style={{ backgroundImage: "url('/auction-decorative-element.webp')" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Заголовок */}
        <div className="mb-6 text-center sm:mb-8">
          <h2 className="mb-3 text-2xl font-bold text-primary sm:text-3xl md:mb-4 md:text-4xl">
            Прямой доступ к японскому аукциону
          </h2>
          <p className="mx-auto max-w-3xl px-4 text-base text-primary-foreground sm:px-0 sm:text-lg">
            Хотите лично убедиться в широком выборе автомобилей?
          </p>
        </div>
        {/* Основной блок */}
        <Card className="mb-8">
          <CardContent className="px-4 sm:px-6 md:px-8">
            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
              {/* Левая часть */}
              <div>
                <h3 className="mb-3 md:text-left text-center text-xl font-bold text-primary sm:text-2xl md:mb-4">
                  Полная прозрачность выбора
                </h3>
                <p className="mb-4 text-sm text-justify text-primary-foreground sm:text-base md:mb-6">
                  Мы предоставляем прямую ссылку на официальный сайт японского аукциона. Это позволит Вам получить
                  полную прозрачность и уверенность в выборе будущего автомобиля.
                </p>
                <Button
                  size="lg"
                  onClick={handleButtonClick}
                  className="w-full cursor-pointer bg-primary px-6 py-3 font-bold text-background sm:w-auto sm:px-8"
                >
                  <ExternalLink className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Перейти на аукцион
                </Button>
                {/* Скрытая форма */}
                <form ref={formRef} method="POST" target="_blank" action={aucUrl} style={{ display: 'none' }}>
                  <input type="hidden" name="username" value={aucUsername} />
                  <input type="hidden" name="password" value={aucPassword} />
                  <input type="hidden" name="Submit" value="Sign in" />
                </form>
              </div>
              {/* Правая часть: преимущества */}
              <div className="space-y-3 sm:space-y-4">
                {features.map((feature, index) => (
                  <Feature key={index} {...feature} />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AuctionSection;
