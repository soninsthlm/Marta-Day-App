/**
 * Marta's day: Google Sheet sync for the GitHub Pages app.
 *
 * Paste this into the sheet's Apps Script editor (Extensions > Apps Script),
 * then Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 * Copy the web app link (it ends in /exec) into the app under "Google Sheet sync".
 * Keep that link private: anyone who has it can add ticks to the sheet.
 *
 * The Sync tab holds one row per day and item:
 *   Date | Key | Value | By | Updated | Activity | Type | Group
 * Updated is a time in milliseconds. For each day and item the newest row wins,
 * so an untick is a row with an empty Value and a newer Updated time.
 */
const TAB = 'Sync';
const COLS = 8;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const KEY = /^[a-z][a-z0-9_]{0,19}$/;

function doGet(e) {
  const since = (e && e.parameter && e.parameter.since) || '';
  return json_({ ok: true, rows: read_(since) });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return json_({ ok: false, error: 'bad json' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { merge_(Array.isArray(body.rows) ? body.rows.slice(0, 500) : []); }
  finally { lock.releaseLock(); }
  return json_({ ok: true, rows: read_(body.since || '') });
}

function sheet_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(TAB);
  if (!sh) throw new Error('No tab called ' + TAB);
  return sh;
}

function read_(since) {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, COLS).getValues()
    .map(r => [String(r[0]), String(r[1]), String(r[2]), String(r[3]), Number(r[4]) || 0, String(r[5]), String(r[6]), String(r[7])])
    .filter(r => DAY.test(r[0]) && (!since || r[0] >= since));
}

// Text that Sheets would read as a formula gets a leading apostrophe.
function text_(v, max) {
  const s = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function merge_(rows) {
  if (!rows.length) return;
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  const have = {};
  if (n > 0) {
    sh.getRange(2, 1, n, 5).getValues().forEach((r, i) => {
      const k = r[0] + '|' + r[1], u = Number(r[4]) || 0;
      if (!have[k] || u > have[k].u) have[k] = { row: i + 2, u: u };
    });
  }
  const add = [];
  rows.forEach(r => {
    if (!Array.isArray(r) || !DAY.test(String(r[0])) || !KEY.test(String(r[1]))) return;
    const u = Number(r[4]) || 0;
    const out = [String(r[0]), String(r[1]), text_(r[2], 1000), text_(r[3], 20), u, text_(r[5], 80), text_(r[6], 20), text_(r[7], 40)];
    const k = out[0] + '|' + out[1];
    const h = have[k];
    if (!h) { have[k] = { add: add.length, u: u }; add.push(out); }
    else if (u > h.u) {
      if (h.add != null) add[h.add] = out;
      else sh.getRange(h.row, 1, 1, COLS).setValues([out]);
      h.u = u;
    }
  });
  if (add.length) {
    const start = sh.getLastRow() + 1;
    const need = start + add.length - 1 - sh.getMaxRows();
    if (need > 0) sh.insertRowsAfter(sh.getMaxRows(), need + 500);
    sh.getRange(start, 1, add.length, 4).setNumberFormat('@');
    sh.getRange(start, 5, add.length, 1).setNumberFormat('0');
    sh.getRange(start, 1, add.length, COLS).setValues(add);
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
