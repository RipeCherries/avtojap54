'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Slide1 from '@/components/hero/slide1';
import Slide2 from '@/components/hero/slide2';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevState) => (prevState === 0 ? 1 : 0));
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  const slides = [{ component: Slide1 }, { component: Slide2 }];

  return (
    <section className="relative min-h-[450px] w-full overflow-hidden md:min-h-[500px] lg:min-h-[550px]">
      {slides.map((slide, index) => {
        const SlideComponent = slide.component;
        return (
          <div
            key={index}
            className={cn(
              'absolute inset-0 transition-all duration-1000 ease-in-out',
              currentSlide === index && 'translate-x-0 opacity-100',
              index < currentSlide && '-translate-x-full opacity-0',
              index > currentSlide && 'translate-x-full opacity-0'
            )}
          >
            <SlideComponent />
          </div>
        );
      })}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 space-x-2 sm:bottom-6 md:bottom-8 sm:space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              'h-2.5 w-2.5 cursor-pointer rounded-full transition-all duration-300 sm:h-3 sm:w-3',
              currentSlide === index ? 'scale-125 bg-white shadow-lg' : 'bg-white/40 hover:scale-110 hover:bg-white/60'
            )}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
