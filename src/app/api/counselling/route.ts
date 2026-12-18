// Homepage "Get Free Career Counselling" pop-up.
// Saved through the Google Sheet + email + Slack alert (google-apps-script/Code.gs)
// as a "Counselling Pop-up" row. (An older deployed script files it as "Query".)

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { pageFrom, saveToGoogleSheet } from '@/lib/googleSheet';

const schema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/),
  email: z.string().trim().email().max(150),
  program: z.string().trim().min(1).max(150),
  consent: z.literal(true),
  page: z.string().max(200).optional(),
});

export async function POST(req: Request) {
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ success: false, message: 'Please check the details and try again.' }, { status: 400 });
  }

  try {
    await saveToGoogleSheet('counselling', {
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      courseName: data.program,
      source: 'Website counselling pop-up',
      page: data.page || pageFrom(req) || '/',
      query:
        'Requested free career counselling. ' +
        `Consent to be contacted by call/SMS/WhatsApp/email: Yes, ${new Date().toISOString()}`,
    });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Counselling form error:', error);
    return NextResponse.json({ success: false, message: 'Could not submit right now. Please try again.' }, { status: 500 });
  }
}
