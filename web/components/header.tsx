'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Phone, Mail, X, Menu } from 'lucide-react';

import { useExchangeRates } from '@/hooks/useExchangeRates';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { rate, loading } = useExchangeRates('JPY');

  const onOpenMenuButtonClick = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  return (
    <header className="relative px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between">
      {/* Логотип */}
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.webp" alt="AvtoJap54 логотип" width={65} height={35} priority />
        <div className="flex flex-col">
          <h1 className="text-sm md:text-base lg:text-lg font-bold text-primary">AVTOJAP 54</h1>
          <p className="text-xs md:text-sm text-primary-foreground">авто из Японии</p>
        </div>
      </Link>
      {/* Меню (Desktop) */}
      <nav className="hidden items-center gap-6 lg:flex">
        <Link href="/#about" className="font-medium text-primary-foreground transition-colors hover:text-primary">
          О нас
        </Link>
        <Link href="/#process" className="font-medium text-primary-foreground transition-colors hover:text-primary">
          Процесс работы
        </Link>
        <Link href="/#auction" className="font-medium text-primary-foreground transition-colors hover:text-primary">
          Аукцион
        </Link>
        <Link href="/#calculator" className="font-medium text-primary-foreground transition-colors hover:text-primary">
          Таможенный калькулятор
        </Link>
        <Link href="/#reviews" className="font-medium text-primary-foreground transition-colors hover:text-primary">
          Отзывы
        </Link>
      </nav>
      {/* Курс иены (Desktop) */}
      <div className="hidden md:flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium text-foreground">RUB / JPY:</span>
        <span className="font-bold text-primary">{loading ? '...' : rate ? `¥${rate.toFixed(2)}` : 'Нет данных'}</span>
      </div>
      {/* Контакты (Desktop) */}
      <div className="hidden lg:flex flex-col text-sm">
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-primary" />
          <a href="tel:+7-(923)-171-35-85" className="hover:text-primary">
            +7-(923)-171-35-85
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-primary" />
          <a href="mailto:avtojap54@gmail.com" className="hover:text-primary">
            avtojap54@gmail.com
          </a>
        </div>
      </div>
      {/* Социальные сети (Desktop) */}
      <div className="hidden lg:flex gap-4">
        <a href="https://vk.com/avtojap54" target="_blank" rel="noopener noreferrer">
          <Image src="/vk-logo.webp" alt="Сообщество Вконтакте" width={32} height={32} priority />
        </a>
        <a href="" target="_blank" rel="noopener noreferrer">
          <Image src="/tg-logo.webp" alt="Контакт Telegram" width={32} height={32} priority />
        </a>
        <a href="https://wa.me/79231713585" target="_blank" rel="noopener noreferrer">
          <Image src="/whatsapp-logo.webp" alt="Контакт WhatsApp" width={32} height={32} priority />
        </a>
      </div>
      {/* Кнопка открытия меню (Mobile) */}
      <Button variant="outline" size="sm" onClick={onOpenMenuButtonClick} className="lg:hidden block">
        {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>
      {/* Mobile */}
      {isMenuOpen && (
        <div className="absolute z-20 bg-background/90 top-full left-0 w-full border-t-2 border-b-2 border-primary flex flex-col p-4 gap-4 lg:hidden">
          {/* Меню */}
          <Link href="/#about" onClick={onOpenMenuButtonClick} className="font-medium hover:text-primary">
            О нас
          </Link>
          <Link href="/#process" onClick={onOpenMenuButtonClick} className="font-medium hover:text-primary">
            Процесс работы
          </Link>
          <Link href="/#auction" onClick={onOpenMenuButtonClick} className="font-medium hover:text-primary">
            Аукцион
          </Link>
          <Link href="/#calculator" onClick={onOpenMenuButtonClick} className="font-medium hover:text-primary">
            Таможенный калькулятор
          </Link>
          <Link href="/#reviews" onClick={onOpenMenuButtonClick} className="font-medium hover:text-primary">
            Отзывы
          </Link>
          {/* Контакты */}
          <div className="flex flex-col gap-2 pt-4 border-t border-primary">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+7-(923)-171-35-85" className="hover:text-primary">
                +7-(923)-171-35-85
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:avtojap54@gmail.com" className="hover:text-primary">
                avtojap54@gmail.com
              </a>
            </div>
          </div>
          {/* Социальные сети */}
          <div className="flex gap-4 pt-4 border-t border-primary">
            <a href="https://vk.com/avtojap54" target="_blank" rel="noopener noreferrer">
              <Image src="/vk-logo.webp" alt="Сообщество Вконтакте" width={28} height={28} priority />
            </a>
            <a href="" target="_blank" rel="noopener noreferrer">
              <Image src="/tg-logo.webp" alt="Контакт Telegram" width={28} height={28} priority />
            </a>
            <a href="https://wa.me/79231713585" target="_blank" rel="noopener noreferrer">
              <Image src="/whatsapp-logo.webp" alt="Контакт WhatsApp" width={28} height={28} priority />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
