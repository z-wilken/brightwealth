
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email } = await request.json();

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  // In a real application, you would handle the subscription logic here
  console.log(`Subscribing ${email} to the newsletter...`);

  return NextResponse.json({ message: 'Successfully subscribed!' });
}
