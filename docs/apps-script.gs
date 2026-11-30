/**
 * Mind Skills Lab: receive Brain Lab results into this Google Sheet.
 * Paste this into Extensions > Apps Script of a new Google Sheet, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Put the Web app URL into js/sheet-config.js.
 */
const SHEET_NAME = 'results';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const row = flatten(data);
    row.received = new Date().toISOString();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    let headers = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    const missing = Object.keys(row).filter((k) => headers.indexOf(k) === -1);
    if (missing.length) {
      headers = headers.concat(missing);
      sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    sh.appendRow(headers.map((h) => (row[h] === undefined ? '' : row[h])));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function flatten(obj, prefix, out) {
  out = out || {};
  Object.keys(obj || {}).forEach((k) => {
    const v = obj[k];
    const key = prefix ? prefix + '_' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, prefix === undefined && (k === 'metrics') ? '' : key, out);
    else out[key] = Array.isArray(v) ? v.join('|') : v;
  });
  return out;
}
