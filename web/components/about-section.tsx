'use client';

import React, { useState } from 'react';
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
      <div className="flex items-center space-x-4">
        <Icon className="h-16 w-16 text-primary" />
        <div className="space-y-2">
          <h4 className="text-xl font-bold text-primary">{title}</h4>
          <p>{description}</p>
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
    <section id="about" className="px-8 py-8">
      <div className="mb-16 grid items-center gap-12 lg:grid-cols-2">
        {/* Текст */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-balance text-primary">
            Ваш надежный партнер в мире японских автомобилей
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-primary-foreground text-justify">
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
        <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-card">
          <Image
            src="/about-section-decorative-element.webp"
            alt="Японские автомобили на аукционе"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
      {/* Преимущества (Desktop) */}
      <div className="hidden md:grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {advantages.map((advantage, index) => (
          <AdvantageCard key={index} {...advantage} />
        ))}
      </div>
      {/* Преимущества (Mobile) */}
      <div className="block md:hidden">
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {advantages.map((advantage, index) => (
                <div key={index} className="w-full flex-shrink-0 px-2">
                  <AdvantageCard {...advantage} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <Button variant="outline" onClick={prevSlide} className="h-10 w-10 border-2 border-primary bg-transparent">
              <ChevronLeft className="h-4 w-4 text-primary" />
            </Button>
            <div className="flex space-x-2">
              {advantages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-primary' : 'bg-white'
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" onClick={nextSlide} className="h-10 w-10 border-2 border-primary bg-transparent">
              <ChevronRight className="h-4 w-4 text-primary" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
