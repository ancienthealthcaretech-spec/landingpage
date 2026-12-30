/**
 * Saves website enquiries to a private Google Sheet. The website sends them here.
 *
 * 1. Make a Google Sheet, then open Extensions > Apps Script and paste this file in.
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *    "Anyone" lets the website add a row. It does not let anyone read the sheet.
 * 3. Copy the web app link into `leadSheet` in lib/site.ts, then build the website again.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var lead = JSON.parse(e.postData.contents);
    var digits = String(lead.phone || "").replace(/\D/g, "");
    if (!lead.name || digits.length < 10 || digits.length > 15) return done_("skipped");
    var book = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = book.getSheetByName("Leads") || book.insertSheet("Leads");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received", "Name", "Phone", "Interested in", "Came from", "Page", "Status"]);
      sheet.setFrozenRows(1);
    }
    var row = [new Date(), clean_(lead.name, 80), clean_(lead.phone, 20), clean_(lead.topic, 100), clean_(lead.from, 10), clean_(lead.page, 100), "New"];
    sheet.appendRow(row);
    return done_("saved");
  } finally {
    lock.releaseLock();
  }
}

/** Shortens the text, and stops a visitor's text from being read as a formula. */
function clean_(value, length) {
  var text = String(value || "").slice(0, length);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function done_(word) {
  return ContentService.createTextOutput(word);
}
