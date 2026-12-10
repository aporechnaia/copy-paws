/**
 * Creates a custom menu in the Google Sheet when opened.
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Payment Reminders')
    .addItem('Send Reminder Emails', 'sendPaymentReminders')
    .addToUi();
}

/**
 * Loops through rows, sends payment reminder emails, and updates Status to "Sent".
 */
function sendPaymentReminders() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();

  // Uses the sheet's currency formatting (e.g., "$120.00") so formatting stays intact
  const displayValues = dataRange.getDisplayValues();

  let sentCount = 0;

  // Start at index 1 to skip the header row (Name, Email, Amount, Status)
  for (let i = 1; i < values.length; i++) {
    const name = values[i][0];
    const email = values[i][1];
    const formattedAmount = displayValues[i][2];
    const status = values[i][3].toString().trim();

    // Skip empty rows or rows already marked as "Sent"
    if (!email || status.toLowerCase() === 'sent') {
      continue;
    }

    const subject = 'Payment Reminder';
    const body = `Hi ${name},\n\n` +
                 `This is a friendly reminder that a payment of ${formattedAmount} is currently due.\n\n` +
                 `Please let us know once this has been processed or if you have any questions.\n\n` +
                 `Best regards,`;

    try {
      MailApp.sendEmail(email, subject, body);

      // Write "Sent" to Column D (column index 4) and flush immediately
      sheet.getRange(i + 1, 4).setValue('Sent');
      SpreadsheetApp.flush();
      sentCount++;
    } catch (error) {
      Logger.log(`Failed to send email to ${email} on row ${i + 1}: ${error.message}`);
    }
  }

  SpreadsheetApp.getUi().alert(`Done! Sent ${sentCount} reminder email(s).`);
}
