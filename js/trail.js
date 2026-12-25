/* Grit & Trail v2: trip cards, departures, filters, the single-trip page and step lines.
   Load after trips.js and before site.js: everything is built straight away so site.js can wire image
   fallbacks and reveals; anything interactive starts once site.js is ready.
   - .tp-grid[data-trail]       trip cards; data-trail is open | campus (data-ids picks trips)
   - .tp-deps[data-trail]       upcoming departures from every trip's dates, soonest first; with none, the block's
                                [data-deps-empty] note shows instead, or the block is removed
   - .tp-flt[data-for]          filter by kind of place (hidden when a grid has only one kind)
   - select[data-trips]         trip picker in a form, filled from one trail
   - #tripPage                  trip.html?id=...: an open group trip (gallery, facts, day by day, booking card and form);
                                trip.html?id=...&for=college: the same place as a college study tour */
(() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa = t => 'https://wa.me/917023554889?text=' + encodeURIComponent(t);
const ARR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="6.5" r="1.8" fill="currentColor"/></svg>';
const CAL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3.5" width="12" height="10.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2 7h12M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const KINDS = ['Mountains','Beaches','Deserts','Backwaters','Forests','Cities','Abroad'];
const ASK = {
  open: "Hi Grit & Trail, I'd like to join the {trip} trip. Which dates are open, and what's the price?",
  campus: "Hi Grit & Trail, we'd like a proposal for a study tour to {trip} for our students."
};
const byId = id => TRIPS.find(t => t.id === id);
const ask = (k, t) => (ASK[k] || ASK.open).replace('{trip}', t.name);
const link = (t, k) => `trip.html?id=${t.id}${k === 'campus' ? '&for=college' : ''}`;
const imgTag = (t, extra = 'loading="lazy"') => `<img src="${esc(t.img)}" ${t.fb ? `data-fb="${esc(t.fb)}"` : ''} alt="${esc(t.alt || t.name)}" ${extra}>`;
const params = new URLSearchParams(location.search);
const GC = window.GTC || null;   /* creator codes (js/codes.js) */
const firstName = s => String(s || '').trim().split(/\s+/)[0] || '';

/* prices and dates (only what the founder has sent; see the note at the top of trips.js) */
const rupees = n => '₹' + Number(n).toLocaleString('en-IN');
const today = new Date(); today.setHours(0, 0, 0, 0);
const day = d => new Date(d + 'T00:00:00');
const next = t => (t.dates || []).filter(d => day(d) >= today).sort();
const dd = (d, o) => day(d).toLocaleDateString('en-IN', o);
const short = d => dd(d, { day: 'numeric', month: 'short' });
const priceText = t => t.price ? `From ${rupees(t.price)}${t.gst ? ' + GST' : ''}` : 'Price on WhatsApp';
/* the first day is Day 0 on trips that start with a night bus before Day 1 */
const dayNo = (t, i) => i + (t.day0 ? 0 : 1);

/* one trip card; k is the trail the card is shown under */
const card = (t, k) => {
  const open = k === 'open', ds = open ? next(t) : [];
  return `
  <article class="tp-card" data-kind="${esc(t.kind)}" data-trails="${t.trails.join(' ')}">
    <a class="tp-im" href="${link(t, k)}" tabindex="-1" aria-hidden="true">${imgTag(t)}${open && t.days ? `<span class="tp-len">${esc(t.days)}</span>` : ''}</a>
    <div class="tp-bd">
      <div class="tp-tg"><span class="tag ${k}">${open ? 'Open trip' : esc(t.kind)}</span><span class="tp-pr ${open && t.price ? '' : 'req'}">${open ? priceText(t) : 'Planned on request'}</span></div>
      <h3><a href="${link(t, k)}">${esc(t.name)}</a></h3>
      <div class="tp-meta">${PIN}<span>${esc(t.where)}${!open && t.days ? ' · ' + esc(t.days) : ''}</span></div>
      ${open ? `<div class="tp-dts">${CAL}<span>${ds.length ? ds.slice(0, 3).map(short).join(' · ') + (ds.length > 3 ? ' +' + (ds.length - 3) : '') : 'Next dates on WhatsApp'}</span></div>` : ''}
      <div class="tp-act"><a class="tp-more" href="${link(t, k)}">${open ? 'See the trip' : t.plan ? 'Day by day' : 'See the idea'}</a><a class="ibtn" href="${link(t, k)}" tabindex="-1" aria-hidden="true">${ARR}</a></div>
    </div>
  </article>`;
};

/* ---------- trip grids ---------- */
document.querySelectorAll('.tp-grid[data-trail]').forEach(grid => {
  const k = grid.dataset.trail;
  const ids = grid.dataset.ids ? grid.dataset.ids.split(' ') : null;
  const list = ids ? ids.map(byId).filter(Boolean) : TRIPS.filter(t => t.trails.includes(k));
  grid.innerHTML = list.map(t => card(t, k)).join('');
});

/* ---------- upcoming departures strip: every open trip's next dates, soonest first ---------- */
document.querySelectorAll('.tp-deps[data-trail]').forEach(box => {
  const k = box.dataset.trail;
  const rows = TRIPS.filter(t => t.trails.includes(k)).flatMap(t => next(t).map(d => ({ t, d }))).sort((a, b) => a.d < b.d ? -1 : 1).slice(0, 12);
  const wrap = box.closest('[data-deps-wrap]') || box;
  /* no dates yet: show the wrap's [data-deps-empty] note if it has one, otherwise remove the whole block */
  if (!rows.length) { const alt = wrap.querySelector('[data-deps-empty]'); if (alt) { box.remove(); alt.hidden = false; } else wrap.remove(); return; }
  box.innerHTML = rows.map(({ t, d }) => `<li><a href="${link(t, k)}"><span class="dd"><small>${dd(d, { weekday: 'short' })}</small><b>${dd(d, { day: 'numeric' })}</b><small>${dd(d, { month: 'short' })}</small></span><span class="dt"><b>${esc(t.name)}</b><small>${t.days ? esc(t.days) + ' · ' : ''}${t.price ? rupees(t.price) : 'Price on WhatsApp'}</small></span></a></li>`).join('');
});

/* trip pickers in the enquiry forms */
document.querySelectorAll('select[data-trips]').forEach(s => {
  const pre = params.get('trip');
  s.innerHTML = `<option value="">${esc(s.dataset.none || 'Not sure yet')}</option>` + TRIPS.filter(t => t.trails.includes(s.dataset.trips)).map(t => `<option${t.id === pre ? ' selected' : ''}>${esc(t.name)}</option>`).join('');
});

/* ---------- place filter (built now, wired later); hidden when the grid has only one kind ---------- */
document.querySelectorAll('.tp-flt[data-for]').forEach(f => {
  const grid = document.getElementById(f.dataset.for);
  const have = new Set([...grid.querySelectorAll('.tp-card')].map(c => c.dataset.kind));
  if (have.size < 2) { (f.closest('[data-flt-wrap]') || f).hidden = true; f.remove(); return; }
  const pick = have.has(params.get('kind')) ? params.get('kind') : 'All';
  f.innerHTML = '<span class="tp-ind" aria-hidden="true"></span>' + ['All', ...KINDS.filter(x => have.has(x))].map(x => `<button type="button" aria-pressed="${x === pick}">${x}</button>`).join('');
});

/* ---------- trip.html (15 Dec 2026, laid out like a booking page): a photo gallery, then the details in a main
   column (facts, overview, who you travel with, day by day, included / not included, packing, good to know, the
   booking form) beside a sticky booking card on desktop; on phones the card gives way to a bar at the bottom.
   Only what trips.js holds is shown: itin, facts, gallery, pack and good fill in once a trip has them. ---------- */
const page = document.getElementById('tripPage');
const sv = p => `<svg viewBox="0 0 20 20" aria-hidden="true">${p}</svg>`;
const ln = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const IC = {
  days: sv('<rect x="3" y="4.5" width="14" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' + ln('M3 8.5h14M7 3v3M13 3v3')),
  peak: sv(ln('M2 16.5l5.5-9.5 3.3 5.2 2-3.1 5.2 7.4zM7.5 7l1.7 2.7')),
  bed: sv(ln('M2.5 15.5V5M2.5 12.2h15v3.3M17.5 12.2v-1.7a2.7 2.7 0 0 0-2.7-2.7H9.2v4.4') + '<circle cx="5.8" cy="9.8" r="1.6" fill="none" stroke="currentColor" stroke-width="1.6"/>'),
  meal: sv(ln('M5 2.5v6M3 2.5v4a2 2 0 0 0 4 0v-4M5 8.5v9M14.5 17.5v-15c-2 1.2-3 3.6-3 6.5h3')),
  group: sv('<circle cx="7" cy="7.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="14" cy="8.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/>' + ln('M2 16c.7-2.6 2.6-4 5-4s4.3 1.4 5 4M12.5 12.6c2.3-.3 4.1 1 4.9 3.4')),
  pin: sv(ln('M10 17.5s5.5-5 5.5-9.3a5.5 5.5 0 0 0-11 0c0 4.3 5.5 9.3 5.5 9.3z') + '<circle cx="10" cy="8.2" r="1.9" fill="currentColor"/>'),
  bus: sv('<rect x="3.5" y="3" width="13" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' + ln('M3.5 9.5h13M6.5 15v2M13.5 15v2') + '<circle cx="6.8" cy="12.3" r="1" fill="currentColor"/><circle cx="13.2" cy="12.3" r="1" fill="currentColor"/>'),
  fire: sv(ln('M10 17.5c-3 0-5-2-5-4.8 0-2.6 2-4 2.6-6.7 1.6 1 2.3 2.4 2.4 3.6.9-.9 1.4-2.4 1.2-4.6 2.6 1.7 3.8 4.6 3.8 7.4 0 2.9-2 5.1-5 5.1z')),
  doc: sv(ln('M5.5 2.5h6l3.5 3.5v11.5h-9.5zM11.5 2.5V6H15M8 10.2h5M8 13.4h5')),
  college: sv(ln('M2 8l8-4 8 4-8 4zM5 9.5V14c0 1 2.2 2 5 2s5-1 5-2V9.5')),
  id: sv('<rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7.2" cy="9.3" r="1.7" fill="none" stroke="currentColor" stroke-width="1.5"/>' + ln('M4.8 13c.5-1.2 1.4-1.8 2.4-1.8s1.9.6 2.4 1.8M11.5 8.5h3.5M11.5 11.5h3.5')),
  compass: sv('<circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' + ln('M12.9 7.1l-1.7 4.1-4.1 1.7 1.7-4.1z')),
  pack: sv(ln('M7 6.5V5a3 3 0 0 1 6 0v1.5M4 9.2a2.7 2.7 0 0 1 2.7-2.7h6.6A2.7 2.7 0 0 1 16 9.2v8.3H4zM7.5 12h5v2.2')),
  info: sv('<circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' + ln('M10 9.2v4.8') + '<circle cx="10" cy="6.5" r="1" fill="currentColor"/>'),
  check: sv(ln('M4.5 10.5l3.5 3.5 7.5-8')),
  share: sv(ln('M10 12.5V3M6.5 6.3L10 2.8l3.5 3.5M5 9.5H4.5v8h11v-8H15')),
  down: sv(ln('M5 7.5l5 5 5-5'))
};
const WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
const inIcon = s => /hotel|night|stay/i.test(s) ? 'bed' : /meal|breakfast|dinner/i.test(s) ? 'meal' : /volvo|vehicle|traveller|bus|drive/i.test(s) ? 'bus' : /bonfire|party|music/i.test(s) ? 'fire' : /coordinator|captain/i.test(s) ? 'group' : /permit/i.test(s) ? 'doc' : 'check';
const crumbs = (mid, midHref, name) => `<ol class="tp-crumbs" aria-label="You are here"><li><a href="index.html">Home</a></li><li><a href="${midHref}">${mid}</a></li>${name ? `<li aria-current="page">${esc(name)}</li>` : ''}</ol>`;
const desc = s => { const m = document.querySelector('meta[name="description"]'); if (m) m.content = s; };
const lis = a => a.map(x => `<li>${esc(x)}</li>`).join('');

/* gallery: one big photo and four small ones (or three, or one) */
const gallery = t => {
  const all = t.gallery && t.gallery.length ? t.gallery : [[t.img, t.alt || t.name, t.fb]];
  const g = all.slice(0, all.length >= 5 ? 5 : all.length >= 3 ? 3 : 1);
  return `<div class="tx-gal n${g.length}">${g.map(([src, alt, fb], i) => `<figure class="tx-ph"><img src="${esc(src)}" ${fb ? `data-fb="${esc(fb)}"` : ''} alt="${esc(alt)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join('')}</div>`;
};
/* fact cards: duration, then the trip's own facts; filled up to three with what every trip has */
const facts = (t, k) => {
  const f = [['days', 'Duration', t.days ? esc(t.days) : k === 'open' ? 'On WhatsApp' : 'On request', t.nights ? esc(t.nights + (t.extra ? ', ' + t.extra : '')) : t.days ? '' : k === 'open' ? 'Sent with the dates' : 'Fits your dates']];
  (t.facts || []).forEach(([ic, l, v, s]) => f.push([ic, esc(l), esc(v), esc(s)]));
  if (f.length < 3) f.push(['pin', 'Region', esc(t.where), esc(t.kind)]);
  if (f.length < 3) f.push(k === 'open' ? ['group', 'Age groups', '18–25 · 26–36', 'ID checked for everyone'] : ['college', 'Made for', 'College groups', 'MOU, consent forms, certificates']);
  return `<ul class="tx-facts">${f.slice(0, 4).map(([ic, l, v, s]) => `<li><span class="tx-fi">${IC[ic]}</span><span><small>${l}</small><b>${v}</b>${s ? `<em>${s}</em>` : ''}</span></li>`).join('')}</ul>`;
};
/* overview: what it is, then every day in one line */
const overview = (t, fallback) => `
<section class="tx-sec" id="overview">
  <h2 class="tx-h" data-words>Trip at a glance</h2>
  <p class="tx-p">${t.about ? esc(t.about) : fallback}</p>
  ${t.plan ? `<ul class="tx-ticks">${t.plan.map((d, i) => `<li>${IC.check}<span><b>Day ${dayNo(t, i)}</b> ${esc(d)}</span></li>`).join('')}</ul>` : ''}
</section>`;
/* four cards: who you travel with (open trips) or what a college gets */
const cards4 = (head, lead, list) => `
<section class="tx-sec" id="who">
  <h2 class="tx-h" data-words>${head}</h2><p class="tx-lead">${lead}</p>
  <ul class="tx-prom">${list.map(([ic, b, s]) => `<li><span class="tx-fi">${IC[ic]}</span><b>${b}</b><span>${s}</span></li>`).join('')}</ul>
</section>`;
/* day by day: an accordion when the trip has full days, short rows when it only has the plan, otherwise a WhatsApp card */
const dayByDay = (t, lead, k) => {
  const head = `<h2 class="tx-h" data-words>Day-by-day itinerary</h2><p class="tx-lead">${lead}</p>`;
  if (t.itin) return `
<section class="tx-sec" id="days">${head}
  <div class="tx-days">${t.itin.map((d, i) => `
    <details class="tx-day"${i ? '' : ' open'}>
      <summary><span class="tx-dn"><small>Day</small>${dayNo(t, i)}</span><span class="tx-dt"><b>${esc(d.t)}</b><small>${d.go.map(esc).join(' → ')}</small></span><span class="tx-chev">${IC.down}</span></summary>
      <div class="tx-dbody${d.img ? '' : ' solo'}">
        <div class="tx-dtx"><ul class="tx-dots">${lis(d.do)}</ul><p class="tx-dmeta"><span>${IC.meal}${/^not/i.test(d.meals) ? 'Meals not included' : esc(d.meals)}</span><span>${IC.bed}${esc(d.stay)}</span></p></div>
        ${d.img ? `<figure class="tx-dimg"><img src="${esc(d.img)}" alt="Day ${dayNo(t, i)}: ${esc(d.cap || d.t)}" loading="lazy">${d.cap ? `<figcaption>${esc(d.cap)}</figcaption>` : ''}</figure>` : ''}
      </div>
    </details>`).join('')}
  </div>
</section>`;
  if (t.plan) return `
<section class="tx-sec" id="days">${head}
  <ol class="tx-days">${t.plan.map((d, i) => `<li class="tx-day flat"><span class="tx-dn"><small>Day</small>${dayNo(t, i)}</span><span class="tx-dt"><b>${esc(d)}</b></span></li>`).join('')}</ol>
</section>`;
  return `
<section class="tx-sec" id="days">
  <div class="tx-card tx-none"><h2 class="tx-h" data-words>The full plan comes on WhatsApp.</h2><p class="tx-p">Ask us and we'll send the day-by-day plan for ${esc(t.name)}${k === 'campus' ? ', built around your course and your dates' : ', with the dates and the price'}.</p><a class="btn dark sm" href="${wa(ask(k, t))}" target="_blank" rel="noopener">Get the plan on WhatsApp <span class="ar"></span></a></div>
</section>`;
};
/* prices by starting place and room (trips.js `rates`) */
const withGst = (t, n) => Math.round(n * (1 + (t.gst || 0) / 100));
const rateTable = t => `
<section class="tx-sec" id="price">
  <h2 class="tx-h" data-words>Prices</h2>
  <p class="tx-lead">Per person, for the whole trip. Pick where you start and how many of you share a room.${t.gst ? ` ${t.gst}% GST is added.` : ''}</p>
  <div class="tx-two">${t.rates.map(r => `<div class="tx-card"><h3 class="tx-h3">${esc(r.from)} to ${esc(r.from)}</h3><p class="tx-sm">${esc(r.note)}</p>
    <ul class="tx-rt">${r.rooms.map(([n, p, c]) => `<li><span><b>${esc(n)} sharing</b><small>${p} to a room</small></span><span><b>${rupees(c)}</b><small>${t.gst ? `${rupees(withGst(t, c))} with GST` : 'per person'}</small></span></li>`).join('')}</ul></div>`).join('')}</div>
</section>`;
const inclExcl = (t, note, none) => `
<section class="tx-sec tx-two" id="incl">
  <div class="tx-card"><h2 class="tx-h3">What's included</h2>${note ? `<p class="tx-sm">${note}</p>` : ''}${t.incl ? `<ul class="tx-inc">${t.incl.map(x => `<li><span class="tx-ii">${IC[inIcon(x)]}</span><span>${esc(x)}</span></li>`).join('')}</ul>` : `<p class="tx-sm">${none}</p>`}</div>
  <div class="tx-card"><h2 class="tx-h3">Not included</h2><ul class="tx-exc">${(t.excl || ['Travel insurance']).map(x => `<li>${esc(x)}${x === 'Travel insurance' ? ': we advise taking it' : ''}</li>`).join('')}</ul><p class="tx-sm">Unsure about anything else? Ask us before you book.</p></div>
</section>`;
const packGood = (t, good, transfer) => `
<section class="tx-sec tx-two" id="good">
  ${t.pack ? `<div class="tx-card"><h2 class="tx-h3 ic">${IC.pack}What to pack</h2><ul class="tx-dots">${lis(t.pack)}</ul></div>` : ''}
  <div class="tx-card${t.pack ? '' : ' wide'}"><h2 class="tx-h3 ic">${IC.info}Good to know</h2><ul class="tx-dots">${lis(good)}</ul>
    <p class="tx-cx"><b>Cancellation:</b> 30+ days before, the full advance back. 10–29 days, half the advance. Under 10 days, no refund. ${transfer} <a href="policies.html#cancellation">Full policy</a></p></div>
</section>`;
/* sticky card and phone bar share the top line */
const priceBox = (b, s, small) => `<div class="tx-bkp"><small>${small}</small><b>${b}</b><span>${s}</span></div>`;
const bar = (b, s, href, label) => `<div class="tx-bar" data-bar><div class="tx-bari"><b>${b}</b><small>${s}</small></div><a class="btn gold sm" href="${href}">${label} <span class="ar"></span></a></div>`;
const share = '<button class="tx-share" type="button" data-share>' + IC.share + '<span>Share</span></button>';

if (page) {
  const found = byId(params.get('id'));
  const asCollege = params.get('for') === 'college';
  const mode = !found ? null : found.trails.includes('open') && !(asCollege && found.trails.includes('campus')) ? 'open' : found.trails.includes('campus') ? 'campus' : null;
  /* a creator's batch (trips.js `batches`): only for visitors who came through that creator's link (&batch=…).
     It swaps in its own start, price and date; the public pages never list it. */
  const bt = mode === 'open' && GC && GC.batch ? (found.batches || []).find(b => b.id === GC.batch && day(b.date) >= today) || null : null;
  const t = mode ? (bt ? Object.assign({}, found, { start: bt.from, price: bt.price, dates: [bt.date] }) : found) : null;
  const st = t ? esc(t.start || 'Delhi') : '';
  const home = found ? esc(found.start || 'Delhi') : '';

  if (!t) {
    page.innerHTML = `<section class="tp-hero on-dark ti-miss"><div class="wrap">${crumbs('Upcoming trips', 'trips.html')}<h1 class="tp-title">We couldn't find that trip.</h1><div class="tp-btns" style="margin-top:28px"><a class="btn" href="trips.html">See upcoming trips <span class="ar"></span></a><a class="btn line" href="colleges.html#tours">Study tours for colleges <span class="ar"></span></a></div></div></section>`;

  } else if (mode === 'open') {
    /* ---- an open group trip ---- */
    const ds = next(t);
    const others = TRIPS.filter(x => x.id !== t.id && x.trails.includes('open')).slice(0, 3);
    const months = [...new Set(ds.map(d => d.slice(0, 7)))];
    const long = d => dd(d, { weekday: 'short', day: 'numeric', month: 'short' });
    const priceB = bt ? rupees(bt.price) : priceText(t);
    /* prices by start and room: not for a creator's batch, which has its own price */
    const rates = !bt && t.rates && t.rates.length ? t.rates : null;
    const rateSay = (r, [n, , c]) => `${n} sharing, ${r.from} to ${r.from}, ${rupees(c)}${t.gst ? ` + ${t.gst}% GST` : ''} each`;
    const pre = bt ? bt.date : params.get('date');
    document.title = `${t.name} group trip · Grit & Trail`;
    desc(`${t.name}, ${t.where}${t.days ? ', ' + t.days : ''}: an open group trip by Grit & Trail. Join solo or with friends. ID check for every traveller, single-gender rooms and separate age groups (18–25 and 26–36).`);
    page.innerHTML = `
<section class="tp-hero on-dark tx-hero">
  <div class="wrap">
    ${crumbs('Upcoming trips', 'trips.html', t.name)}
    <div class="tx-top">
      <div class="tx-ttl">
        <span class="eyebrow">Open group trip</span>
        <h1 class="tp-title tx-title">${esc(t.name)}</h1>
        <p class="tx-sub">${PIN}<span>${esc(t.where)}${t.days ? ` · <span class="tx-nw">${esc(t.days)}${t.nights ? ', ' + esc(t.nights) : ''}</span>` : ''}</span></p>
        <ul class="tx-tags">${lis(t.tags || ['Come solo or with friends', 'Ages 18–25 or 26–36'])}</ul>
      </div>
      <div class="tx-acts"><a class="btn gold" href="#book">Book a seat <span class="ar"></span></a>${share}</div>
    </div>
    ${gallery(t)}
  </div>
</section>

<div class="wrap tx-body">
  <div class="tx-main">
    ${bt ? `<div class="tx-batch">${IC.days}<div><span class="tx-lab">Your batch</span><b>${long(bt.date)} · from ${st}</b><span>${rupees(bt.price)} per person, ${st} to ${st}${GC.code ? ` · Code ${esc(GC.code)}` : ''}</span></div><a class="btn gold sm" href="#book">Book a seat <span class="ar"></span></a></div>` : ''}
    ${facts(t, 'open')}
    ${overview(t, `${esc(t.where)}, with a group of travellers your age. We share the day-by-day plan on WhatsApp. Come solo or bring friends.`)}
    ${cards4("Who you'll travel with", "Open trips are made for people who come on their own. Here's how we keep every group safe and easy to be part of.", [
      ['id', 'ID check for everyone', "We check a government ID for every traveller before the trip. If we can't verify someone, their advance is refunded in full."],
      ['group', 'Separate age groups', 'Two age groups, 18–25 and 26–36, so you travel with people at the same stage of life.'],
      ['bed', 'Single-gender rooms', 'Rooms are always shared with travellers of the same gender.'],
      ['compass', 'A trip coordinator', t.coord && !bt ? esc(t.coord) : `Our coordinator travels with the group from ${st} and back, and sorts out anything on the way.`]
    ])}
    ${dayByDay(t, bt ? `The day-by-day plan starts in ${home}. Your batch starts and ends in ${st}, and we share the travel plan from ${st} when you book.` : `Every day of the trip, from ${st} and back.`, 'open')}
    ${rates ? rateTable(t) : ''}
    ${inclExcl(t, bt ? `This list is for the trip from ${home}. We confirm what's included for your ${st} batch when you book.` : `Starts and ends in ${st}.${t.inclNote ? ' ' + esc(t.inclNote) : ''}`, "We'll send the full list with the dates and the price.")}
    ${packGood(t, ['You pay an advance to hold your seat and the balance before the trip. We send the amounts with the open dates.', ...(t.good || ["Every traveller's government photo ID is checked before the trip. No ID, no boarding.", 'Weather and roads can change the plan. Safety comes first and the coordinator’s call is final.'])], 'You can pass your seat to a friend until 7 days before.')}
    <section class="tx-sec" id="book">
      <div class="tx-card tx-fc">
        <h2 class="tx-h3">Almost there! Book a seat.</h2>
        <p class="tx-sm">${ds.length ? `Next dates: ${ds.map(d => dd(d, { day: 'numeric', month: 'short', year: 'numeric' })).join(' · ')}.` : 'Tell us when you’re free.'} Send this and we’ll call or WhatsApp you with ${ds.length ? 'the final price' : 'the open dates, the final price'} and how to pay the advance. Your seat is held once the advance is paid and your ID is checked.</p>
        <form class="tp-form" data-lead="trip" data-done="We’ll call or WhatsApp you on {phone} with ${ds.length ? 'the final price' : 'the open dates, the final price'} and how to pay the advance." data-wa="Hi Grit & Trail, I'm {name}. I'd like to join the ${esc(t.name)} trip${rates ? ' ({room})' : ` from ${st}`}${ds.length ? '{date|}.' : ". I'm free {when|in the coming weeks}."} We are {size|1} traveller(s), age group {age}. ${ds.length ? 'Please confirm the price and how to book.' : 'Please share the open dates and the price.'}">
          <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Your name"></label>
          <label class="fld"><span>Phone (WhatsApp)</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="10-digit mobile"></label>
          <label class="fld"><span>Email <em>optional</em></span><input name="email" type="email" autocomplete="email" placeholder="you@example.com"></label>
          <label class="fld"><span>Gender</span><select name="gender" required><option value="">Choose</option><option>Female</option><option>Male</option><option>Other</option></select></label>
          <label class="fld"><span>Travellers</span><input name="size" inputmode="numeric" placeholder="e.g. 1"></label>
          <label class="fld"><span>Age group</span><select name="age"><option>18–25</option><option>26–36</option></select></label>
          ${rates ? `<label class="fld full"><span>Start and room</span><select name="room">${rates.map((r, i) => `<optgroup label="${esc(r.from)} to ${esc(r.from)}">${r.rooms.map((x, j) => `<option data-r="${i}-${j}" value="${esc(rateSay(r, x))}">${esc(r.from)}, ${esc(x[0].toLowerCase())} sharing: ${rupees(x[2])}${t.gst ? ' + GST' : ''}</option>`).join('')}</optgroup>`).join('')}</select></label>` : ''}
          ${ds.length ? `<label class="fld full"><span>Date</span><select name="date"><option value="">Not sure yet</option>${ds.map(d => `<option data-d="${d}" value=", leaving ${long(d)}"${d === pre ? ' selected' : ''}>${long(d)}</option>`).join('')}</select></label>` : `<label class="fld full"><span>When are you free?</span><input name="when" placeholder="e.g. late January"></label>`}
          ${GC ? `<label class="fld full tx-codef"><span>Creator code <em>optional</em></span><input name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="If a creator gave you one" value="${esc(GC.code)}"><small class="tx-cs" aria-live="polite"></small></label>` : ''}
          <label class="tp-hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
          <button class="btn dark full" type="submit">Send booking request <span class="ar"></span></button>
          <p class="out" aria-live="polite"></p>
        </form>
        <p class="tx-fine">No payment now. We only use your details to reply to you (<a href="policies.html#privacy">privacy</a>).</p>
      </div>
    </section>
    ${t.trails.includes('campus') ? `<p class="tx-alt">Planning this for a college group? <a href="${link(t, 'campus')}">See it as a study tour</a>.</p>` : ''}
  </div>

  <aside class="tx-side" aria-label="Book this trip">
    <div class="tx-bk" data-bk>
      ${priceBox(rates ? rupees(t.price) : priceB, `per person${t.gst && !bt ? ` + ${t.gst}% GST` : ''}, ${st} to ${st}`, t.days ? esc(t.days) + (t.nights ? ' · ' + esc(t.nights) : '') : 'Open group trip')}
      ${ds.length ? `<div class="tx-bkd"><span class="tx-lab">Pick a date</span>${months.length > 1 ? `<div class="tx-mon" role="group" aria-label="Month">${months.map((m, i) => `<button type="button" aria-pressed="${i === 0}" data-m="${m}">${dd(m + '-01', { month: 'short', year: 'numeric' })}</button>`).join('')}</div>` : ''}<ul class="tx-dates">${ds.map(d => `<li data-m="${d.slice(0, 7)}"${d.slice(0, 7) === months[0] ? '' : ' hidden'}><button type="button" aria-pressed="false" data-d="${d}"><b>${long(d)}</b>${t.price ? `<em>${rupees(t.price)}</em>` : ''}</button></li>`).join('')}</ul></div>`
        : `<p class="tx-bkn">${IC.days}<span><b>Next dates on WhatsApp.</b> Tell us when you're free and we'll share the open dates.</span></p>`}
      ${rates ? `<div class="tx-bkr"><span class="tx-lab">Start from</span><div class="tx-seg" role="group" aria-label="Start from">${rates.map((r, i) => `<button type="button" data-from="${i}">${esc(r.from)}</button>`).join('')}</div></div>
      <div class="tx-bkr"><span class="tx-lab">Room</span><div class="tx-seg" role="group" aria-label="Room sharing">${rates[0].rooms.map((x, j) => `<button type="button" data-room="${j}" aria-label="${esc(x[0])} sharing, ${x[1]} to a room">${esc(x[0])}</button>`).join('')}</div></div>` : ''}
      <div class="tx-bkr"><span class="tx-lab">Travellers</span><div class="tx-step"><button type="button" data-step="-1" aria-label="One traveller fewer">−</button><output aria-live="polite">1</output><button type="button" data-step="1" aria-label="One more traveller">+</button></div></div>
      <div class="tx-bkr"><span class="tx-lab">Age group</span><div class="tx-seg" role="group" aria-label="Age group"><button type="button" aria-pressed="true">18–25</button><button type="button" aria-pressed="false">26–36</button></div></div>
      ${t.price ? `<div class="tx-tot"><span>Estimated total${t.gst && !bt ? `<small>with ${t.gst}% GST</small>` : ''}</span><b data-total>${rupees(t.price)}</b></div>` : ''}
      <a class="btn gold tx-go" data-go href="#book">Book a seat <span class="ar"></span></a>
      ${GC ? `<p class="tx-cd" data-cd${GC.code ? '' : ' hidden'}>Creator code <b>${esc(GC.code)}</b></p>` : ''}
      <p class="tx-fine">No payment now. We call or WhatsApp you with ${ds.length ? 'the final price' : 'the open dates, the final price'} and how to pay the advance.</p>
      <a class="tx-ask" href="${wa(ask('open', t))}" target="_blank" rel="noopener">${WAI}Ask a question</a>
    </div>
  </aside>
</div>

${others.length ? `
<section class="tp-sec flush tx-more">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">More open trips</span><h2 class="h2" data-words>You might also like.</h2></div><a class="btn dark" href="trips.html">All upcoming trips <span class="ar"></span></a></div>
    <div class="tp-grid" data-stagger>${others.map(x => card(x, 'open')).join('')}</div>
  </div>
</section>` : ''}
${bar(priceB, ds.length ? 'Next: ' + short(ds[0]) : 'Next dates on WhatsApp', '#book', 'Book a seat')}`;

    /* the booking card: pick a date, travellers and age group; the form below follows along, and "Book a seat" takes you to it */
    const bk = page.querySelector('[data-bk]'), form = page.querySelector('#book form');
    const s = { n: 1, age: '18–25', d: ds.includes(pre) ? pre : '', r: 0, m: 0 };
    let touched = false;
    /* a creator's code rides at the end of every WhatsApp message, with this visit's ref (the row in the sheet) */
    const codeNote = () => GC && GC.code ? ` Creator code: ${GC.code} (ref ${GC.ref()}).` : '';
    const sync = () => {
      bk.querySelector('output').textContent = s.n;
      bk.querySelector('[data-step="-1"]').disabled = s.n <= 1;
      const tot = bk.querySelector('[data-total]'); const each = rates ? rates[s.r].rooms[s.m][2] : t.price;
      if (tot) tot.textContent = rupees(bt ? each * s.n : withGst(t, each * s.n));
      if (rates) {
        const at = rates[s.r].from;
        bk.querySelector('.tx-bkp b').textContent = rupees(each);
        bk.querySelector('.tx-bkp span').textContent = `per person${t.gst ? ` + ${t.gst}% GST` : ''}, ${at} to ${at}`;
        bk.querySelectorAll('[data-from]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.from === s.r));
        bk.querySelectorAll('[data-room]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.room === s.m));
      }
      bk.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', b.dataset.d === s.d));
      bk.querySelector('.tx-ask').href = wa(ask('open', t) + codeNote());
      if (form && touched) {
        form.elements.size.value = s.n;
        form.elements.age.value = s.age;
        if (rates) form.elements.room.selectedIndex = [...form.elements.room.options].findIndex(o => o.dataset.r === `${s.r}-${s.m}`);
        const sel = form.elements.date; if (sel) sel.selectedIndex = Math.max(0, [...sel.options].findIndex(o => o.dataset.d === s.d));
      }
    };
    bk.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      touched = true;
      if (b.dataset.step) s.n = Math.min(20, Math.max(1, s.n + +b.dataset.step));
      else if (b.dataset.from) s.r = +b.dataset.from;
      else if (b.dataset.room) s.m = +b.dataset.room;
      else if (b.dataset.d) s.d = s.d === b.dataset.d ? '' : b.dataset.d;
      else if (b.dataset.m) { bk.querySelectorAll('.tx-mon button').forEach(x => x.setAttribute('aria-pressed', x === b)); bk.querySelectorAll('.tx-dates li').forEach(li => li.hidden = li.dataset.m !== b.dataset.m); }
      else if (b.closest('.tx-seg')) { s.age = b.textContent; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
      sync();
    });
    if (s.d && months.length > 1) bk.querySelector(`.tx-mon [data-m="${s.d.slice(0, 7)}"]`).click();
    sync();
    /* "Book a seat" carries the card's choices into the form, then the page scrolls there (site.js) */
    bk.querySelector('[data-go]').addEventListener('click', () => { touched = true; sync(); });
    /* what the sheet gets: the trip, the date as a day (not the message text) and the travellers as a number */
    if (form) form.leadHook = d => {
      const o = form.elements.date && form.elements.date.selectedOptions[0];
      const rm = rates && form.elements.room.selectedOptions[0];
      return Object.assign(d, rm ? { msg: rm.value } : {}, { trip: t.name, tripId: t.id, from: rm ? rates[+rm.dataset.r.split('-')[0]].from : t.start || 'Delhi', date: (o && o.dataset.d) || '', travellers: parseInt(d.size, 10) || 1, code: GC ? GC.set(d.code || '') : '' });
    };

    /* creator codes: check the code as it's typed. A booking request with a code counts for that creator through the
       Leads tab (Code.gs); a question asked on WhatsApp with a code is saved here (fire and forget). */
    if (GC && form) {
      const inp = form.elements.code, out = form.querySelector('.tx-cs'), cd = bk.querySelector('[data-cd]');
      const info = type => ({ type, trip: t.name, from: t.start || 'Delhi' });
      const show = (msg, cls) => { out.textContent = msg; out.className = 'tx-cs' + (cls ? ' ' + cls : ''); };
      let timer;
      const test = () => {
        const c = GC.set(inp.value);
        if (cd) { cd.hidden = !c; cd.querySelector('b').textContent = c; }
        sync();
        if (!c) return show('');
        show('Checking the code…');
        GC.check(c).then(r => {
          if (GC.code !== c || !r) return;
          if (r.ok) show(`${r.name ? r.name + '’s' : 'Creator'} code ${c} is on.`, 'ok');
          else show("We couldn't find this code. Check the spelling, or leave it empty.", 'no');
        });
      };
      inp.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(test, 450); });
      if (GC.code) test();
      /* the WhatsApp version of the message (the thank-you's shortcut, or if saving fails) names the code */
      form.waHook = text => {
        clearTimeout(timer);
        return GC.set(inp.value) ? text + codeNote() : text;
      };
      bk.querySelector('.tx-ask').addEventListener('click', () => GC.send(Object.assign(info('Question'), { first: firstName(form.elements.name.value), date: s.d, travellers: s.n, age: s.age })));
    }

  } else {
    /* ---- a study tour idea for colleges ---- */
    const k = 'campus';
    document.title = `${t.name} · Study tour for colleges · Grit & Trail`;
    desc(`${t.name}, ${t.where}${t.days ? ', ' + t.days : ''}. A study tour for college groups by Grit & Trail, planned on request${t.start ? ', starting and ending in ' + t.start : ''}. MOU, consent forms, a coordinator on the ground and a certificate for every student.`);
    const others = TRIPS.filter(x => x.id !== t.id && x.trails.includes(k)).sort((a, b) => (b.kind === t.kind) - (a.kind === t.kind)).slice(0, 3);
    page.innerHTML = `
<section class="tp-hero on-dark tx-hero campus">
  <div class="wrap">
    ${crumbs('Colleges', 'colleges.html#tours', t.name)}
    <div class="tx-top">
      <div class="tx-ttl">
        <span class="eyebrow">Study tour · ${esc(t.kind)}</span>
        <h1 class="tp-title tx-title">${esc(t.name)}</h1>
        <p class="tx-sub">${PIN}<span>${esc(t.where)}${t.days ? ` · <span class="tx-nw">${esc(t.days)}${t.nights ? ', ' + esc(t.nights) : ''}</span>` : ''}</span></p>
        <ul class="tx-tags">${lis(t.tags || ['Planned around your course', 'For college groups'])}</ul>
      </div>
      <div class="tx-acts"><a class="btn gold" href="#ask">Request a proposal <span class="ar"></span></a>${share}</div>
    </div>
    ${gallery(t)}
  </div>
</section>

<div class="wrap tx-body">
  <div class="tx-main">
    ${facts(t, k)}
    ${overview(t, `${esc(t.kind)} in ${esc(t.where)}. We plan the route, the stays and the visits around your course, and share the day-by-day plan on WhatsApp.`)}
    ${cards4('Built for your college group', 'We plan this tour for your department, your course and your dates.', [
      ['doc', 'MOU and consent forms', 'An MOU with your college and consent forms, all signed before the trip.'],
      ['compass', 'A coordinator on the ground', 'With the group the whole way, and a female coordinator on mixed groups.'],
      ['bed', 'Rooms shared by gender', 'Students only ever share a room with students of the same gender.'],
      ['college', 'A certificate for every student', 'Given after the tour. Add an industrial visit on the way if it fits your course.']
    ])}
    ${dayByDay(t, `Every day of the tour, from ${t.start ? st : 'the meeting point'} and back. We can change it to fit your course and your dates.`, k)}
    ${inclExcl(t, t.start ? `Starts and ends in ${st}. Tell us where your college is and we'll suggest the best way to get there.` : '', "We'll send the full list with the plan and the price.")}
    ${packGood(t, ['The price per student, the advance and the balance date come with your proposal.', ...(t.good || ['Weather and roads can change the plan. Safety comes first and the coordinator’s call is final.'])], 'A seat can pass to another student until 7 days before.')}
    <section class="tx-sec" id="ask">
      <div class="tx-card tx-fc">
        <h2 class="tx-h3">Request a proposal.</h2>
        <p class="tx-sm">Send this and we’ll call or WhatsApp you with a day-by-day plan and the price per student for ${esc(t.name)}.</p>
        <form class="tp-form" data-lead="college" data-done="We’ll call or WhatsApp you on {phone} with a day-by-day plan and the price per student." data-wa="Hi Grit & Trail, I'm {name} from {college|our college}. We'd like a proposal for a study tour to ${esc(t.name)}. Students: {size|not sure yet}. Preferred time: {when|flexible}.">
          <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Your name"></label>
          <label class="fld"><span>Phone (WhatsApp)</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="10-digit mobile"></label>
          <label class="fld"><span>Email <em>optional</em></span><input name="email" type="email" autocomplete="email" placeholder="you@college.edu"></label>
          <label class="fld"><span>College</span><input name="college" autocomplete="organization" placeholder="College name"></label>
          <label class="fld"><span>Students</span><input name="size" inputmode="numeric" placeholder="e.g. 40"></label>
          <label class="fld"><span>When</span><input name="when" placeholder="e.g. February"></label>
          <label class="tp-hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
          <button class="btn dark full" type="submit">Request a proposal <span class="ar"></span></button>
          <p class="out" aria-live="polite"></p>
        </form>
      </div>
    </section>
    ${t.trails.includes('open') ? `<p class="tx-alt">Travelling on your own? <a href="${link(t, 'open')}">Join the open trip</a>.</p>` : ''}
  </div>

  <aside class="tx-side" aria-label="Plan this tour">
    <div class="tx-bk">
      ${priceBox('Planned on request', 'Price per student on request', t.days ? esc(t.days) + (t.nights ? ' · ' + esc(t.nights) : '') : 'Study tour')}
      <ul class="tx-bkl">${[['doc', 'MOU and consent forms'], ['compass', 'A coordinator on the ground'], ['college', 'A certificate for every student']].map(([ic, x]) => `<li>${IC[ic]}<span>${x}</span></li>`).join('')}</ul>
      <a class="btn gold tx-go" href="#ask">Request a proposal <span class="ar"></span></a>
      <p class="tx-fine">We call or WhatsApp you with a plan and the price per student.</p>
      <a class="tx-ask" href="colleges.html#ask">${IC.college}All college trips and treks</a>
    </div>
  </aside>
</div>

${others.length ? `
<section class="tp-sec flush tx-more">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">More study tour ideas</span><h2 class="h2" data-words>You might also like.</h2></div><a class="btn dark" href="colleges.html#tours">All study tour ideas <span class="ar"></span></a></div>
    <div class="tp-grid" data-stagger>${others.map(x => card(x, k)).join('')}</div>
  </div>
</section>` : ''}
${bar('On request', 'Price per student', '#ask', 'Request a proposal')}`;
    /* the sheet gets the place this proposal is for */
    const cf = page.querySelector('#ask form');
    if (cf) cf.leadHook = d => Object.assign(d, { trip: t.name, tripId: t.id });
  }

  /* share: the phone's share sheet where there is one, otherwise copy the link */
  const sh = page.querySelector('[data-share]');
  if (sh) sh.addEventListener('click', async () => {
    const lab = sh.querySelector('span');
    try {
      if (navigator.share) { await navigator.share({ title: document.title, url: location.href }); return; }
      await navigator.clipboard.writeText(location.href); lab.textContent = 'Link copied';
    } catch (e) { if (e && e.name === 'AbortError') return; lab.textContent = 'Copy the address bar'; }
    setTimeout(() => lab.textContent = 'Share', 2400);
  });

  /* phone bar: shown once the gallery has scrolled away, hidden again while the booking form is on screen */
  const pb = page.querySelector('[data-bar]');
  if (pb && 'IntersectionObserver' in window) {
    const seen = new Map();
    const set = () => { const on = !seen.get('gal') && !seen.get('form') && !seen.get('foot'); pb.classList.toggle('on', on); document.body.classList.toggle('tx-baron', on); };
    const watch = (el, key) => el && new IntersectionObserver(es => { seen.set(key, es[0].isIntersecting); set(); }).observe(el);
    seen.set('gal', true);
    watch(page.querySelector('.tx-gal'), 'gal');
    watch(page.querySelector('#book, #ask'), 'form');
    watch(document.querySelector('.ft-base'), 'foot');
  }
}

const start = () => {
  const { motion, reduce } = window.GT || {};
  const anim = motion && window.gsap;

  /* trail switch + place filter, working together on one grid */
  document.querySelectorAll('.tp-grid[id]').forEach(grid => {
    const flt = document.querySelector(`.tp-flt[data-for="${grid.id}"]`);
    if (!flt) return;
    const cards = [...grid.querySelectorAll('.tp-card')];
    const count = document.querySelector(`[data-count-for="${grid.id}"]`);
    const empty = document.querySelector(`[data-empty-for="${grid.id}"]`);
    const ind = flt && flt.querySelector('.tp-ind');
    const place = b => { if (ind && b) { ind.style.left = b.offsetLeft + 'px'; ind.style.width = b.offsetWidth + 'px'; } };
    const state = () => ({ kind: flt.querySelector('[aria-pressed="true"]').textContent });
    const show = (c, s) => s.kind === 'All' || c.dataset.kind === s.kind;
    const setCount = (n, s) => {
      if (count) count.innerHTML = `<b>${n}</b> ${n === 1 ? 'place' : 'places'}`;
      if (empty) empty.hidden = n > 0;
    };
    const url = s => { const q = new URLSearchParams(location.search); if (s.kind !== 'All') q.set('kind', s.kind); else q.delete('kind'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); };
    let busy = false;
    const apply = first => {
      const s = state();
      setCount(cards.filter(c => show(c, s)).length, s);
      if (!first) url(s);
      if (!anim || first) { cards.forEach(c => c.hidden = !show(c, s)); return; }
      busy = true;
      const was = cards.filter(c => !c.hidden);
      const enter = () => {
        cards.forEach(c => c.hidden = !show(c, s));
        const now = cards.filter(c => !c.hidden);
        if (!now.length) { busy = false; ScrollTrigger.refresh(); return; }
        gsap.fromTo(now, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .05, clearProps: 'transform,opacity', onComplete: () => { busy = false; ScrollTrigger.refresh(); } });
      };
      if (!was.length) enter(); else gsap.to(was, { opacity: 0, y: 16, duration: .28, ease: 'power2.in', stagger: .02, onComplete: enter });
    };
    const press = (grp, b) => grp.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    flt.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || busy || b.getAttribute('aria-pressed') === 'true') return;
      press(flt, b); place(b);
      if (flt.scrollWidth > flt.clientWidth) flt.scrollTo({ left: b.offsetLeft - 40, behavior: reduce ? 'auto' : 'smooth' });
      apply();
    });
    const home = () => place(flt.querySelector('[aria-pressed="true"]'));
    addEventListener('resize', home);
    document.fonts && document.fonts.ready.then(home);
    home(); apply(true);
  });

  /* step lines fill as you scroll past */
  document.querySelectorAll('.tp-stepw').forEach(ol => {
    const fill = ol.querySelector('.tp-line i');
    if (!fill) return;
    if (!anim) { fill.style.transform = 'none'; return; }
    const mm = gsap.matchMedia();
    mm.add('(min-width:901px)', () => { gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 75%', end: 'bottom 55%', scrub: .6 } }); });
    mm.add('(max-width:900px)', () => { gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 70%', end: 'bottom 60%', scrub: .6 } }); });
  });

  /* page heroes (About, Safety, Trips, Colleges): photos open up from a soft crop on load; the photo inside keeps drifting on scroll.
     Trip page: the gallery opens up the same way and the heading block rises. Reduced motion: everything is shown as is. */
  if (anim) {
    const boxes = document.querySelectorAll('.tp-big,.tp-small,.tp-facts');
    if (boxes.length) gsap.fromTo(boxes, { clipPath: 'inset(14% 8% 0% 8% round 28px)', opacity: 0, y: 40 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1, y: 0, duration: 1.5, ease: 'expo.out', stagger: .12, delay: .35, clearProps: 'clipPath,transform' });
    if (document.querySelector('.tp-side')) gsap.fromTo('.tp-side > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .1, delay: .5, clearProps: 'transform' });
    const ph = document.querySelectorAll('.tx-gal .tx-ph');
    if (ph.length) gsap.fromTo(ph, { clipPath: 'inset(12% 6% 0% 6% round 24px)', opacity: 0, y: 36 }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', stagger: .08, delay: .35, clearProps: 'clipPath,transform' });
    if (document.querySelector('.tx-top')) gsap.fromTo('.tx-ttl > *, .tx-acts', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .08, delay: .3, clearProps: 'transform' });
    gsap.fromTo('.hd > *', { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .08, delay: .2, clearProps: 'opacity,transform' });
  }
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
