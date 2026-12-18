import { NextResponse } from 'next/server';
import { pageFrom, saveToGoogleSheet } from '@/lib/googleSheet';

export async function POST(req: Request) {
  try {
    const formData = await req.json();

    // Saves the row in Google Sheets and emails the team (see google-apps-script/Code.gs)
    await saveToGoogleSheet('brochure_download', { ...formData, page: pageFrom(req) });

    return NextResponse.json(
      { message: 'Form submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Brochure form error:', error);
    return NextResponse.json(
      {
        message: 'Failed to submit form',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
