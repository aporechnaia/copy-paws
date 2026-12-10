# Send Emails from Google Sheets Automatically (Free, No Coding)

Code and AI prompt from the Copy Paws video.

<a href="https://youtu.be/Am3KZ3-ldVE"><img src="https://img.youtube.com/vi/Am3KZ3-ldVE/maxresdefault.jpg" width="560" alt="Watch the video"></a>

[![Watch on YouTube](https://img.shields.io/badge/Watch_on-YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/Am3KZ3-ldVE)

## What it does

- Sends a personal payment reminder email to every row of your sheet
- Writes **Sent** in the Status column after each email
- Skips rows that are already **Sent**, so nobody gets the same email twice
- Adds a **Payment Reminders** menu to the sheet, so anyone on your team can run it without opening the code

## Sheet layout

| Name | Email | Amount | Status |
|------|-------|--------|--------|
| John | john@example.com | $120.00 | |
| Maria | maria@example.com | $85.00 | |

The first row must be the header. Column order matters: Name, Email, Amount, Status.

## Setup

1. Open your Google Sheet.
2. Go to **Extensions → Apps Script**.
3. Delete everything in the editor and paste the code from [`Code.gs`](Code.gs).
4. Click **Save**.
5. Select `sendPaymentReminders` at the top and click **Run**.
6. Google will ask for permission. If you see **"Google hasn't verified this app"**, click **Advanced → Go to (project name) → Allow**. This appears because it is your own script, and you only do it once.
7. Reload the sheet. A new **Payment Reminders** menu appears.

## Things to know

- A free Gmail account can send about **100 emails a day** from scripts.
- Always test with your own email addresses first. Tip: `you+john@gmail.com`, `you+maria@gmail.com` all arrive in your own inbox.
- Run it twice on purpose: the second run should say **Sent 0**. If it sends again, the "skip Sent rows" check is missing.

The AI prompt is in [`prompt.md`](prompt.md).
