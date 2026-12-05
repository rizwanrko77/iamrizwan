/**
 * iamrizwan.com — contact form backend (Google Apps Script)
 *
 * Receives the "Start a conversation" form, saves each submission as a row in
 * the "Leads" sheet, and emails the sender a copy with Rizwan and any
 * teammates they added in CC.
 *
 * Setup: paste into the Apps Script project bound to the Google Sheet,
 * run setup() once, then Deploy > Manage deployments > Edit > New version.
 */

// Written in pieces so bots scanning this public repo don't pick up the address
var OWNER_EMAIL = ['hello', 'iamrizwan.com'].join('@');
var SITE_URL = 'https://iamrizwan.com';
var BOOKING_URL = 'https://cal.com/iamrizwan/introduction';

var SHEET_NAME = 'Leads';
var HEADERS = [
  'Timestamp',
  'Name',
  'Email',
  'Website',
  'About the product / business',
  'Real customers?',
  'Existing sales team?',
  'Additional notes',
  'Team emails',
  'Status',
  'Email status',
];

var MAX_TEAM = 5;
var DUPLICATE_WINDOW_SECONDS = 60; // ignore the same email submitting twice within a minute
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ─────────────────────────────────────────────
// Web app entry points
// ─────────────────────────────────────────────

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: real people never fill this hidden field
    if (data.companyFax) return json_({ status: 'success' });

    var lead = clean_(data);
    var problem = validate_(lead);
    if (problem) return json_({ status: 'error', message: problem });

    // Skip accidental double submissions
    var cache = CacheService.getScriptCache();
    var key = 'lead:' + lead.email.toLowerCase();
    if (cache.get(key)) return json_({ status: 'success' });
    cache.put(key, '1', DUPLICATE_WINDOW_SECONDS);

    var row = saveLead_(lead);
    var emailStatus = sendConfirmation_(lead);
    getSheet_().getRange(row, HEADERS.indexOf('Email status') + 1).setValue(emailStatus);

    return json_({ status: 'success' });
  } catch (error) {
    console.error('Submission error:', error);
    return json_({ status: 'error', message: String(error) });
  }
}

// Visiting the web app URL in a browser shows this, handy to check it's live
function doGet() {
  return json_({ status: 'ok', service: 'iamrizwan.com contact form' });
}

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function clean_(data) {
  var team = Array.isArray(data.team) ? data.team : String(data.team || '').split(/[\s,;]+/);
  var email = text_(data.email, 254).toLowerCase();

  var seen = {};
  team = team
    .map(function (t) { return text_(t, 254).toLowerCase(); })
    .filter(function (t) {
      if (!t || !EMAIL_RE.test(t) || t === email || t === OWNER_EMAIL || seen[t]) return false;
      seen[t] = true;
      return true;
    })
    .slice(0, MAX_TEAM);

  return {
    name: text_(data.name, 120),
    email: email,
    website: text_(data.website, 300),
    about: text_(data.about, 5000),
    customers: text_(data.customers, 300),
    salesTeam: text_(data.salesTeam, 300),
    notes: text_(data.notes, 5000),
    team: team,
  };
}

function validate_(lead) {
  if (!lead.name || !lead.email || !lead.website || !lead.about || !lead.customers || !lead.salesTeam) {
    return 'Please fill in all the required fields.';
  }
  if (!EMAIL_RE.test(lead.email)) return 'Please enter a valid email address.';
  return null;
}

function saveLead_(lead) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      safe_(lead.name),
      safe_(lead.email),
      safe_(lead.website),
      safe_(lead.about),
      safe_(lead.customers),
      safe_(lead.salesTeam),
      safe_(lead.notes),
      safe_(lead.team.join(', ')),
      'NEW',
      'pending',
    ]);
    return sheet.getLastRow();
  } finally {
    lock.releaseLock();
  }
}

function sendConfirmation_(lead) {
  try {
    var subject = 'Rizwan + ' + lead.name + ': ' + lead.website;
    var body =
      'Hi ' + lead.name + ',\n\n' +
      'Thank you for reaching out. I read every message myself and will reply to this email personally.\n\n' +
      'If you would like to skip ahead, you can book a discovery call here:\n' +
      BOOKING_URL + '\n\n' +
      'Here is a copy of what you sent:\n\n' +
      '————————————————————————\n' +
      'Name: ' + lead.name + '\n' +
      'Email: ' + lead.email + '\n' +
      'Website: ' + lead.website + '\n' +
      'Real customers: ' + lead.customers + '\n' +
      'Existing sales team: ' + lead.salesTeam + '\n\n' +
      'About the product / business:\n' + lead.about + '\n\n' +
      (lead.notes ? 'Additional notes:\n' + lead.notes + '\n\n' : '') +
      (lead.team.length ? 'Team: ' + lead.team.join(', ') + '\n' : '') +
      '————————————————————————\n\n' +
      'Best,\n' +
      'Rizwan\n' +
      SITE_URL + '\n\n' +
      '---\n' +
      'This confirmation is automatic, but the reply will come from me.';

    var cc = [OWNER_EMAIL].concat(lead.team).join(',');

    GmailApp.sendEmail(lead.email, subject, body, {
      from: OWNER_EMAIL, // must be the script owner's address or a verified "Send mail as" alias
      cc: cc,
      replyTo: OWNER_EMAIL,
      name: 'Rizwan',
    });
    return 'sent';
  } catch (error) {
    console.error('Email error:', error);
    return 'failed: ' + String(error).slice(0, 200);
  }
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd mmm yyyy, hh:mm');
  }
  return sheet;
}

function text_(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

// Stops values like "=IMPORTXML(...)" being run as spreadsheet formulas
function safe_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ─────────────────────────────────────────────
// Run these from the editor
// ─────────────────────────────────────────────

/** Run once: creates the "Leads" tab and asks for permissions. */
function setup() {
  getSheet_();
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone('Asia/Kolkata');
}

/** Sends a fake submission through the whole flow; the email goes to you. */
function testLead() {
  var result = doPost({
    postData: {
      contents: JSON.stringify({
        name: 'Test Founder',
        email: OWNER_EMAIL,
        website: 'example.com',
        about: 'Testing the contact form.',
        customers: 'Not yet',
        salesTeam: 'No',
        notes: '',
        team: [],
      }),
    },
  });
  console.log(result.getContent());
}
