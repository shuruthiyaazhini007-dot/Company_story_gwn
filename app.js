// Flow: read JSON -> clean() finds and handles problems -> render() draws the page
const TO_LAKHS = { rupees: 1 / 100000, lakhs: 1, crores: 100 };
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money = l => (l < 0 ? '−' : '') + (Math.abs(l) >= 100 ? '₹' + +(Math.abs(l) / 100).toFixed(2) + ' crore' : '₹' + +Math.abs(l).toFixed(2) + ' lakh');
const isoDate = d => String(d).replace(/^(\d\d)\/(\d\d)\/(\d{4})$/, '$3-$2-$1');
const niceDate = d => { const t = new Date(d); return isNaN(t) ? d : t.toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'}); };
const startYear = fy => parseInt(fy, 10);
const fyName = y => y + '-' + String(y + 1).slice(2);
const yearOfDate = d => { const [y, m] = d.split('-').map(Number); return m >= 4 ? y : y - 1; };

function clean(data) {
  if (!data || !Array.isArray(data.filings) || !data.filings.length) throw new Error('This file has no filings.');
  const problems = [], seen = new Set(), list = [];
  let dupeYear, dupes = 0, skipped = 0, badDates = 0;
  for (const raw of data.filings) {
    if (!raw || !raw.form || !raw.filed) { skipped++; continue; }
    const f = { ...raw, filed: isoDate(raw.filed) };
    if (f.filed !== raw.filed) badDates++;
    const key = JSON.stringify(Object.entries(f).sort());
    if (seen.has(key)) { dupes++; dupeYear = startYear(f.financial_year); continue; }
    seen.add(key); list.push(f);
  }
  if (dupes) problems.push(['Same filing listed twice', `${dupes} repeated filing found. We counted it once.`, dupeYear]);
  if (badDates) problems.push(['Mixed date formats', 'Some dates were written differently. We read them as day/month/year.']);

  const accounts = {};
  let mixed = new Set();
  for (const f of list.filter(f => f.form === 'Accounts').sort((a, b) => a.filed.localeCompare(b.filed))) {
    const k = TO_LAKHS[f.unit], y = startYear(f.financial_year);
    if (!k || !Number.isFinite(f.revenue) || !Number.isFinite(f.profit) || !y) { skipped++; continue; }
    mixed.add(f.unit);
    const a = { revenue: f.revenue * k, profit: f.profit * k, id: f.id };
    if (accounts[y]) {
      const old = accounts[y];
      a.note = `Revised accounts. Earlier filing ${old.id}: revenue ${money(old.revenue)}, profit ${money(old.profit)}.`;
      problems.push([`${fyName(y)} was filed again`, `We use the later figures. ${a.note}`, y]);
    }
    accounts[y] = a;
  }
  if (mixed.size > 1) problems.unshift(['Money written in different units', `The file uses ${[...mixed].join(', ')}. We converted everything to the same unit.`]);

  // A year 30x+ below both neighbours, that fits when multiplied by 100, is probably a wrong unit
  const ys = Object.keys(accounts).map(Number).sort((a, b) => a - b);
  for (let i = 1; i < ys.length - 1; i++) {
    const a = accounts[ys[i]], p = accounts[ys[i - 1]].revenue, n = accounts[ys[i + 1]].revenue, fixed = a.revenue * 100;
    if (a.revenue > 0 && a.revenue * 30 < Math.min(p, n) && fixed > Math.min(p, n) / 2 && fixed < Math.max(p, n) * 2) {
      a.warning = `As filed: revenue ${money(a.revenue)}, profit ${money(a.profit)}. This looks like the wrong unit (crores written as lakhs).`;
      a.revenue = fixed; a.profit *= 100;
      a.correction = `Our correction (not confirmed): revenue ${money(a.revenue)}, profit ${money(a.profit)}.`;
      problems.push([`${fyName(ys[i])} figures look wrong`, `${a.warning} ${a.correction}`, ys[i]]);
    }
  }
  const missing = [];
  for (let y = ys[0]; y < ys[ys.length - 1]; y++) if (!accounts[y]) missing.push(y);
  if (missing.length) problems.push(['Accounts missing', `No accounts for ${missing.map(fyName).join(', ')} in this data. We show a gap and do not guess.`, missing[0]]);

  const returns = new Set(list.filter(f => f.form === 'Annual return').map(f => startYear(f.financial_year)));
  const noReturn = [];
  for (let y = ys[0]; y <= ys[ys.length - 1]; y++) if (!returns.has(y)) noReturn.push(fyName(y));
  if (noReturn.length) problems.push(['Annual returns not in this data', `None for ${noReturn.join(', ')}. This does not prove they were never filed.`]);

  for (const r of list.filter(f => f.form === 'Loan repaid')) {
    // Clue only: compare the date with the filings whose ID numbers sit just before and after
    const num = f => Number(String(f.id).replace(/\D/g, ''));
    const byId = [...list].sort((x, z) => num(x) - num(z)), at = byId.indexOf(r), before = byId[at - 1], after = byId[at + 1];
    const yearEarlier = f => f && Date.parse(f.filed) - Date.parse(r.filed) > 365 * 864e5;
    const clue = yearEarlier(before) && yearEarlier(after) ? ` Also, its ID ${r.id} sits between ${before.id} (${niceDate(before.filed)}) and ${after.id} (${niceDate(after.filed)}), so the date may be wrong. ID order is only a clue, not proof.` : '';
    const loans = list.filter(f => f.form === 'Loan registered' && f.lender === r.lender && f.amount_inr === r.amount_inr);
    if (!loans.some(l => l.filed <= r.filed)) problems.push(['Loan dates do not add up', `A loan from ${r.lender} shows as repaid on ${niceDate(r.filed)}, before any matching registration${loans[0] ? ' (' + niceDate(loans[0].filed) + ')' : ''}. Please check the original documents.${clue}`, yearOfDate(r.filed)]);
  }
  if (skipped) problems.push(['Unreadable entries', `${skipped} entries had missing or wrong details and were left out.`]);
  return { list, accounts, missing, problems };
}

function eventText(f) {
  const rs = n => money(n / 100000);
  switch (f.form) {
    case 'Incorporation': return `Company started with ${rs(f.capital_inr)} capital. Directors: ${(f.directors || []).join(', ')}`;
    case 'Share allotment': return `Raised ${rs(f.raised_inr)} by issuing ${Number(f.shares).toLocaleString('en-IN')} new shares`;
    case 'Loan registered': return `Loan of ${rs(f.amount_inr)} from ${f.lender} registered`;
    case 'Loan repaid': return `Loan of ${rs(f.amount_inr)} from ${f.lender} shown as repaid`;
    case 'Director joined': return `${f.name} joined as director`;
    case 'Director left': return `${f.name} stopped being a director`;
    case 'Annual return': return `Annual return: ${f.shareholders} shareholders`;
    default: return f.form;
  }
}

const source = id => id ? ` [filing ${id}]` : '';

function chart(title, key, years, accounts) {
  const vals = years.filter(y => accounts[y]).map(y => accounts[y][key]);
  const min = Math.min(0, ...vals), span = Math.max(0, ...vals) - min || 1, zero = -min / span * 100;
  return `<h3>${title}</h3>` + years.map(y => {
    const a = accounts[y];
    if (!a) return `<div class="row"><span>${fyName(y)}</span><span class="gap">No accounts in data</span><span></span></div>`;
    const v = a[key], w = Math.abs(v) / span * 100;
    return `<div class="row"><span>${fyName(y)}${a.warning ? ` <a href="#year-${y}" aria-label="See warning">⚠️</a>` : ''}</span><span class="track"><span class="zero" style="left:${zero}%"></span><span class="bar ${a.warning ? 'guess' : ''}" style="left:${v < 0 ? zero - w : zero}%;width:${w}%;background-color:var(${v < 0 ? '--bad' : key === 'profit' ? '--good' : '--brand'})"></span></span><span class="num">${money(v)}</span></div>`;
  }).join('');
}

function render(data) {
  const { list, accounts, missing, problems } = clean(data);
  const ys = Object.keys(accounts).map(Number).sort((a, b) => a - b);
  if (!ys.length) throw new Error('This file has no readable accounts, so there is no story to show.');
  const first = ys[0], last = ys[ys.length - 1];
  $('name').textContent = data.company || 'Unnamed company';
  const brand = document.querySelector('.brandname');
  const mark = document.querySelector('.brandmark');
  if (brand) brand.textContent = data.company ? data.company.split(' ').slice(0, 2).join(' ') : 'Company';
  if (mark) mark.textContent = (data.company || 'Company').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  $('intro').textContent = `This page turns ${list.length} official-style filings into a short story: how sales and profit changed, what happened each year, and what in the data needs a second look.` + (data.note ? ' ' + data.note : '');

  let html = '<h2>Sales and profit</h2>';
  for (const y of ys) if (accounts[y].warning) html += `<div class="card warn"><p><b>⚠️ Warning for ${fyName(y)}:</b> ${esc(accounts[y].warning)}</p><p>${esc(accounts[y].correction)} Charts use the corrected figure (striped bar).</p></div>`;
  html += chart('Revenue (money from sales)', 'revenue', [...ys, ...missing].sort((a, b) => a - b), accounts);
  html += chart('Profit (burgundy means loss)', 'profit', [...ys, ...missing].sort((a, b) => a - b), accounts);

  html += '<h2>What happened, year by year</h2>';
  const events = list.filter(f => f.form !== 'Accounts').map(f => ({ y: startYear(f.financial_year) || yearOfDate(f.filed), f }));
  const all = [...new Set([...ys, ...missing, ...events.map(e => e.y)])].filter(Number.isFinite).sort((a, b) => a - b);
  for (const y of all) {
    const a = accounts[y], prev = accounts[y - 1], items = [];
    if (a) {
      items.push(`Sales ${money(a.revenue)}, ${a.profit < 0 ? 'loss' : 'profit'} ${money(Math.abs(a.profit))}` + (prev && prev.revenue > 0 ? ` (sales ${a.revenue >= prev.revenue ? 'up' : 'down'} ${Math.abs((a.revenue / prev.revenue - 1) * 100).toFixed(0)}%)` : '') + source(a.id));
      if (a.revenue > 0) items.push(`For every ₹100 of sales, ₹${+Math.abs(a.profit / a.revenue * 100).toFixed(1)} ${a.profit < 0 ? 'was lost' : 'was profit'}`);
      if (a.warning) items.push('⚠️ Corrected figure, see warning above');
      if (a.note) items.push(a.note);
    } else if (missing.includes(y)) items.push('No accounts in this data');
    for (const e of events.filter(e => e.y === y).sort((a, b) => a.f.filed.localeCompare(b.f.filed))) items.push(`${eventText(e.f)} · filed ${niceDate(e.f.filed)}${source(e.f.id)}`);
    const links = problems.map((p, i) => p[2] === y ? `<a class="flag" href="#problem-${i}">⚠️ ${esc(p[0])}</a>` : '').join('');
    html += `<div class="card year" id="year-${y}"><h3>${fyName(y)}</h3><ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>${links}</div>`;
  }
  html += '<p class="mute">The code in [brackets] is the filing each line came from. A year runs from April to March. Events without a year are placed by their filing date.</p>';

  html += `<h2>Problems in the data (${problems.length})</h2>` + (problems.length ? problems.map(([t, d, y], i) => `<div class="card warn" id="problem-${i}"><b>${esc(t)}</b><p>${esc(d)}</p>${y ? `<a href="#year-${y}">Go to ${fyName(y)}</a>` : ''}</div>`).join('') : '<p>No problems found by our checks.</p>');

  const a = accounts[first], b = accounts[last];
  const losses = ys.filter(y => accounts[y].profit < 0).map(fyName);
  html += `<h2>Summary</h2><div class="card"><p>Sales went from <b>${money(a.revenue)}</b> in ${fyName(first)} to <b>${money(b.revenue)}</b> in ${fyName(last)}. The latest year shows a ${b.profit < 0 ? 'loss' : 'profit'} of <b>${money(Math.abs(b.profit))}</b>.</p><p>${losses.length ? 'Loss years: ' + losses.join(', ') + '.' : 'No loss years.'}</p><p class="mute">Accounts in this data stop at ${fyName(last)}.</p></div>`;
  $('story').innerHTML = html;
}

function show(load) {
  $('error').textContent = '';
  load().then(render).catch(e => {
    $('story').innerHTML = ''; $('name').textContent = 'Could not show this file'; $('intro').textContent = '';
    $('error').textContent = e instanceof SyntaxError ? 'This is not a valid JSON file.' : e.message;
  });
}
$('file').addEventListener('change', e => { const f = e.target.files[0]; if (f) show(() => f.text().then(JSON.parse)); });
show(() => fetch('filings.json').then(r => { if (!r.ok) throw new Error('filings.json was not found.'); return r.json(); }));
