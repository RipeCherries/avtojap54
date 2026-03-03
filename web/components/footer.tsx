import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary mx-auto px-4 py-8 text-background sm:px-6 md:px-8 md:py-10 lg:py-12">
      <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {/* О компании */}
        <div className="space-y-3 sm:space-y-4 lg:col-span-1">
          {/* Логотип */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/footer-logo.webp"
              alt="AvtoJap54 логотип"
              width={48}
              height={48}
              className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16"
              priority
            />
            <h2 className="text-lg font-bold sm:text-xl lg:text-2xl">AVTOJAP 54</h2>
          </Link>
          {/* Описание */}
          <p className="text-sm leading-relaxed sm:text-base lg:text-sm">
            Профессиональная доставка автомобилей из Японии с 2020 года. Более 100 довольных клиентов по всей России.
          </p>
          {/* Социальные сети */}
          <div className="flex space-x-4 sm:space-x-6">
            <a
              href="https://vk.com/avtojap54"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              <Image
                src="/vk-logo.webp"
                alt="Сообщество Вконтакте"
                width={28}
                height={28}
                className="h-7 w-7 sm:h-8 sm:w-8"
                priority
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
                width={28}
                height={28}
                className="h-7 w-7 sm:h-8 sm:w-8"
                priority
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
                width={28}
                height={28}
                className="h-7 w-7 sm:h-8 sm:w-8"
                priority
              />
            </a>
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          {/* Контакты */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base font-semibold sm:text-lg">Контакты</h3>
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <Phone className="h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" />
                <a href="tel:+7-(923)-171-35-85" className="text-sm transition-opacity hover:opacity-80 sm:text-base">
                  +7-(923)-171-35-85
                </a>
              </div>
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <Mail className="h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" />
                <a
                  href="mailto:avtojap54@gmail.com"
                  className="text-sm transition-opacity hover:opacity-80 sm:text-base"
                >
                  avtojap54@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" />
                <div>
                  <p className="text-sm font-medium sm:text-base">Новосибирск</p>
                  <p className="text-xs sm:text-sm">ул. Мясниковой, 20</p>
                </div>
              </div>
            </div>
          </div>

          {/* Режим работы */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base font-semibold sm:text-lg">Режим работы</h3>
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" />
                <div>
                  <p className="text-sm font-medium sm:text-base">Каждый день: 9:00 - 23:00</p>
                  <p className="text-xs sm:text-sm">Рабочие дни</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Карта офиса */}
        <div className="space-y-3 sm:space-y-4 md:col-span-2 lg:col-span-1">
          <h3 className="text-base font-semibold sm:text-lg">Наш офис</h3>
          <div className="overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2307.8!2d82.9346!3d55.0084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x42dfe5b8c7b8c8c7%3A0x1234567890abcdef!2z0YPQuy4g0JzRj9GB0L3QuNC60L7QstC-0LksIDIwLCDQndC-0LLQvtGB0LjQsdC40YDRgdC6LCDQndC-0LLQvtGB0LjQsdC40YDRgdC60LDRjyDQvtCx0LsuLCA2MzAwMDA!5e0!3m2!1sru!2sru!4v1234567890"
              width="100%"
              height="180"
              className="sm:h-[200px] lg:h-[240px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
      {/* Нижняя часть футера */}
      <div className="mt-8 border-t border-background/20 pt-6 sm:mt-10 sm:pt-7 lg:mt-12 lg:pt-8">
        <div className="flex flex-col items-center justify-between space-y-3 text-center sm:flex-row sm:space-y-0 sm:text-left">
          <div className="text-xs sm:text-sm">&copy; {new Date().getFullYear()} AVTOJAP 54. Все права защищены.</div>
          <a href="/privacy-policy" className="text-xs transition-opacity hover:opacity-80 sm:text-sm">
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
