/**
 * Staple Wellness waitlist: Google Apps Script web app.
 *
 * Paste into the "Staple Wellness waitlist" sheet (Extensions > Apps Script),
 * replace PASTE_SECRET_HERE with the value of WAITLIST_WEBHOOK_SECRET in
 * Vercel, then Deploy > New deployment > Web app (Execute as: Me,
 * Who has access: Anyone). The web app URL goes in WAITLIST_WEBHOOK_URL.
 * Never commit the real secret to this public repo.
 */
const SECRET = 'PASTE_SECRET_HERE';

function doPost(e) {
  const out = (body) =>
    ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);

  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return out({ ok: false, error: 'invalid' });
  }
  if (!data || data.secret !== SECRET) return out({ ok: false, error: 'forbidden' });

  // A leading apostrophe stores every value as plain text, so "+91..." and
  // anything starting with "=" is never read as a formula.
  const text = (value) => "'" + String(value == null ? '' : value).slice(0, 254);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActiveSpreadsheet()
      .getSheets()[0]
      .appendRow([text(data.createdAt), text(data.email), text(data.phone), text(data.interest), text(data.source)]);
  } finally {
    lock.releaseLock();
  }
  return out({ ok: true });
}
