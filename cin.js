// Checking rules only. No page code here, so it can be tested on its own.

const STATES = {
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh', AS:'Assam',
  BR:'Bihar', CH:'Chandigarh', CT:'Chhattisgarh', DD:'Daman and Diu', DL:'Delhi',
  DN:'Dadra and Nagar Haveli', GA:'Goa', GJ:'Gujarat', HP:'Himachal Pradesh', HR:'Haryana',
  JH:'Jharkhand', JK:'Jammu and Kashmir', KA:'Karnataka', KL:'Kerala', LD:'Lakshadweep',
  LH:'Ladakh', MH:'Maharashtra', ML:'Meghalaya', MN:'Manipur', MP:'Madhya Pradesh',
  MZ:'Mizoram', NL:'Nagaland', OD:'Odisha', OR:'Odisha', PB:'Punjab', PN:'Maharashtra (RoC Pune)',
  PY:'Puducherry', RJ:'Rajasthan', SK:'Sikkim', TG:'Telangana', TN:'Tamil Nadu', TR:'Tripura',
  TS:'Telangana', TZ:'Tamil Nadu (RoC Coimbatore)', UP:'Uttar Pradesh', UR:'Uttarakhand',
  UT:'Uttarakhand', WB:'West Bengal'
};

// Reported for Registrar offices opened in 2026. Not confirmed from an official source.
const NEW_STATES = {
  DC:'Delhi (RoC Delhi-II)', MR:'Maharashtra (RoC Mumbai-II)', ME:'Maharashtra (RoC Nagpur)',
  UW:'Uttar Pradesh (RoC UP-II)', WR:'West Bengal (RoC Kolkata-II)'
};

const TYPES = {
  PTC:'Private limited company', PLC:'Public limited company', OPC:'One person company',
  GOI:'Central government company', SGC:'State government company',
  NPL:'Not-for-profit (Section 8) company', FTC:'Foreign subsidiary (private)',
  FLC:'Foreign subsidiary (public)', GAP:'General association (public)',
  GAT:'General association (private)', ULL:'Unlimited company (public)',
  ULT:'Unlimited company (private)'
};

// The six parts of a CIN: where each starts and ends.
const PARTS = [
  { key:'listing', label:'Listing status', start:0, end:1 },
  { key:'industry', label:'Industry code', start:1, end:6 },
  { key:'state', label:'State', start:6, end:8 },
  { key:'year', label:'Year of incorporation', start:8, end:12 },
  { key:'type', label:'Company type', start:12, end:15 },
  { key:'number', label:'Registration number', start:15, end:21 }
];

// Remove things people paste by accident: spaces, quotes, trailing commas.
function clean(line) {
  return line.toUpperCase()
    .replace(/[\u2010-\u2015]/g, '-')      // long dashes become a hyphen
    .replace(/[\s\u200B\uFEFF"']/g, '')
    .replace(/[,;.]+$/, '');
}

function checkLLPIN(value) {
  const errors = [];
  if (!value.includes('-')) errors.push('Missing hyphen. Did you mean ' + value.slice(0, 3) + '-' + value.slice(3) + '?');
  return { value, kind:'LLP', valid: errors.length === 0, errors, notes: [], parts: [] };
}

function checkCIN(value, currentYear) {
  const errors = [], notes = [], parts = [];
  if (value.length !== 21) {
    errors.push('A CIN has 21 characters. This has ' + value.length + '.');
    return { value, kind:'Unknown', valid:false, errors, notes, parts };
  }
  for (const p of PARTS) {
    const text = value.slice(p.start, p.end);
    let meaning = text, error = '';
    if (p.key === 'listing') {
      if (text === 'L') meaning = 'Listed';
      else if (text === 'U') meaning = 'Unlisted';
      else error = 'Character 1 must be L or U, not "' + text + '".';
    } else if (p.key === 'industry' && !/^\d{5}$/.test(text)) {
      error = 'Characters 2-6 (industry code) must be 5 digits, not "' + text + '".';
    } else if (p.key === 'state') {
      meaning = STATES[text] || NEW_STATES[text];
      if (!meaning) error = 'Characters 7-8: "' + text + '" is not a known state code.';
      if (NEW_STATES[text]) notes.push('"' + text + '" is a newer office code. Please confirm it on the MCA site.');
    } else if (p.key === 'year') {
      if (!/^\d{4}$/.test(text)) error = 'Characters 9-12 (year) must be 4 digits, not "' + text + '".';
      else if (+text > currentYear) error = 'Year ' + text + ' is in the future.';
      else if (+text < 1850) error = 'Year ' + text + ' is too early to be a year of incorporation.';
    } else if (p.key === 'type') {
      meaning = TYPES[text];
      if (!meaning) error = 'Characters 13-15: "' + text + '" is not a known company type.';
    } else if (p.key === 'number' && !/^\d{6}$/.test(text)) {
      error = 'Characters 16-21 (registration number) must be 6 digits, not "' + text + '".';
    }
    if (error) errors.push(error);
    parts.push({ key:p.key, label:p.label, text, meaning: error ? 'Not recognised' : meaning, error: !!error });
  }
  if (value[0] === 'L' && value.slice(12, 15) === 'PTC') {
    notes.push('A listed private company is unusual (it may have listed debt). Please verify.');
  }
  return { value, kind:'Company', valid: errors.length === 0, errors, notes, parts };
}

function check(line, currentYear = new Date().getFullYear()) {
  const value = clean(line);
  if (/^[A-Z]{3}-?\d{4}$/.test(value)) return checkLLPIN(value);
  if (/^[A-Z]{3}-/.test(value)) {
    return { value, kind:'LLP', valid:false, notes:[], parts:[],
      errors:['An LLPIN is 3 letters, a hyphen and 4 digits, like AAA-1234.'] };
  }
  return checkCIN(value, currentYear);
}

// Check a whole pasted list. Blank lines are skipped but still counted for line numbers.
function checkList(text, currentYear) {
  const seen = new Map(), results = [];
  text.split(/\r?\n|\r/).forEach((line, i) => {
    if (!clean(line)) return;
    const result = check(line, currentYear);
    result.line = i + 1;
    if (seen.has(result.value)) result.notes.push('Duplicate of line ' + seen.get(result.value) + '.');
    else seen.set(result.value, i + 1);
    results.push(result);
  });
  return results;
}

if (typeof module !== 'undefined') module.exports = { check, checkList, clean };
