'use client';

import type React from 'react';
import { useState } from 'react';
import Image from 'next/image';
import { Shield, Clock, Award, Users, Truck, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface IAdvantage {
  icon: React.ElementType;
  title: string;
  description: string;
}

const AdvantageCard = ({ icon: Icon, title, description }: IAdvantage) => (
  <Card>
    <CardContent>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <Icon className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 text-primary flex-shrink-0" />
        <div className="space-y-1 sm:space-y-2">
          <h4 className="text-lg sm:text-xl font-bold text-primary">{title}</h4>
          <p className="text-sm sm:text-base leading-relaxed">{description}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const AboutSection = () => {
  const advantages = [
    {
      icon: Shield,
      title: 'Гарантия качества',
      description: 'Тщательная проверка каждого автомобиля перед покупкой на аукционе'
    },
    {
      icon: Clock,
      title: 'Быстрая доставка',
      description: 'Оптимизированная логистика обеспечивает доставку в кратчайшие сроки'
    },
    {
      icon: Award,
      title: 'Экспертность',
      description: 'Более 5 лет опыта работы с японскими автомобильными аукционами'
    },
    {
      icon: Users,
      title: 'Персональный подход',
      description: 'Индивидуальное сопровождение каждого клиента на всех этапах'
    },
    {
      icon: Truck,
      title: 'Полный сервис',
      description: 'От поиска автомобиля до доставки под ключ с оформлением документов'
    },
    {
      icon: CheckCircle,
      title: 'Прозрачность',
      description: 'Полная отчетность по всем этапам покупки и доставки автомобиля'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const nextSlide = () => {
    setCurrentSlide((prevState) => (prevState + 1) % advantages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prevState) => (prevState - 1 + advantages.length) % advantages.length);
  };

  return (
    <section id="about" className="px-4 py-8 sm:px-6 md:px-8 lg:px-12 sm:py-12 md:py-16">
      <div className="mb-8 sm:mb-12 md:mb-16 grid items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 lg:grid-cols-2">
        {/* Текст */}
        <div className="space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance text-primary">
            Ваш надежный партнер в мире японских автомобилей
          </h2>
          <div className="space-y-3 sm:space-y-4 text-base sm:text-lg leading-relaxed text-primary-foreground">
            <p>
              Мы специализируемся на покупке и доставке автомобилей с аукционов Японии. Наша команда экспертов обладает
              глубокими знаниями японского автомобильного рынка и многолетним опытом работы с аукционными домами.
            </p>
            <p>
              За годы работы мы помогли сотням клиентов найти автомобиль мечты, обеспечивая полное сопровождение от
              момента выбора до получения ключей. Наша миссия — сделать процесс покупки японского автомобиля максимально
              простым, прозрачным и выгодным для каждого клиента.
            </p>
          </div>
        </div>
        {/* Картинка */}
        <div className="relative aspect-video sm:aspect-[16/10] lg:aspect-[2/1] overflow-hidden rounded-xl bg-card">
          <Image
            src="/about-section-decorative-element.webp"
            alt="Японские автомобили на аукционе"
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
      {/* Преимущества (Desktop and Tablet) */}
      <div className="hidden sm:grid gap-4 sm:gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {advantages.map((advantage, index) => (
          <AdvantageCard key={index} {...advantage} />
        ))}
      </div>
      {/* Преимущества (Mobile) */}
      <div className="block sm:hidden">
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {advantages.map((advantage, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <AdvantageCard {...advantage} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={prevSlide}
              className="h-10 w-10 bg-transparent"
              aria-label="Предыдущее преимущество"
            >
              <ChevronLeft className="h-5 w-5 text-primary" />
            </Button>
            <div className="flex gap-2">
              {advantages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`cursor-pointer h-2.5 w-2.5 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-primary' : 'bg-white'
                  }`}
                  aria-label={`Перейти к преимуществу ${index + 1}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              onClick={nextSlide}
              className="h-10 w-10 bg-transparent"
              aria-label="Следующее преимущество"
            >
              <ChevronRight className="h-5 w-5 text-primary" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
