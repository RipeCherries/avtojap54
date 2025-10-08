'use client';

import { Search, FileCheck, Gavel, Ship, Anchor, FileText, Car, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const ProcessSection = () => {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  const toggleStep = (index: number) => {
    setExpandedStep(expandedStep === index ? null : index);
  };

  const steps = [
    {
      number: '01',
      title: 'Консультация и подбор авто',
      description:
        'Вы оставляете заявку на сайте или связываетесь с нашим менеджером удобным способом — по телефону, в мессенджере или через социальные сети.\n' +
        'Мы детально уточняем ваши пожелания: предпочитаемые марки, модели, комплектации, год выпуска, пробег, тип кузова, объем двигателя и допустимый бюджет.\n' +
        'При необходимости консультируем по популярным вариантам, объясняем особенности японских аукционов, уровень оценок и рекомендуем оптимальные автомобили по соотношению цены и качества.',
      icon: Search
    },
    {
      number: '02',
      title: 'Проверка и анализ аукционных листов',
      description:
        'После получения подходящих вариантов наши специалисты проводят глубокий анализ аукционных листов. Мы проверяем не только общую оценку, но и каждую деталь: наличие повреждений, состояние кузова, салона, двигателя и ходовой части.\n' +
        'При необходимости запрашиваем дополнительные фото и комментарии от аукционного инспектора.\n' +
        'Вы получаете прозрачную оценку рисков и подробное заключение, чтобы принять взвешенное решение о покупке.',
      icon: FileCheck
    },
    {
      number: '03',
      title: 'Участие в аукционе и покупка',
      description:
        'После вашего одобрения мы выставляем ставку на выбранный автомобиль. В случае выигрыша вы получаете подтверждение покупки и оплачиваете автомобиль в банке.',
      icon: Gavel
    },
    {
      number: '04',
      title: 'Доставка и оформление в Японии',
      description:
        'Мы организуем внутреннюю логистику до порта, оформляем экспортные документы и страхуем автомобиль перед отправкой.',
      icon: Ship
    },
    {
      number: '05',
      title: 'Морская доставка в Россию',
      description:
        'Автомобиль отправляется морем в выбранный порт. Вы можете отслеживать весь путь и получать уведомления о статусе доставки.',
      icon: Anchor
    },
    {
      number: '06',
      title: 'Таможенное оформление',
      description:
        'Наши специалисты проходят все этапы таможни, оплачивают пошлины и готовят авто к постановке на учет.',
      icon: FileText
    },
    {
      number: '07',
      title: 'Получение автомобиля',
      description:
        'После прохождения всех этапов таможенного оформления автомобиль доставляется на нашу площадку для финальной проверки.\n' +
        'Оплату растаможки вы производите самостоятельно в банке или через таможенного представителя.\n' +
        'Мы проводим предпродажную подготовку — технический осмотр, мойку, полировку, проверку жидкостей и аккумулятора.\n' +
        'При необходимости выполняем замену масла и фильтров.\n' +
        'Затем автомобиль передается вам с полным пакетом документов, готовый к постановке на учет. Вы можете забрать его лично или заказать доставку до вашего города.',
      icon: Car
    }
  ];

  return (
    <section id="process" className="px-4 pb-8 sm:px-6 md:px-8 lg:px-12 sm:pb-12 md:pb-16">
      <div className="mx-auto max-w-8xl">
        {/* Заголовок */}
        <div className="mb-6 text-center sm:mb-8 md:mb-10">
          <h2 className="mb-2 text-2xl font-bold text-primary sm:mb-3 sm:text-3xl md:text-4xl lg:text-5xl">
            Путь Вашего авто из Японии
          </h2>
          <p className="mx-auto max-w-3xl text-sm text-primary-foreground sm:text-base md:text-lg">
            Прозрачный процесс доставки автомобилей от аукциона до вашего гаража
          </p>
        </div>

        <div className="flex flex-col gap-2 md:hidden">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isExpanded = expandedStep === index;
            const isFeatured = index === 6;

            return (
              <div
                key={index}
                onClick={() => toggleStep(index)}
                className={`cursor-pointer overflow-hidden rounded-lg border transition-all ${
                  isFeatured
                    ? 'border-primary bg-primary text-white'
                    : 'border-primary bg-white hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-3">
                    <div className={`inline-flex rounded-full p-2 ${isFeatured ? 'bg-white/20' : 'bg-primary/10'}`}>
                      <Icon className={`h-5 w-5 ${isFeatured ? 'text-white' : 'text-primary'}`} />
                    </div>
                    <div>
                      <div className={`text-xs font-semibold ${isFeatured ? 'text-white/70' : 'text-primary/70'}`}>
                        {step.number}
                      </div>
                      <h3 className={`text-sm font-bold ${isFeatured ? 'text-white' : 'text-primary'}`}>
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    } ${isFeatured ? 'text-white' : 'text-primary'}`}
                  />
                </div>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-3 pb-3 text-xs leading-relaxed ${
                        isFeatured ? 'text-white/90' : 'text-primary-foreground'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden grid-cols-1 gap-3 sm:grid-cols-2 md:grid md:gap-4 lg:grid-cols-4 lg:auto-rows-fr">
          {/* Первый этап */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl border border-primary bg-white p-4 transition-all hover:scale-[1.02] hover:border-primary/50 sm:col-span-2 sm:p-5 md:p-6 lg:order-1">
            <div className="absolute right-3 top-3 text-4xl font-bold text-primary opacity-20 sm:right-4 sm:top-4 sm:text-5xl md:text-6xl">
              {steps[0].number}
            </div>
            <div className="absolute right-0 top-0 h-12 w-12 rounded-bl-full bg-primary opacity-10 sm:h-16 sm:w-16" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 sm:mb-3 sm:p-3">
                <Search className="h-5 w-5 text-primary sm:h-6 sm:w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="mb-1.5 text-balance text-base font-bold text-primary sm:mb-2 sm:text-lg md:text-xl">
                {steps[0].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-primary-foreground sm:text-sm md:text-base">
                {steps[0].description}
              </p>
            </div>
          </div>

          {/* Второй этап */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl border border-primary bg-white p-4 transition-all hover:scale-[1.02] hover:border-primary/50 sm:col-span-2 sm:p-5 md:p-6 lg:order-2">
            <div className="absolute right-3 top-3 text-4xl font-bold text-primary opacity-20 sm:right-4 sm:top-4 sm:text-5xl md:text-6xl">
              {steps[1].number}
            </div>
            <div className="absolute right-0 top-0 h-12 w-12 rounded-bl-full bg-primary opacity-10 sm:h-16 sm:w-16" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 sm:mb-3 sm:p-3">
                <FileCheck className="h-5 w-5 text-primary sm:h-6 sm:w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="mb-1.5 text-balance text-base font-bold text-primary sm:mb-2 sm:text-lg md:text-xl">
                {steps[1].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-primary-foreground sm:text-sm md:text-base">
                {steps[1].description}
              </p>
            </div>
          </div>

          {/* Третий этап */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl border border-primary bg-white p-4 transition-all hover:scale-[1.02] hover:border-primary/50 sm:p-5 lg:order-3">
            <div className="absolute bottom-3 right-3 text-4xl font-bold text-primary opacity-20 sm:text-5xl">
              {steps[2].number}
            </div>
            <div className="absolute bottom-0 right-0 h-12 w-12 rounded-tl-full bg-primary opacity-10 sm:h-16 sm:w-16" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 sm:mb-3 sm:p-3">
                <Gavel className="h-5 w-5 text-primary sm:h-6 sm:w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="mb-1.5 text-balance text-sm font-bold text-primary sm:mb-2 sm:text-base md:text-lg">
                {steps[2].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-primary-foreground sm:text-sm">
                {steps[2].description}
              </p>
            </div>
          </div>

          {/* Четвёртый этап */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl border border-primary bg-white p-4 transition-all hover:scale-[1.02] hover:border-primary/50 sm:p-5 lg:order-4">
            <div className="absolute bottom-3 right-3 text-4xl font-bold text-primary opacity-20 sm:text-5xl">
              {steps[3].number}
            </div>
            <div className="absolute bottom-0 right-0 h-12 w-12 rounded-tl-full bg-primary opacity-10 sm:h-16 sm:w-16" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 sm:mb-3 sm:p-3">
                <Ship className="h-5 w-5 text-primary sm:h-6 sm:w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="mb-1.5 text-balance text-sm font-bold text-primary sm:mb-2 sm:text-base md:text-lg">
                {steps[3].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-primary-foreground sm:text-sm">
                {steps[3].description}
              </p>
            </div>
          </div>

          {/* Пятый этап */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl border border-primary bg-white p-4 transition-all hover:scale-[1.02] hover:border-primary/50 sm:p-5 lg:order-6">
            <div className="absolute bottom-3 right-3 text-4xl font-bold text-primary opacity-20 sm:text-5xl">
              {steps[4].number}
            </div>
            <div className="absolute bottom-0 right-0 h-12 w-12 rounded-tl-full bg-primary opacity-10 sm:h-16 sm:w-16" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 sm:mb-3 sm:p-3">
                <Anchor className="h-5 w-5 text-primary sm:h-6 sm:w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="mb-1.5 text-balance text-sm font-bold text-primary sm:mb-2 sm:text-base md:text-lg">
                {steps[4].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-primary-foreground sm:text-sm">
                {steps[4].description}
              </p>
            </div>
          </div>

          {/* Шестой этап */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl border border-primary bg-white p-4 transition-all hover:scale-[1.02] hover:border-primary/50 sm:p-5 lg:order-7">
            <div className="absolute bottom-3 right-3 text-4xl font-bold text-primary opacity-20 sm:text-5xl">
              {steps[5].number}
            </div>
            <div className="absolute bottom-0 right-0 h-12 w-12 rounded-tl-full bg-primary opacity-10 sm:h-16 sm:w-16" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-primary/10 p-2 sm:mb-3 sm:p-3">
                <FileText className="h-5 w-5 text-primary sm:h-6 sm:w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="mb-1.5 text-balance text-sm font-bold text-primary sm:mb-2 sm:text-base md:text-lg">
                {steps[5].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-primary-foreground sm:text-sm">
                {steps[5].description}
              </p>
            </div>
          </div>

          {/* Седьмой этап - Featured */}
          <div className="group relative cursor-pointer overflow-hidden rounded-xl bg-primary p-4 transition-all hover:scale-[1.02] sm:col-span-2 sm:p-5 md:p-6 lg:order-5 lg:row-span-2">
            <div className="absolute right-3 top-3 text-4xl font-bold text-white opacity-20 sm:right-4 sm:top-4 sm:text-5xl md:text-6xl">
              {steps[6].number}
            </div>
            <div className="absolute right-0 top-0 h-12 w-12 rounded-bl-full bg-white opacity-10 sm:h-16 sm:w-16 md:h-20 md:w-20" />
            <div className="relative">
              <div className="mb-2 inline-flex rounded-full bg-white/40 p-2 sm:mb-3 sm:p-3 md:p-4">
                <Car className="h-6 w-6 text-white sm:h-7 sm:w-7 md:h-8 md:w-8" />
              </div>
              <h3 className="mb-2 text-balance text-lg font-bold text-white sm:text-xl md:mb-3 md:text-2xl">
                {steps[6].title}
              </h3>
              <p className="text-pretty text-xs leading-relaxed text-white sm:text-sm md:text-base">
                {steps[6].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
