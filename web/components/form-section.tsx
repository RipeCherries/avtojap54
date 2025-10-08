'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Car, DollarSign, Mail, Phone, Send, User, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const requestSchema = z.object({
  name: z.string().min(1, 'Введите имя'),
  phone: z.string().min(1, 'Введите телефон'),
  email: z.string().email('Некорректный email'),
  carBrand: z.string().optional(),
  carAge: z.string().optional(),
  budget: z.string().optional(),
  additionalWishes: z.string().optional()
});

const FormSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof requestSchema>>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      carBrand: '',
      carAge: '',
      budget: '',
      additionalWishes: ''
    }
  });

  const onSubmit = async (data: z.infer<typeof requestSchema>) => {
    setIsSubmitting(true);
    setIsSuccess(false);
    try {
      const res = await fetch('/api/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) throw new Error('Ошибка при отправке');

      form.reset();
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (e) {
      console.error(e);
      alert('Не удалось отправить заявку. Попробуйте позже.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="form" className="relative px-4 pb-8 sm:px-6 md:px-8 lg:px-12 sm:pb-12 md:pb-16">
      <div
        className="absolute top-0 left-0 hidden h-full w-full bg-contain bg-right bg-no-repeat opacity-40 lg:opacity-100 md:block"
        style={{ backgroundImage: "url('/form-section-decorative-element.webp')" }}
      ></div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-10 md:mb-12">
          <h2 className="mb-3 text-2xl font-bold leading-tight text-primary sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            Подбор и растаможка авто под ключ
          </h2>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-primary-foreground sm:text-base md:text-lg lg:text-xl">
            Заполните форму — и наш специалист свяжется с вами, чтобы подобрать автомобиль под ваш бюджет и требования
          </p>
        </div>
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="fixed bottom-4 left-4 right-4 z-50 sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-md"
            >
              <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 shadow-xl">
                <CardContent className="flex items-start gap-3 p-4 sm:gap-4 sm:p-6">
                  <div className="flex-shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 sm:h-10 sm:w-10">
                      <CheckCircle className="h-5 w-5 text-green-600 sm:h-6 sm:w-6" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="text-sm font-semibold text-green-900 sm:text-base">Заявка успешно отправлена!</h3>
                    <p className="text-xs leading-relaxed text-green-700 sm:text-sm">
                      Наш специалист свяжется с вами в ближайшее время для обсуждения деталей подбора автомобиля.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="flex-shrink-0 text-green-600 transition-colors hover:text-green-800"
                    aria-label="Закрыть уведомление"
                  >
                    <svg
                      className="h-4 w-4 sm:h-5 sm:w-5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-bold text-primary sm:text-2xl md:text-3xl">
              <Send className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
              Оставить заявку
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-primary-foreground sm:text-base">
              Заполните форму и мы поможем Вам с подбором и растаможкой автомобиля
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                  {/* Имя */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium sm:text-base">Имя *</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                            <Input placeholder="Ваше имя" {...field} className="h-11 pl-10 text-sm sm:text-base" />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs sm:text-sm" />
                      </FormItem>
                    )}
                  />
                  {/* Телефон */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium sm:text-base">Телефон *</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                            <Input
                              placeholder="+7 (999) 123-45-67"
                              {...field}
                              className="h-11 pl-10 text-sm sm:text-base"
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs sm:text-sm" />
                      </FormItem>
                    )}
                  />
                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2 lg:col-span-1">
                        <FormLabel className="text-sm font-medium sm:text-base">Email *</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              {...field}
                              className="h-11 pl-10 text-sm sm:text-base"
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs sm:text-sm" />
                      </FormItem>
                    )}
                  />
                  {/* Марка */}
                  <FormField
                    control={form.control}
                    name="carBrand"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium sm:text-base">Желаемая марка автомобиля</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Car className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                            <Input
                              placeholder="Toyota, Honda, BMW..."
                              {...field}
                              className="h-11 pl-10 text-sm sm:text-base"
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs sm:text-sm" />
                      </FormItem>
                    )}
                  />
                  {/* Возраст */}
                  <FormField
                    control={form.control}
                    name="carAge"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium sm:text-base">Возраст автомобиля</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger className="h-11 w-full pl-10 text-sm sm:text-base">
                                <SelectValue placeholder="Выберите возраст" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="less-than-3">Меньше 3-х лет</SelectItem>
                                <SelectItem value="3-5">3-5 лет</SelectItem>
                                <SelectItem value="5-7">5-7 лет</SelectItem>
                                <SelectItem value="more-than-7">Больше 7 лет</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs sm:text-sm" />
                      </FormItem>
                    )}
                  />
                  {/* Бюджет */}
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2 lg:col-span-1">
                        <FormLabel className="text-sm font-medium sm:text-base">Бюджет</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                            <Input placeholder="1 500 000 ₽" {...field} className="h-11 pl-10 text-sm sm:text-base" />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs sm:text-sm" />
                      </FormItem>
                    )}
                  />
                </div>
                {/* Дополнительные пожелания */}
                <FormField
                  control={form.control}
                  name="additionalWishes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium sm:text-base">Дополнительные пожелания</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Опишите ваши пожелания..."
                          {...field}
                          className="min-h-[120px] resize-none text-sm leading-relaxed sm:text-base"
                        />
                      </FormControl>
                      <FormMessage className="text-xs sm:text-sm" />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="h-12 w-full text-base font-bold sm:h-13 sm:text-lg"
                  disabled={isSubmitting}
                >
                  <Send className="mr-2 h-5 w-5" />
                  {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FormSection;
