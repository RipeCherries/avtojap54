import { Calculator, Car, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Slide1 = () => {
  const stats = [
    { icon: Car, value: '100+', label: 'доставленных авто' },
    { icon: Clock, value: '5 лет', label: 'на рынке' },
    { icon: Shield, value: '100%', label: 'гарантия качества' }
  ];

  return (
    <div
      className="relative h-full w-full"
      style={{
        backgroundImage: `url('./slide-1-background.webp')`,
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
            Автомобили из Японии
            <br />
          </span>
          под ключ с гарантией
        </h1>
        {/* Подзаголовок */}
        <p className="mb-6 max-w-full text-base font-medium text-primary-foreground sm:mb-8 sm:max-w-3xl sm:text-lg lg:text-xl">
          Привозим авто на <span className="font-bold">30%</span> дешевле рынка с японского аукциона
        </p>
        <div className="mb-8 sm:mb-12">
          <Button>
            Получить расчёт
            <Calculator className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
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

export default Slide1;
