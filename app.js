// Page behaviour: read the input, call checkList() from cin.js, draw the results.

const $ = id => document.getElementById(id);
const PAGE = 100;               // rows drawn at a time, so long lists stay fast
let results = [], shown = PAGE;

const EXAMPLE = [
  'L17110MH1973PLC019786',      // real example from the task
  'U72900KA2015PTC082988',      // made-up, valid format
  'AAA-1234',
  'X72900KA2015PTC082988',      // wrong first letter
  'U72900ZZ2090ABC12345'        // too short
].join('\n');

// Never put pasted text into the page without escaping it.
const safe = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function partOf(r, key) {
  const p = r.parts.find(x => x.key === key);
  return p && !p.error ? p.meaning : '';
}

function rowHTML(r) {
  const llp = r.kind === 'LLP';
  const cell = (label, value) =>
    `<span class="cell" data-label="${label}">${safe(value || '—')}</span>`;
  const coloured = r.parts.length
    ? `<div class="code">${r.parts.map(p => `<span class="seg ${p.key}${p.error ? ' bad' : ''}">${safe(p.text)}</span>`).join('')}</div>
       <dl>${r.parts.map(p => `<div class="${p.key}${p.error ? ' bad' : ''}"><dt>${p.label}</dt><dd><b>${safe(p.text)}</b> ${p.meaning === p.text ? '' : safe(p.meaning)}</dd></div>`).join('')}</dl>`
    : (llp && r.valid ? '<p>This is a Limited Liability Partnership. An LLPIN does not contain the state or year. LLPs are not listed on stock exchanges.</p>' : '');
  return `<li class="${r.valid ? 'ok' : 'no'}">
    <button class="row" aria-expanded="false">
      <span class="line">${r.line}</span>
      <span class="number">${safe(r.value)}</span>
      <span class="badge">${r.valid ? '✓ Valid' : '✕ Invalid'}</span>
      ${cell('Type', llp ? 'LLP' : partOf(r, 'type'))}
      ${cell('Listed', llp ? 'Not listed (LLP)' : partOf(r, 'listing'))}
      ${cell('State', llp ? 'Not in LLPIN' : partOf(r, 'state'))}
      ${cell('Year', llp ? 'Not in LLPIN' : partOf(r, 'year'))}
      ${r.errors.length ? `<span class="why">${safe(r.errors[0])}${r.errors.length > 1 ? ` (+${r.errors.length - 1} more)` : ''}</span>` : ''}
      ${r.notes.length ? `<span class="note">${safe(r.notes.join(' '))}</span>` : ''}
    </button>
    <div class="detail" hidden>
      ${r.errors.length ? `<ul class="errors">${r.errors.map(e => `<li>${safe(e)}</li>`).join('')}</ul>` : ''}
      ${coloured}
    </div>
  </li>`;
}

function draw() {
  const visible = $('errorsOnly').checked ? results.filter(r => !r.valid) : results;
  $('list').innerHTML = visible.slice(0, shown).map(rowHTML).join('')
    || '<li class="empty">No errors. Every number has a valid format.</li>';
  $('moreBtn').hidden = visible.length <= shown;
  $('moreBtn').textContent = `Show more (${visible.length - shown} left)`;
}

function run() {
  results = checkList($('input').value);
  shown = PAGE;
  $('errorsOnly').checked = false;
  $('results').hidden = results.length === 0;
  $('message').textContent = results.length ? '' : 'Nothing to check yet. Paste at least one number, or try the example.';
  if (!results.length) return;
  const valid = results.filter(r => r.valid).length;
  $('summary').innerHTML =
    `<div><b>${results.length}</b> checked</div><div class="ok"><b>${valid}</b> valid</div><div class="no"><b>${results.length - valid}</b> invalid</div>`;
  draw();
}

$('checkBtn').onclick = run;
$('exampleBtn').onclick = () => { $('input').value = EXAMPLE; run(); };
$('clearBtn').onclick = () => { $('input').value = ''; $('results').hidden = true; $('message').textContent = ''; $('input').focus(); };
$('errorsOnly').onchange = () => { shown = PAGE; draw(); };
$('moreBtn').onclick = () => { shown += PAGE; draw(); };
$('input').onkeydown = e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run(); };
$('list').onclick = e => {
  const row = e.target.closest('.row');
  if (!row) return;
  const open = row.getAttribute('aria-expanded') === 'true';
  row.setAttribute('aria-expanded', !open);
  row.nextElementSibling.hidden = open;
};
