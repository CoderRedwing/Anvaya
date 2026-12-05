// Google Apps Script web app, attached to your Google Sheet.
// Tabs (created automatically if missing):
//   Signups : Time | Email
//   Clicks  : Time | Button | Device   (anonymous, one row per device per button)
// The public page only receives a count once it passes PUBLIC_THRESHOLD.
const PUBLIC_THRESHOLD = 1000;

// Finds a tab by name, ignoring case and stray spaces. Creates it only if truly missing.
function findTab_(name) {
  const want = name.trim().toLowerCase();
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()
    .find((s) => s.getName().trim().toLowerCase() === want) || null;
}

function tab_(name, headers) {
  let sh = findTab_(name);
  if (!sh) {
    try {
      sh = SpreadsheetApp.getActiveSpreadsheet().insertSheet(name);
    } catch (err) {
      sh = findTab_(name); // another request created it first
      if (!sh) throw err;
    }
    if (sh.getLastRow() === 0) sh.appendRow(headers);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (d.action === 'click') {
      const sh = tab_('Clicks', ['Time', 'Button', 'Device']);
      const rows = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 2).getValues() : [];
      const seen = rows.some((r) => r[0] === d.button && r[1] === d.device);
      if (!seen && d.button && d.device) sh.appendRow([new Date(), d.button, d.device]);
      CacheService.getScriptCache().remove('count');
    } else {
      const sh = tab_('Signups', ['Time', 'Email']);
      const email = String(d.email || '').trim().toLowerCase();
      const emails = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues().flat() : [];
      if (email && !emails.includes(email)) sh.appendRow([new Date(), email]);
    }
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Public and read-only: never creates tabs. Sends a count only at or above PUBLIC_THRESHOLD.
function doGet() {
  const cache = CacheService.getScriptCache();
  let n = cache.get('count');
  if (n === null) {
    const sh = findTab_('Clicks');
    const devices = sh && sh.getLastRow() > 1 ? sh.getRange(2, 3, sh.getLastRow() - 1, 1).getValues().flat() : [];
    n = String(new Set(devices).size);
    cache.put('count', n, 300);
  }
  n = Number(n);
  return json_(n >= PUBLIC_THRESHOLD ? { visible: true, count: n } : { visible: false });
}
