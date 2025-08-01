
import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import WelcomeEmail from '@/emails/welcome';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { email } = await request.json();

  try {
    const data = await resend.emails.send({
      from: 'BrightWealth <onboarding@resend.dev>',
      to: [email],
      subject: 'Welcome to BrightWealth!',
      react: WelcomeEmail({ email }),
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}
