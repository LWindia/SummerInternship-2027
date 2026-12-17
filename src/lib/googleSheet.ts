// Sends a form submission to the Google Apps Script web app, which
// saves it in the "All Submissions" sheet and emails the team.

export type SheetFormType = 'application' | 'brochure_download' | 'query';

export async function saveToGoogleSheet(
  formType: SheetFormType,
  data: Record<string, unknown>
) {
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) {
    throw new Error('GOOGLE_SCRIPT_URL is not set in .env');
  }

  const response = await fetch(url, {
    method: 'POST',
    // text/plain avoids an extra preflight; the script parses it as JSON
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      ...data,
      formType,
      secret: process.env.GOOGLE_SCRIPT_SECRET || '',
    }),
    redirect: 'follow',
    cache: 'no-store',
  });

  const text = await response.text();
  let result: { ok?: boolean; error?: string; row?: number; email?: string };
  try {
    result = JSON.parse(text);
  } catch {
    throw new Error(
      `Google Script returned an unexpected response (status ${response.status}). ` +
        'Check the Web app is deployed with access "Anyone".'
    );
  }

  if (!result.ok) {
    throw new Error(result.error || 'Google Script rejected the submission');
  }
  return result;
}
