import { defineField, defineType } from 'sanity';

const Reviews = defineType({
  name: 'reviews',
  title: 'Отзывы',
  type: 'document',
  fields: [
    defineField({
      name: 'photo',
      title: 'Фото',
      type: 'image',
      description: 'Фото для отзыва',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alt текст',
          type: 'string',
          description: 'Короткое описание изображения для доступности',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Имя',
      type: 'string',
      description: 'Имя получателя автомобиля (Максимум 30 символов)',
      validation: (Rule) => Rule.required().max(30),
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
      description: 'На сайте будет отображаться только месяц и год, поэтому дату можете выбрать любую',
      options: {
        dateFormat: 'DD-MM-YYYY',
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'photo',
      stars: 'stars',
    },
    prepare(selection) {
      const { title, media, stars } = selection;
      return {
        title: `${title} - ${stars}★`,
        media,
      };
    },
  },
});

export default Reviews;
