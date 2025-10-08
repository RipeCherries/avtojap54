import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, carBrand, carAge, budget, additionalWishes } = body;

    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'alexegoshin0403@yandex.ru',
      subject: 'Новая заявка с сайта',
      html: `
        <h2>Новая заявка с сайта</h2>
        <p><strong>Имя:</strong> ${name}</p>
        <p><strong>Телефон:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Марка авто:</strong> ${carBrand || '-'}</p>
        <p><strong>Возраст авто:</strong> ${carAge || '-'}</p>
        <p><strong>Бюджет:</strong> ${budget || '-'}</p>
        <p><strong>Дополнительные пожелания:</strong> ${additionalWishes || '-'}</p>
      `
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Ошибка при отправке письма' }, { status: 500 });
  }
}
