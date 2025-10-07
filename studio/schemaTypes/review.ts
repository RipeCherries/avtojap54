import { defineField, defineType } from 'sanity';

const Reviews = defineType({
  name: 'reviews',
  title: 'Отзывы',
  type: 'document',
  fields: [
    defineField({
      name: 'photos',
      title: 'Галерея фотографий',
      type: 'array',
      description: 'Одно или несколько фото для отзыва',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt текст',
              type: 'string',
              description: 'Короткое описание изображения для доступности',
              validation: (Rule) => Rule.required().error('Укажите alt-текст изображения'),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1).error('Добавьте хотя бы одно фото'),
    }),
    defineField({
      name: 'name',
      title: 'Имя',
      type: 'string',
      description: 'Имя получателя автомобиля (максимум 30 символов)',
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: 'car',
      title: 'Автомобиль',
      type: 'string',
      description: 'Название автомобиля (например, Toyota Camry)',
      validation: (Rule) => Rule.required().max(50),
    }),
    defineField({
      name: 'stars',
      title: 'Звёзды',
      type: 'number',
      description: 'Оценка от 1 до 5',
      validation: (Rule) =>
        Rule.required().integer().min(1).max(5).error('Значение должно быть целым числом от 1 до 5'),
      initialValue: 5,
    }),
    defineField({
      name: 'text',
      title: 'Текст отзыва',
      type: 'text',
      description: 'От 10 до 500 символов',
      rows: 5,
      validation: (Rule) => Rule.required().min(10).max(500),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Дата отзыва',
      type: 'date',
      description: 'Выберите месяц и год отзыва (день можно не указывать)',
      options: {
        dateFormat: 'YYYY-MM',
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'photos.0', // показываем первое фото
      stars: 'stars',
      car: 'car',
    },
    prepare(selection) {
      const { title, media, stars, car } = selection;
      return {
        title: `${title} (${car}) - ${stars}★`,
        media,
      };
    },
  },
});

export default Reviews;
