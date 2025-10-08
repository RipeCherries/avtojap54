'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Phone, Mail, X, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { useExchangeRates } from '@/hooks/useExchangeRates';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { rate, loading } = useExchangeRates('JPY');

  const onOpenMenuButtonClick = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  const navLinks = [
    { href: '/#about', label: 'О нас' },
    { href: '/#process', label: 'Процесс работы' },
    { href: '/#auction', label: 'Аукцион' },
    { href: '/#calculator', label: 'Таможенный калькулятор' },
    { href: '/#reviews', label: 'Отзывы' }
  ];

  return (
    <header className="relative w-full z-50">
      <div className="max-w-8xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 md:py-4">
        <div className="flex items-center justify-between gap-3 md:gap-4 lg:gap-6">
          {/* Логотип */}
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <Image
              src="/logo.webp"
              alt="AvtoJap54 логотип"
              width={65}
              height={35}
              priority
              className="w-12 sm:w-14 md:w-16 lg:w-[65px] h-auto"
            />
            <div className="flex flex-col">
              <h1 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-primary leading-tight">
                AVTOJAP 54
              </h1>
              <p className="text-[10px] sm:text-xs md:text-sm text-primary-foreground leading-tight">авто с аукциона Японии</p>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-medium text-sm 2xl:text-base text-primary-foreground transition-colors hover:text-primary whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
              <span className="text-[10px] sm:text-xs md:text-sm font-medium text-foreground whitespace-nowrap">
                RUB/JPY:
              </span>
              <span className="font-bold text-primary text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
                {loading ? '...' : rate ? `¥${rate.toFixed(2)}` : 'N/A'}
              </span>
            </div>

            <div className="hidden xl:flex flex-col text-sm gap-0.5">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-primary" />
                <a href="tel:+7-(923)-171-35-85" className="hover:text-primary transition-colors whitespace-nowrap">
                  +7-(923)-171-35-85
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-primary" />
                <a href="mailto:avtojap54@gmail.com" className="hover:text-primary transition-colors whitespace-nowrap">
                  avtojap54@gmail.com
                </a>
              </div>
            </div>

            <div className="hidden xl:flex gap-3">
              <a
                href="https://vk.com/avtojap54"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Image src="/vk-logo.webp" alt="Сообщество Вконтакте" width={32} height={32} priority />
              </a>
              <a
                href="https://t.me/avtojap54"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Image src="/tg-logo.webp" alt="Контакт Telegram" width={32} height={32} priority />
              </a>
              <a
                href="https://wa.me/79231713585"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Image src="/whatsapp-logo.webp" alt="Контакт WhatsApp" width={32} height={32} priority />
              </a>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={onOpenMenuButtonClick}
              className="xl:hidden flex-shrink-0 h-8 w-8 sm:h-9 sm:w-9 p-0 bg-transparent"
            >
              {isMenuOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed left-0 right-0 top-[60px] sm:top-[68px] md:top-[76px] bottom-0 bg-black/60 z-40 animate-in fade-in duration-200"
          onClick={onOpenMenuButtonClick}
        />
      )}

      {isMenuOpen && (
        <div className="fixed z-50 bg-background top-[60px] sm:top-[68px] md:top-[76px] left-0 right-0 border-t-2 border-primary shadow-lg animate-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-76px)] overflow-y-auto">
          <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6">
            {/* Navigation menu */}
            <nav className="flex flex-col gap-3 sm:gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={onOpenMenuButtonClick}
                  className="font-medium text-sm sm:text-base text-primary-foreground transition-colors hover:text-primary py-2 border-b border-border last:border-0"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 sm:gap-3 pt-4 sm:pt-6 mt-4 sm:mt-6 border-t-2 border-primary">
              <h3 className="text-xs sm:text-sm font-semibold text-primary tracking-wide">Контакты</h3>
              <div className="flex items-center gap-2 sm:gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="tel:+7-(923)-171-35-85" className="hover:text-primary transition-colors text-sm sm:text-base">
                  +7-(923)-171-35-85
                </a>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <a
                  href="mailto:avtojap54@gmail.com"
                  className="hover:text-primary transition-colors text-sm sm:text-base break-all"
                >
                  avtojap54@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-border">
              <h3 className="text-xs sm:text-sm font-semibold text-primary tracking-wide mb-3 sm:mb-4">
                Мы в соцсетях
              </h3>
              <div className="flex gap-4 sm:gap-6">
                <a
                  href="https://vk.com/avtojap54"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-80"
                >
                  <Image
                    src="/vk-logo.webp"
                    alt="Сообщество Вконтакте"
                    width={32}
                    height={32}
                    priority
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  />
                </a>
                <a
                  href="https://t.me/avtojap54"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-80"
                >
                  <Image
                    src="/tg-logo.webp"
                    alt="Контакт Telegram"
                    width={32}
                    height={32}
                    priority
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  />
                </a>
                <a
                  href="https://wa.me/79231713585"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-80"
                >
                  <Image
                    src="/whatsapp-logo.webp"
                    alt="Контакт WhatsApp"
                    width={32}
                    height={32}
                    priority
                    className="w-7 h-7 sm:w-8 sm:h-8"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
