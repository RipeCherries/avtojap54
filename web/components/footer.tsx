import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-primary mx-auto px-8 py-12 text-background">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* О компании */}
        <div className="space-y-4 lg:col-span-1">
          {/* Логотип */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/footer-logo.webp" alt="AvtoJap54 логотип" width={64} height={64} priority />
            <h2 className="text-xl font-bold">AVTOJAP 54</h2>
          </Link>
          {/* Описание */}
          <p className="text-sm">
            Профессиональная доставка автомобилей из Японии с 2020 года. Более 100 довольных клиентов по всей России.
          </p>
          {/* Социальные сети */}
          <div className="flex space-x-6">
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
        </div>

        <div className="space-y-6">
          {/* Контакты */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5" />
                <a href="tel:+7-(923)-171-35-85">+7-(923)-171-35-85</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5" />
                <a href="mailto:avtojap54@gmail.com">avtojap54@gmail.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="mt-0.5 h-5 w-5" />
                <div>
                  <p className="font-medium">Новосибирск</p>
                  <p className="text-sm">ул. Мясниковой, 20</p>
                </div>
              </div>
            </div>
          </div>

          {/* Режим работы */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Режим работы</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5" />
                <div>
                  <p className="font-medium">Каждый день: 9:00 - 23:00</p>
                  <p className="text-sm">Рабочие дни</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Карта офиса */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Наш офис</h3>
          <div className="overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2307.8!2d82.9346!3d55.0084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x42dfe5b8c7b8c8c7%3A0x1234567890abcdef!2z0YPQuy4g0JzRj9GB0L3QuNC60L7QstC-0LksIDIwLCDQndC-0LLQvtGB0LjQsdC40YDRgdC6LCDQndC-0LLQvtGB0LjQsdC40YDRgdC60LDRjyDQvtCx0LsuLCA2MzAwMDA!5e0!3m2!1sru!2sru!4v1234567890"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
      {/* Нижняя часть футера */}
      <div className="mt-12 border-t border-background pt-8">
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <div className="text-sm">© 2025 AVTOJAP 54. Все права защищены.</div>
          <a href="#">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
