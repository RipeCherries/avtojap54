import type React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Calculator, DollarSign, FileText } from 'lucide-react';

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

const CalculatorSection = () => {
  const features = [
    {
      icon: Calculator,
      title: 'Точный расчёт',
      description: 'Рассчитайте таможенные пошлины с учётом всех параметров'
    },
    {
      icon: DollarSign,
      title: 'Прозрачное ценообразование',
      description: 'Детальная разбивка всех таможенных сборов и налогов'
    },
    {
      icon: FileText,
      title: 'Актуальные ставки',
      description: 'Расчёт по действующим таможенным тарифам'
    }
  ];

  return (
    <section id="calculator" className="relative px-4 pb-8 sm:px-6 md:px-8 lg:px-12 sm:pb-12 md:pb-16">
      {/* Фоновой декоративный элемент */}
      <div
        className="absolute top-0 left-0 hidden 2xl:block h-full w-full bg-contain opacity-50 bg-right bg-no-repeat"
        style={{ backgroundImage: "url('/calculator-section-decorative-element.webp')" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Заголовок */}
        <div className="mb-6 text-center sm:mb-8">
          <h2 className="mb-3 text-2xl font-bold text-primary sm:text-3xl md:mb-4 md:text-4xl">
            Калькулятор таможенных платежей
          </h2>
          <p className="mx-auto max-w-3xl px-4 text-base text-primary-foreground sm:px-0 sm:text-lg">
            Рассчитайте стоимость растаможки автомобиля из Японии
          </p>
        </div>
        {/* Основной блок */}
        <Card>
          <CardContent>
            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
              {/* Левая часть */}
              <div>
                <h3 className="mb-3 md:text-left text-center text-xl font-bold text-primary sm:text-2xl md:mb-4">
                  Удобство и точность
                </h3>
                <p className="mb-4 text-sm text-justify text-primary-foreground sm:text-base md:mb-6">
                  Калькулятор помогает быстро рассчитать все расходы на растаможку автомобиля. Вы получите понятный
                  отчёт со всеми платежами и сможете спланировать бюджет заранее.
                </p>
                <Button asChild className="w-full">
                  <a href="https://www.tks.ru/auto/calc/" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Перейти к расчёту
                  </a>
                </Button>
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

export default CalculatorSection;
