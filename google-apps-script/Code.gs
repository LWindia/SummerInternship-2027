/**
 * Summer Internship 2027 — all website forms into ONE Google Sheet + email alert.
 *
 * Handles the 3 forms on the website:
 *   - Application form       (formType: "application")
 *   - Download Brochure form (formType: "brochure_download")
 *   - Query / Contact form   (formType: "query")
 *
 * Every submission is added as a new row in the "All Submissions" tab,
 * then an email is sent to NOTIFY_EMAIL, e.g.
 *   "New Query in Summer / Rahul Sharma - Downloaded the Brochure (AWS Cloud Computing)"
 *
 * SETUP (once):
 *   1. Create a Google Sheet -> Extensions -> Apps Script -> paste this file.
 *   2. (Optional) set SECRET below to any random text and put the same text
 *      in the website's .env as GOOGLE_SCRIPT_SECRET.
 *   3. Run the function `setup` once and accept the permissions.
 *   4. Run `testSubmission` once -> check a row appears and the email arrives.
 *   5. Deploy -> New deployment -> type "Web app"
 *        Execute as: Me      Who has access: Anyone
 *      Copy the Web app URL (ends with /exec) into the website's .env as
 *      GOOGLE_SCRIPT_URL.
 *   6. Any time you change this code: Deploy -> Manage deployments -> Edit ->
 *      Version: "New version" -> Deploy (otherwise the old code keeps running).
 */

// ===================== SETTINGS =====================
const NOTIFY_EMAIL = 'chandak.preeti@gmail.com';
const SHEET_NAME = 'All Submissions';
const SECRET = ''; // optional; must match GOOGLE_SCRIPT_SECRET on the website
const SENDER_NAME = 'Summer Internship 2027 Website';
// ====================================================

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
];

const FORM_LABELS = {
  application: 'Application Form',
  brochure_download: 'Download Brochure',
  query: 'Query',
};

// Values used in the Application form's "Applying for" dropdown -> text shown to students
const COURSE_LABELS = {
  cloud: 'AWS Cloud Computing',
  fullstack: 'Python Programming',
  ml: 'Python Full Stack Web Development',
  genai: 'Machine Learning - AI',
  clouddevops: 'MERN Stack Development',
  mldevops: 'Generative AI + Machine Learning',
  fullStackMachineLearning: 'Full Stack + Machine Learning',
  CloudComputingAndFullStack: 'Cloud Computing + Full Stack Web Development',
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

    // Email after the row is saved, so a mail problem never loses an entry
    let emailStatus = 'Sent';
    try {
      sendNotification_(record);
    } catch (mailErr) {
      emailStatus = 'Failed: ' + mailErr.message;
      console.error('Email failed', mailErr);
    }
    sheet.getRange(rowNumber, HEADERS.indexOf('Email Status') + 1).setValue(emailStatus);

    return json_({ ok: true, row: rowNumber, email: emailStatus });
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
    type === 'application' ? 'application' : 'query';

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
  r._formType = formType;
  return r;
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#dc2626')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd-mmm-yyyy hh:mm:ss');
    sheet.getRange('E:E').setNumberFormat('@'); // keep phone numbers as text
  }
  return sheet;
}

function sendNotification_(r) {
  let action;
  if (r._formType === 'brochure_download') {
    action = 'Downloaded the Brochure' + (r['Course / Applying For'] ? ' (' + r['Course / Applying For'] + ')' : '');
  } else if (r._formType === 'application') {
    action = 'Application Form' + (r['Course / Applying For'] ? ' (' + r['Course / Applying For'] + ')' : '');
  } else {
    action = 'Sent a Query';
  }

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

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ------------------------- run these from the editor -------------------------

/** Run once: creates the tab + header row and asks for permissions. */
function setup() {
  getSheet_();
  MailApp.getRemainingDailyQuota();
}

/** Adds a test row and sends a test email (delete the row afterwards). */
function testSubmission() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        formType: 'brochure_download',
        secret: SECRET,
        fullName: 'Test Student',
        email: 'test@example.com',
        phone: '9876543210',
        college: 'Test College',
        courseName: 'AWS Cloud Computing',
        query: 'This is a test entry',
      }),
    },
  });
  console.log(res.getContent());
}
