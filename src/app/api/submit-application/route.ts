// app/api/submit-application/route.ts

import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { pageFrom, saveToGoogleSheet } from '@/lib/googleSheet';

export async function POST(req: Request) {
  try {
    const formData = await req.json();

    // 1. Save the row in Google Sheets and email the team (see google-apps-script/Code.gs).
    //    If this fails, the student sees an error and can submit again.
    await saveToGoogleSheet('application', { ...formData, page: pageFrom(req) });

    // 2. Confirmation email to the student. The entry is already saved,
    //    so a mail problem here does not fail the submission.
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `"Summer Industrial Training Program" <${process.env.SMTP_USER}>`,
        to: formData.emailAddress,
        subject: 'Application Received - Summer Industrial Training Program',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #dc2626;">Thank You for Your Application</h2>
            <p>Dear ${formData.fullName},</p>
            <p>We have received your application for the Summer Industrial Training Program. Our team will review your application and get back to you soon.</p>
            <p>Application Details:</p>
            <ul>
              <li>Program: ${formData.applyingFor === 'others' ? formData.otherSpecification : formData.applyingFor}</li>
              <li>Tentative Dates: ${formData.tentativeDates}</li>
            </ul>
            <p>If you have any questions, feel free to contact us.</p>
            <p>Best regards,<br>Summer Industrial Training Program Team</p>
          </div>
        `,
      });
    } catch (mailError) {
      console.error('Student confirmation email failed:', mailError);
    }

    return NextResponse.json(
      { message: 'Application submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        message: 'Failed to submit application',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
