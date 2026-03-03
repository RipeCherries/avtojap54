import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности',
  description:
    'Политика конфиденциальности персональных данных сайта AvtoJap 54. Информация о сборе, обработке и защите персональных данных пользователей.',
  alternates: {
    canonical: 'https://avtojap54.ru/privacy-policy'
  }
};

const PrivacyPolicyPage = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-12">
      <div className="mb-6 sm:mb-8 md:mb-10">
        <h1 className="mb-3 text-balance text-2xl font-bold text-primary text-center sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
          Политика конфиденциальности персональных данных
        </h1>
        <p className="text-pretty text-sm text-primary-foreground text-center sm:text-base md:text-lg">
          Настоящая Политика конфиденциальности персональных данных (далее – «Политика») действует в отношении всей
          информации, которую сайт AvtoJap54 (далее – «Сайт»), расположенный по адресу: https://avtojap54.ru (а также
          его субдомены), может получить о Пользователе во время использования Сайта, его программ и продуктов.
        </p>
      </div>

      <Accordion type="multiple" className="space-y-3 sm:space-y-4">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-left text-sm sm:text-base">1. Определения</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">Администрация Сайта</h4>
                <p className="mb-2 text-sm sm:text-base">
                  Администратор сайта AvtoJap54, который организует и/или осуществляет обработку персональных данных, а
                  также определяет цели обработки и совершаемые операции.
                </p>
                <p className="text-sm sm:text-base">
                  Контактные данные: e-mail{' '}
                  <span className="font-medium text-primary break-all">avtojap54@gmail.com</span>, тел.{' '}
                  <span className="font-medium text-primary whitespace-nowrap">+7 (923) 171-35-85</span>.
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">Персональные данные</h4>
                <p className="text-sm sm:text-base">
                  Любая информация, относящаяся к прямо или косвенно определяемому физическому лицу (Пользователю).
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">Обработка персональных данных</h4>
                <p className="text-sm sm:text-base">
                  Любые действия с персональными данными (сбор, запись, систематизация, хранение, уточнение,
                  использование, передача, блокирование, удаление и т. д.).
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">Cookies</h4>
                <p className="text-sm sm:text-base">
                  Небольшие фрагменты данных, отправляемые веб-сервером и хранимые на устройстве Пользователя.
                </p>
              </div>
              <Separator />
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">IP-адрес</h4>
                <p className="text-sm sm:text-base">Уникальный сетевой адрес устройства в сети Интернет.</p>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-left text-sm sm:text-base">2. Общие положения</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-sm sm:space-y-3 sm:text-base">
              <li>2.1. Использование Сайта Пользователем означает согласие с настоящей Политикой.</li>
              <li>2.2. В случае несогласия с условиями Политики Пользователь должен прекратить использование Сайта.</li>
              <li>
                2.3. Настоящая Политика применяется только к Сайту AvtoJap54. Сайт не контролирует и не несёт
                ответственность за сайты третьих лиц.
              </li>
              <li>
                2.4. Администрация Сайта не проверяет достоверность персональных данных, предоставляемых Пользователем.
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="text-left text-sm sm:text-base">
            3. Персональные данные, собираемые и обрабатываемые Сайтом
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">
                  3.1. Персональные данные, которые Пользователь добровольно предоставляет при заполнении формы
                  «Оставить заявку»:
                </h4>
                <ul className="ml-4 list-inside list-disc space-y-1 text-sm sm:text-base">
                  <li>имя;</li>
                  <li>телефон;</li>
                  <li>адрес электронной почты (email).</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold text-primary sm:text-base">
                  3.2. Автоматически собираемые данные:
                </h4>
                <ul className="ml-4 list-inside list-disc space-y-1 text-sm sm:text-base">
                  <li>IP-адрес;</li>
                  <li>информация из Cookies;</li>
                  <li>данные о браузере, времени доступа, адрес страницы, с которой Пользователь перешёл.</li>
                </ul>
                <p className="mt-2 text-sm sm:text-base">
                  Для анализа посещаемости Сайт использует сервис Яндекс.Метрика, который может собирать обезличенные
                  данные.
                </p>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger className="text-left text-sm sm:text-base">
            4. Цели сбора и обработки данных
          </AccordionTrigger>
          <AccordionContent>
            <p className="mb-3 text-sm font-semibold text-primary sm:text-base">
              Администрация Сайта использует персональные данные Пользователей исключительно для:
            </p>
            <ul className="ml-4 list-inside list-disc space-y-1 text-sm sm:text-base">
              <li>связи с Пользователем и ответа на отправленные заявки;</li>
              <li>обеспечения работы Сайта и его корректного функционирования;</li>
              <li>анализа посещаемости Сайта и улучшения качества предоставляемых услуг.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger className="text-left text-sm sm:text-base">
            5. Способы и сроки обработки персональных данных
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-sm sm:space-y-3 sm:text-base">
              <li>
                5.1. Обработка персональных данных осуществляется с согласия Пользователя любыми законными способами,
                включая информационные системы персональных данных.
              </li>
              <li>
                5.2. Персональные данные хранятся до достижения целей обработки либо до отзыва Пользователем своего
                согласия.
              </li>
              <li>
                5.3. Администрация Сайта не передает персональные данные третьим лицам, за исключением случаев,
                предусмотренных законодательством РФ.
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6">
          <AccordionTrigger className="text-left text-sm sm:text-base">6. Защита персональных данных</AccordionTrigger>
          <AccordionContent>
            <p className="text-sm sm:text-base">
              Администрация Сайта принимает необходимые и достаточные организационные и технические меры для защиты
              персональных данных от неправомерного или случайного доступа, уничтожения, изменения, блокирования,
              копирования, распространения, а также от иных неправомерных действий третьих лиц. Для обеспечения
              безопасности используется SSL-сертификат.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-7">
          <AccordionTrigger className="text-left text-sm sm:text-base">7. Права Пользователя</AccordionTrigger>
          <AccordionContent>
            <p className="mb-3 text-sm font-semibold text-primary sm:text-base">Пользователь имеет право:</p>
            <ul className="ml-4 list-inside list-disc space-y-1 text-sm sm:text-base">
              <li>получать сведения об обработке своих персональных данных;</li>
              <li>требовать уточнения, блокировки или уничтожения своих персональных данных;</li>
              <li>
                отозвать своё согласие на обработку персональных данных, направив запрос на e-mail:{' '}
                <span className="font-medium text-primary break-all">avtojap54@gmail.com</span>.
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-8">
          <AccordionTrigger className="text-left text-sm sm:text-base">8. Ответственность сторон</AccordionTrigger>
          <AccordionContent className="space-y-2 sm:space-y-3">
            <p className="text-sm sm:text-base">
              Администрация Сайта не несет ответственность за убытки Пользователя, возникшие вследствие неправомерного
              использования персональных данных, за исключением случаев, когда данные стали публичными, были получены от
              третьих лиц либо раскрыты с согласия Пользователя.
            </p>
            <p className="text-sm sm:text-base">
              Пользователь несет ответственность за достоверность предоставляемой информации.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-9">
          <AccordionTrigger className="text-left text-sm sm:text-base">9. Разрешение споров</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 text-sm text-primary-foreground sm:space-y-3 sm:text-base">
              <li>
                9.1. До обращения в суд обязательным является направление претензии в электронном или письменном виде.
              </li>
              <li>9.2. Срок ответа на претензию – 30 (тридцать) календарных дней.</li>
              <li>
                9.3. При недостижении соглашения спор передается на рассмотрение суда по месту нахождения Администрации
                Сайта. Применяется законодательство Российской Федерации.
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-10">
          <AccordionTrigger className="text-left text-sm sm:text-base">
            10. Изменение Политики конфиденциальности
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <p className="text-sm sm:text-base">
              Администрация Сайта вправе изменять настоящую Политику без согласия Пользователя. Новая редакция Политики
              вступает в силу с момента её публикации на Сайте.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p className="mt-6 text-center text-xs text-primary-foreground sm:mt-8 sm:text-sm">
        Последнее обновление: <span className="font-medium text-primary">{new Date().toLocaleDateString('ru-RU')}</span>
      </p>
    </section>
  );
};

export default PrivacyPolicyPage;
