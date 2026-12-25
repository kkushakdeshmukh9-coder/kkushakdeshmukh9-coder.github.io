// GEHA pre-registrations: adds each website sign-up as a row in the "Sign-ups" tab.
// Runs inside the "GEHA pre-registrations" Google Sheet (Extensions > Apps Script).

var TAB = "Sign-ups";
var MAX_LENGTH = 300;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    if (d._honey) return reply({ ok: true }); // hidden box that only spam bots fill in

    var name = clean(d.name), phone = clean(d.phone), email = clean(d.email);
    if (!name || (!phone && !email) || !d.consent) {
      return reply({ ok: false, error: "missing details" });
    }

    lock.waitLock(20000);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
    var code = clean(d.my_referral_code);
    var last = lastSignupRow(sheet);

    // The same person pressing the button twice should not make two rows.
    if (last > 1) {
      var rows = sheet.getRange(2, 1, last - 1, 10).getValues();
      for (var i = 0; i < rows.length; i++) {
        if (String(rows[i][9]) === code && String(rows[i][2]) === phone && String(rows[i][3]) === email) {
          return reply({ ok: true, duplicate: true });
        }
      }
    }

    var row = last + 1;
    if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 200);
    sheet.getRange(row, 1, 1, 12).setValues([[
      new Date(),
      text(name),
      text(phone),
      text(email),
      text(clean(d.role)),
      text(clean(d.locality)),
      text(clean(d.movein)),
      text(clean(d.budget)),
      text(clean(d.source)),
      text(code),
      text(clean(d.referred_by_code).toUpperCase()),
      "Yes"
    ]]);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "not saved" });
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app link in a browser shows this, so you can check that it is on.
function doGet() {
  return reply({ ok: true, message: "GEHA sign-up saver is on" });
}

function lastSignupRow(sheet) {
  var names = sheet.getRange(1, 2, sheet.getMaxRows(), 1).getValues();
  for (var i = names.length - 1; i > 0; i--) if (names[i][0] !== "") return i + 1;
  return 1;
}

function clean(v) {
  return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, MAX_LENGTH);
}

// The leading ' makes Sheets keep the value as plain text, so nothing a visitor types can run as a formula.
function text(v) {
  return v === "" ? "" : "'" + v;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
