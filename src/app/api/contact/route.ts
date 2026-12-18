import { NextResponse } from 'next/server';
import { pageFrom, saveToGoogleSheet } from '@/lib/googleSheet';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, query, college } = body;

    // Saves the row in Google Sheets and emails the team (see google-apps-script/Code.gs)
    await saveToGoogleSheet('query', { fullName, email, phone, query, college, page: pageFrom(request) });

    return NextResponse.json(
      { success: true, message: 'Query submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Query form error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to submit query', error: String(error) },
      { status: 500 }
    );
  }
}
