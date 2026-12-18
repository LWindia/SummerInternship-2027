# Website forms → Google Sheet + Email + Slack (#summer2027_query)

All website forms go to one Google Sheet through Google Apps Script
(`google-apps-script/Code.gs`). For each submission the script:

1. adds a row to the **All Submissions** tab,
2. emails `NOTIFY_EMAIL`,
3. posts a message to Slack **#summer2027_query**.

| Website form | Where | Sheet "Form" column |
|---|---|---|
| Get Free Career Counselling pop-up | Homepage, about 6 s after landing | Counselling Pop-up |
| Download Brochure | Every program card and course page | Download Brochure |
| Application form | /application-form | Application Form |
| Contact Us (hero) and "Confused About the Right Internship?" | Homepage | Query |

How the data flows: browser → website API route (`/api/...`) → `GOOGLE_SCRIPT_URL` → Apps Script → Sheet + Email + Slack.
The secret URLs live only on the server (`.env`) and in Script Properties. They never reach the browser.

---

## Step 1: Create the Slack webhook for #summer2027_query

1. In Slack, create the channel **#summer2027_query** if it does not exist yet.
2. Open https://api.slack.com/apps → **Create New App** → **From scratch**.
   - App name: `Summer 2027 Website Leads`
   - Workspace: your LinuxWorld workspace → **Create App**.
3. In the left menu: **Incoming Webhooks** → set **Activate Incoming Webhooks** to **On**.
4. Click **Add New Webhook to Workspace**, choose **#summer2027_query**, then click **Allow**.
   (If your workspace needs admin approval, a Slack admin must approve the app first.)
5. Copy the **Webhook URL**. It starts with `https://hooks.slack.com/services/...`.
   Treat it like a password: anyone who has it can post to the channel.

## Step 2: Create or open the Google Sheet

1. Use your existing submissions sheet, or create a new Google Sheet
   (e.g. *Summer Internship 2027 – Website Leads*).
2. **Extensions → Apps Script**.

## Step 3: Paste the script

1. In the Apps Script editor, open `Code.gs`, delete what is there, and paste the whole of
   `google-apps-script/Code.gs` from this project.
2. Check the settings at the top:
   - `NOTIFY_EMAIL`: who receives the email alerts.
   - `SECRET`: optional but recommended. Set any long random text, e.g. `lw-summer27-8f3k2q9x`.
     You will put the same text on the website in Step 6.
3. Click **Save** (disk icon).

## Step 4: Store the Slack webhook in Script Properties

1. In the Apps Script editor: **Project Settings** (gear icon, left).
2. Scroll to **Script Properties** → **Add script property**:
   - Property: `SLACK_WEBHOOK_URL`
   - Value: the webhook URL from Step 1
3. **Save script properties**.

(The URL is kept here rather than in the code, so it is never in the website's git repository.)

## Step 5: Give permissions and test

1. Back in **Editor**, choose the function **`setup`** in the drop-down and click **Run**.
   Google asks for permission: **Review permissions** → choose your account →
   *Advanced* → *Go to (project name)* → **Allow**.
   The script asks for three permissions: Sheets, sending email, and connecting to an external service (Slack).
2. Run **`testSlack`**. A test message should appear in **#summer2027_query**.
   The log (View → Logs / Execution log) shows `Slack (#summer2027_query): Sent`.
3. Run **`testSubmission`**. Check that a row appears in *All Submissions*, the email arrives, and the
   Slack message appears. **Email Status** should say `Sent`. Delete the test row afterwards.

If no Slack message arrives, open **Executions** (left menu) → the latest run → log. It shows:
- `Not set up (no SLACK_WEBHOOK_URL)`: Step 4 was not saved, or the property name is misspelled.
- `Failed: HTTP 404 no_service` / `invalid_token`: the webhook was deleted or copied wrongly. Repeat Step 1.
- `Failed: HTTP 403 ...`: the app was removed from the channel. Add the webhook again.

## Step 6: Deploy as a Web app and connect the website

1. **Deploy → New deployment** → gear icon → **Web app**.
   - Description: `Summer 2027 forms`
   - Execute as: **Me**
   - Who has access: **Anyone**
   → **Deploy**, then copy the **Web app URL** (ends with `/exec`).
2. Open that URL in a browser. It should show
   `{"ok":true,"message":"Summer Internship form script is running"}`.
3. On the website server (and in a local `.env` file in the project root for testing), set:

   ```env
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec
   GOOGLE_SCRIPT_SECRET=the same text as SECRET in Code.gs (or leave empty if SECRET is '')
   ```

   - Vercel: Project → Settings → Environment Variables → add both → **Redeploy**.
   - Your own server: put them in `.env` and restart the app (`npm run build && npm start`).

## Step 7: Test from the website

1. Open the homepage in a **private/incognito window** (the pop-up shows once per browser session,
   and never again after the visitor has sent any form).
2. Wait about 6 seconds, fill in **Get Free Career Counselling** and submit.
3. Check: new **Counselling Pop-up** row in the sheet → email → message in **#summer2027_query**.
4. Repeat with a **Download Brochure** form, the **Application form** and the **Contact** form.

## Updating the script later

After any change to `Code.gs`: **Deploy → Manage deployments → Edit (pencil) →
Version: New version → Deploy**. The `/exec` URL stays the same, so the website needs no change.
If you skip this step, the old code keeps running.

---

### Notes
- **Existing sheet:** the new script adds the new column **Page** at the end of the header row
  automatically. Old rows are not changed. Slack results are not saved in the sheet.
- **Slack message shows:** Name, Email, WhatsApp Number (with an Open WhatsApp link), Course, Page
  (link to the page the form was sent from) and Message, plus College, Branch, etc. when filled in.
- **Order of steps:** the row is always saved first. If email or Slack fails, the lead is still in the sheet,
  and the Email Status column / execution log show what failed.
- **Daily limits:** Gmail through Apps Script can send about 100 emails/day on a free Google account
  and 1,500/day on Google Workspace. Slack webhooks allow about 1 message per second.
- **Privacy:** Slack messages contain the student's name, phone and email. Keep
  #summer2027_query a private channel for the counselling team.
