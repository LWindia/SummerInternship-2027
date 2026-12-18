/**
 * Summer Internship 2027 — every website form into ONE Google Sheet,
 * plus an email alert and a Slack message in #summer2027_query.
 *
 * Forms handled (the website sends formType):
 *   - Application form            (formType: "application")
 *   - Download Brochure form      (formType: "brochure_download")
 *   - Query / Contact forms       (formType: "query")       hero form + "Confused about..." form
 *   - Counselling pop-up          (formType: "counselling") "Get Free Career Counselling"
 *
 * Every submission is added as a new row in the "All Submissions" tab, then:
 *   - an email is sent to NOTIFY_EMAIL
 *   - a message is posted to Slack (channel chosen when the webhook was created)
 * The row is saved first, so an email or Slack problem never loses a lead.
 * "Email Status" shows whether the email went out. Slack results are only in the
 * execution log (Apps Script -> Executions), not in the sheet.
 *
 * SETUP: see google-apps-script/SETUP.md (step by step).
 * The Slack webhook URL is NOT written in this file: it is stored in
 * Project Settings -> Script Properties as SLACK_WEBHOOK_URL.
 *
 * Any time you change this code: Deploy -> Manage deployments -> Edit (pencil) ->
 * Version: "New version" -> Deploy. Otherwise the old code keeps running.
 */

// ===================== SETTINGS =====================
const NOTIFY_EMAIL = 'chandak.preeti@gmail.com';
const SHEET_NAME = 'All Submissions';
const SECRET = ''; // optional; must match GOOGLE_SCRIPT_SECRET on the website
const SENDER_NAME = 'Summer Internship 2027 Website';
const SLACK_CHANNEL_NAME = '#summer2027_query'; // shown in logs only; the webhook decides the channel
const SITE_URL = 'https://summerinternship.in'; // for the Page link in Slack
// ====================================================

// New columns are only ever added at the END, so existing sheets keep lining up.
const HEADERS = [
  'Timestamp',
  'Form',
  'Full Name',
  'Email',
  'Phone / WhatsApp',
  'College',
  'Course / Applying For',
  'Other Specification',
  'Branch',
  'Current Semester',
  'Tentative Dates',
  'Reference Name',
  'Source',
  'Query',
  'Email Status',
  'Page',
];

const FORM_LABELS = {
  application: 'Application Form',
  brochure_download: 'Download Brochure',
  query: 'Query',
  counselling: 'Counselling Pop-up',
};

// Values of the Application form's "Applying for" dropdown
// (src/components/customComponents/application-form/ApplicationForm.tsx) -> course name.
// Options whose value is already the course name need no entry here.
const COURSE_LABELS = {
  mldevops: 'Mastering GenAI : Prompt Engineering to AI Agents',
  clouddevops: 'MERN Full Stack Web Development',
  genai: 'Data Science with Machine Learning & AI',
  fullstack: 'Python Programming',
  cloud: 'AWS Cloud Computing',
  others: 'Others',
};

// ---------------------------------------------------------------------------

function doPost(e) {
  const lock = LockService.getScriptLock();
  let sheet, rowNumber;

  try {
    const data = parseBody_(e);

    if (SECRET && data.secret !== SECRET) {
      return json_({ ok: false, error: 'Unauthorized' });
    }
    if (!clean_(data.fullName)) {
      return json_({ ok: false, error: 'Full name is required' });
    }

    const record = normalise_(data);

    // Lock so two people submitting at the same moment never overwrite each other
    lock.waitLock(30000);
    sheet = getSheet_();
    sheet.appendRow(HEADERS.map(function (h) { return safeCell_(record[h]); }));
    rowNumber = sheet.getLastRow();
    SpreadsheetApp.flush();
    lock.releaseLock();

    // Alerts after the row is saved, so a mail/Slack problem never loses an entry
    let emailStatus = 'Sent';
    try {
      sendNotification_(record);
    } catch (mailErr) {
      emailStatus = 'Failed: ' + mailErr.message;
      console.error('Email failed', mailErr);
    }
    sheet.getRange(rowNumber, HEADERS.indexOf('Email Status') + 1).setValue(emailStatus);

    const slackStatus = sendSlack_(record, rowNumber); // logged only, not saved in the sheet

    return json_({ ok: true, row: rowNumber, email: emailStatus, slack: slackStatus });
  } catch (err) {
    console.error('doPost failed', err);
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}

// Open the /exec URL in a browser to check the script is live
function doGet() {
  return json_({ ok: true, message: 'Summer Internship form script is running' });
}

// ---------------------------------------------------------------------------

function parseBody_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (ignore) {
      // not JSON - fall through to form-encoded parameters
    }
  }
  return (e && e.parameter) ? e.parameter : {};
}

function normalise_(d) {
  const type = clean_(d.formType).toLowerCase();
  const formType =
    type === 'brochure_download' || type === 'brochure' ? 'brochure_download' :
    type === 'application' ? 'application' :
    type === 'counselling' ? 'counselling' : 'query';

  const rawCourse = clean_(d.courseName || d.applyingFor);
  const course = COURSE_LABELS[rawCourse] || rawCourse;

  const r = {};
  r['Timestamp'] = new Date();
  r['Form'] = FORM_LABELS[formType];
  r['Full Name'] = clean_(d.fullName);
  r['Email'] = clean_(d.email || d.emailAddress).toLowerCase();
  r['Phone / WhatsApp'] = clean_(d.phone || d.whatsappNo);
  r['College'] = clean_(d.college || d.collegeName);
  r['Course / Applying For'] = course;
  r['Other Specification'] = clean_(d.otherSpecification);
  r['Branch'] = clean_(d.branch);
  r['Current Semester'] = clean_(d.currentSemester);
  r['Tentative Dates'] = clean_(d.tentativeDates);
  r['Reference Name'] = clean_(d.referenceName);
  r['Source'] = clean_(d.source);
  r['Query'] = clean_(d.query);
  r['Email Status'] = 'Sending...';
  r['Page'] = clean_(d.page);
  r._formType = formType;
  return r;
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange('A:A').setNumberFormat('dd-mmm-yyyy hh:mm:ss');
    sheet.getRange('E:E').setNumberFormat('@'); // keep phone numbers as text
    sheet.setFrozenRows(1);
  } else {
    // Sheet made by an older version of this script: add any new column headers at the end
    const width = sheet.getLastColumn();
    if (width < HEADERS.length) {
      sheet.getRange(1, width + 1, 1, HEADERS.length - width).setValues([HEADERS.slice(width)]);
    }
  }
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setFontWeight('bold')
    .setBackground('#dc2626')
    .setFontColor('#ffffff');
  return sheet;
}

function actionText_(r) {
  const course = r['Course / Applying For'] ? ' (' + r['Course / Applying For'] + ')' : '';
  if (r._formType === 'brochure_download') return 'Downloaded the Brochure' + course;
  if (r._formType === 'application') return 'Application Form' + course;
  if (r._formType === 'counselling') return 'Requested Free Career Counselling' + course;
  return 'Sent a Query' + course;
}

function sendNotification_(r) {
  const action = actionText_(r);
  const subject = 'New Query in Summer / ' + r['Full Name'] + ' - ' + action;

  const rows = HEADERS
    .filter(function (h) { return h !== 'Email Status' && r[h] !== '' && r[h] != null; })
    .map(function (h) {
      const value = h === 'Timestamp'
        ? Utilities.formatDate(r[h], Session.getScriptTimeZone(), 'dd MMM yyyy, hh:mm a')
        : String(r[h]);
      return '<tr><td style="padding:6px 12px;border:1px solid #ddd;background:#f7f7f7;font-weight:bold;white-space:nowrap">' +
        escape_(h) + '</td><td style="padding:6px 12px;border:1px solid #ddd">' +
        escape_(value).replace(/\n/g, '<br>') + '</td></tr>';
    })
    .join('');

  const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();

  const html =
    '<div style="font-family:Arial,sans-serif;max-width:620px">' +
    '<h2 style="color:#dc2626;margin:0 0 4px">New Query in Summer</h2>' +
    '<p style="margin:0 0 16px;color:#444"><b>' + escape_(r['Full Name']) + '</b> - ' + escape_(action) + '</p>' +
    '<table style="border-collapse:collapse;font-size:14px">' + rows + '</table>' +
    '<p style="margin-top:16px"><a href="' + sheetUrl + '">Open all submissions in Google Sheets</a></p>' +
    '</div>';

  const options = { name: SENDER_NAME, htmlBody: html };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r['Email'])) {
    options.replyTo = r['Email']; // pressing Reply answers the student directly
  }

  MailApp.sendEmail(NOTIFY_EMAIL, subject, 'New Query in Summer / ' + r['Full Name'] + ' - ' + action, options);
}

// ------------------------------- Slack ---------------------------------------

// Posts the submission to Slack through an Incoming Webhook. The result is only
// written to the execution log (Apps Script -> Executions), not to the sheet.
function sendSlack_(r, rowNumber) {
  const url = PropertiesService.getScriptProperties().getProperty('SLACK_WEBHOOK_URL');
  if (!url) {
    console.warn('Slack not set up: add SLACK_WEBHOOK_URL in Project Settings -> Script Properties');
    return 'Not set up';
  }
  try {
    const res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(slackMessage_(r, rowNumber)),
      muteHttpExceptions: true,
    });
    const code = res.getResponseCode();
    if (code >= 200 && code < 300) return 'Sent';
    console.error('Slack failed', code, res.getContentText());
    return 'Failed: HTTP ' + code;
  } catch (err) {
    console.error('Slack failed', err);
    return 'Failed: ' + err.message;
  }
}

function slackMessage_(r, rowNumber) {
  const emoji = {
    application: ':memo:',
    brochure_download: ':page_facing_up:',
    counselling: ':telephone_receiver:',
    query: ':speech_balloon:',
  }[r._formType] || ':bell:';

  const phone = r['Phone / WhatsApp'];
  const whatsapp = !phone ? '-'
    : /^\d{10}$/.test(phone) ? slackEscape_(phone) + '  <https://wa.me/91' + phone + '|Open WhatsApp>'
    : slackEscape_(phone);
  const email = r['Email'] ? '<mailto:' + r['Email'] + '|' + slackEscape_(r['Email']) + '>' : '-';
  const path = r['Page'] || '';
  const page = path ? '<' + SITE_URL + path + '|' + slackEscape_(path) + '>' : '-';

  const field = function (label, value) { return { type: 'mrkdwn', text: '*' + label + '*\n' + value }; };

  // Always shown, in this order
  const main = [
    field('Name', slackEscape_(r['Full Name'])),
    field('Email', email),
    field('WhatsApp Number', whatsapp),
    field('Course', r['Course / Applying For'] ? slackEscape_(r['Course / Applying For']) : '-'),
    field('Page', page),
  ];
  // Shown only when filled in (mostly from the Application form)
  const extra = ['College', 'Branch', 'Current Semester', 'Tentative Dates', 'Source', 'Reference Name', 'Other Specification']
    .filter(function (h) { return r[h]; })
    .map(function (h) { return field(h, slackEscape_(r[h])); });

  const fields = main.concat(extra);
  const blocks = [
    { type: 'header', text: { type: 'plain_text', text: (r['Form'] + ' - ' + r['Full Name']).slice(0, 150) } },
  ];
  for (let i = 0; i < fields.length; i += 10) { // Slack allows max 10 fields per section
    blocks.push({ type: 'section', fields: fields.slice(i, i + 10) });
  }
  blocks.push({
    type: 'section',
    text: { type: 'mrkdwn', text: '*Message*\n' + (r['Query'] ? slackEscape_(r['Query']).slice(0, 2900) : '-') },
  });
  blocks.push({
    type: 'context',
    elements: [{
      type: 'mrkdwn',
      text: emoji + ' ' + Utilities.formatDate(r['Timestamp'], Session.getScriptTimeZone(), 'dd MMM yyyy, hh:mm a') +
        ' · <' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '|Open Google Sheet> (row ' + rowNumber + ')',
    }],
  });

  return {
    // plain text: used in phone notifications and if blocks cannot be shown
    text: slackEscape_(r['Form'] + ': ' + r['Full Name'] + ' - ' + actionText_(r)),
    blocks: blocks,
  };
}

// ---------------------------------------------------------------------------

function clean_(v) {
  return v == null ? '' : String(v).trim();
}

// Stops values like "=IMPORTXML(...)" running as formulas; keeps "+91..." numbers as text
function safeCell_(v) {
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}

function escape_(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Slack mrkdwn: escape the three control characters so student text cannot inject links/mentions
function slackEscape_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ------------------------- run these from the editor -------------------------

/** Run once: creates the tab + header row and asks for permissions (Sheets, Mail, external requests). */
function setup() {
  getSheet_();
  MailApp.getRemainingDailyQuota();
  UrlFetchApp.getRequest('https://slack.com'); // asks for the "connect to an external service" permission
}

/** Sends one test message to Slack only (no sheet row, no email). */
function testSlack() {
  const r = normalise_({
    formType: 'counselling',
    fullName: 'Test Student',
    phone: '9876543210',
    email: 'test@example.com',
    courseName: 'AWS Cloud Computing',
    source: 'Website counselling pop-up',
    query: 'This is a test message from the Apps Script editor',
    page: '/',
  });
  console.log('Slack (' + SLACK_CHANNEL_NAME + '): ' + sendSlack_(r, 0));
}

/** Adds a test row, sends a test email and a Slack message (delete the row afterwards). */
function testSubmission() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        formType: 'counselling',
        secret: SECRET,
        fullName: 'Test Student',
        email: 'test@example.com',
        phone: '9876543210',
        courseName: 'AWS Cloud Computing',
        source: 'Website counselling pop-up',
        query: 'This is a test entry',
        page: '/',
      }),
    },
  });
  console.log(res.getContent());
}
