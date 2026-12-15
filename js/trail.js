/* Grit & Trail v2: trip cards, departures, filters, the single-trip page and step lines.
   Load after trips.js and before site.js: everything is built straight away so site.js can wire image
   fallbacks and reveals; anything interactive starts once site.js is ready.
   - .tp-grid[data-trail]       trip cards; data-trail is open | campus (data-ids picks trips)
   - .tp-deps[data-trail]       upcoming departures from every trip's dates, soonest first; with none, the block's
                                [data-deps-empty] note shows instead, or the block is removed
   - .tp-flt[data-for]          filter by kind of place (hidden when a grid has only one kind)
   - select[data-trips]         trip picker in a form, filled from one trail
   - #tripPage                  trip.html?id=...: an open group trip (price, dates, booking form);
                                trip.html?id=...&for=college: the same place as a college study tour */
(() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa = t => 'https://wa.me/917023554889?text=' + encodeURIComponent(t);
const ARR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="6.5" r="1.8" fill="currentColor"/></svg>';
const CAL = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3.5" width="12" height="10.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2 7h12M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const KINDS = ['Mountains','Beaches','Deserts','Backwaters','Forests','Cities','Abroad'];
const ASK = {
  open: "Hi Grit & Trail, I'd like to join the {trip} trip from Delhi. Which dates are open, and what's the price?",
  campus: "Hi Grit & Trail, we'd like a proposal for a study tour to {trip} for our students."
};
const byId = id => TRIPS.find(t => t.id === id);
const ask = (k, t) => (ASK[k] || ASK.open).replace('{trip}', t.name);
const link = (t, k) => `trip.html?id=${t.id}${k === 'campus' ? '&for=college' : ''}`;
const imgTag = (t, extra = 'loading="lazy"') => `<img src="${esc(t.img)}" ${t.fb ? `data-fb="${esc(t.fb)}"` : ''} alt="${esc(t.alt || t.name)}" ${extra}>`;
const params = new URLSearchParams(location.search);

/* prices and dates (only what the founder has sent; see the note at the top of trips.js) */
const rupees = n => '₹' + Number(n).toLocaleString('en-IN');
const today = new Date(); today.setHours(0, 0, 0, 0);
const day = d => new Date(d + 'T00:00:00');
const next = t => (t.dates || []).filter(d => day(d) >= today).sort();
const dd = (d, o) => day(d).toLocaleDateString('en-IN', o);
const short = d => dd(d, { day: 'numeric', month: 'short' });
const priceText = t => t.price ? `From ${rupees(t.price)}` : 'Price on WhatsApp';

/* one trip card; k is the trail the card is shown under */
const card = (t, k) => {
  const open = k === 'open', ds = open ? next(t) : [];
  return `
  <article class="tp-card" data-kind="${esc(t.kind)}" data-trails="${t.trails.join(' ')}">
    <a class="tp-im" href="${link(t, k)}" tabindex="-1" aria-hidden="true">${imgTag(t)}${open && t.days ? `<span class="tp-len">${esc(t.days)}</span>` : ''}</a>
    <div class="tp-bd">
      <div class="tp-tg"><span class="tag ${k}">${open ? 'From ' + esc(t.start || 'Delhi') : esc(t.kind)}</span><span class="tp-pr ${open && t.price ? '' : 'req'}">${open ? priceText(t) : 'Planned on request'}</span></div>
      <h3><a href="${link(t, k)}">${esc(t.name)}</a></h3>
      <div class="tp-meta">${PIN}<span>${esc(t.where)}${!open && t.days ? ' · ' + esc(t.days) : ''}</span></div>
      ${open ? `<div class="tp-dts">${CAL}<span>${ds.length ? ds.slice(0, 3).map(short).join(' · ') + (ds.length > 3 ? ' +' + (ds.length - 3) : '') : 'Next dates on WhatsApp'}</span></div>` : ''}
      <div class="tp-act"><a class="tp-more" href="${link(t, k)}">${open ? 'See the trip' : t.plan ? 'Day by day' : 'See the idea'}</a><a class="ibtn" href="${wa(ask(k, t))}" target="_blank" rel="noopener" aria-label="Ask about ${esc(t.name)} on WhatsApp">${ARR}</a></div>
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

/* ---------- trip.html ---------- */
const page = document.getElementById('tripPage');
const FACT = {
  price: '<svg viewBox="0 0 20 20"><path d="M6 4h9M6 8h9M6 4c4 0 5.5 1.6 5.5 4S10 12 6 12l7 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  days: '<svg viewBox="0 0 20 20"><rect x="3" y="4.5" width="14" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 8.5h14M7 3v3M13 3v3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  group: '<svg viewBox="0 0 20 20"><circle cx="7" cy="7.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="14" cy="8.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 16c.7-2.6 2.6-4 5-4s4.3 1.4 5 4M12.5 12.6c2.3-.3 4.1 1 4.9 3.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  college: '<svg viewBox="0 0 20 20"><path d="M2 8l8-4 8 4-8 4zM5 9.5V14c0 1 2.2 2 5 2s5-1 5-2V9.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
};
const fact = (ic, b, s) => `<li><span class="fi">${FACT[ic]}</span><span><b>${b}</b><small>${s}</small></span></li>`;
const plan = (t, lead) => t.plan ? `
<section class="tp-sec cream" id="days">
  <div class="wrap ti-plan">
    <div class="ti-ph"><span class="eyebrow">Day by day</span><h2 class="h2" data-words>${t.plan.length} days, ${esc(t.name.split(/,| &/)[0])} and back.</h2><p class="lead" data-reveal>${lead}</p></div>
    <ol class="ti-days" data-stagger>${t.plan.map((d, i) => `<li><span class="ti-d"><small>Day</small>${i + 1}</span><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>` : '';
const crumbs = (mid, midHref, name) => `<ol class="tp-crumbs" aria-label="You are here"><li><a href="index.html">Home</a></li><li><a href="${midHref}">${mid}</a></li>${name ? `<li aria-current="page">${esc(name)}</li>` : ''}</ol>`;
const desc = s => { const m = document.querySelector('meta[name="description"]'); if (m) m.content = s; };

if (page) {
  const found = byId(params.get('id'));
  const asCollege = params.get('for') === 'college';
  const mode = !found ? null : found.trails.includes('open') && !(asCollege && found.trails.includes('campus')) ? 'open' : found.trails.includes('campus') ? 'campus' : null;
  const t = mode ? found : null;

  if (!t) {
    page.innerHTML = `<section class="tp-hero on-dark ti-miss"><div class="wrap">${crumbs('Upcoming trips', 'trips.html')}<h1 class="tp-title">We couldn't find that trip.</h1><div class="tp-btns" style="margin-top:28px"><a class="btn" href="trips.html">See upcoming trips <span class="ar"></span></a><a class="btn line" href="colleges.html#tours">Study tours for colleges <span class="ar"></span></a></div></div></section>`;

  } else if (mode === 'open') {
    /* ---- an open group trip ---- */
    const ds = next(t);
    const others = TRIPS.filter(x => x.id !== t.id && x.trails.includes('open')).slice(0, 3);
    document.title = `${t.name} trip from Delhi · Grit & Trail`;
    desc(`${t.name}, ${t.where}${t.days ? ', ' + t.days : ''}: an open group trip from Delhi by Grit & Trail. Join solo or with friends. ID check for every traveller, single-gender rooms and separate age groups (18–25 and 26–36).`);
    page.innerHTML = `
<section class="tp-hero on-dark">
  <div class="wrap">
    ${crumbs('Upcoming trips', 'trips.html', t.name)}
    <div class="tp-top">
      <div><span class="eyebrow">Open group trip · from ${esc(t.start || 'Delhi')}</span><h1 class="tp-title ti-title">${esc(t.name)}</h1></div>
      <div class="tp-side">
        <p>${t.about ? esc(t.about) : `${esc(t.where)}, with a group of travellers your age. We share the day-by-day plan on WhatsApp.`} Come solo or bring friends.</p>
        <div class="tp-btns"><a class="btn" href="#book">Book a seat <span class="ar"></span></a><a class="btn line" href="${wa(ask('open', t))}" target="_blank" rel="noopener">Ask on WhatsApp <span class="ar"></span></a></div>
      </div>
    </div>
    <div class="tp-media">
      <div class="tp-big" data-par="6">${imgTag(t, 'fetchpriority="high"')}</div>
      <div class="tp-col">
        <ul class="tp-facts">
          ${fact('price', t.price ? `${rupees(t.price)} per person` : 'Price on WhatsApp', `${esc(t.start || 'Delhi')} to ${esc(t.start || 'Delhi')}`)}
          ${fact('days', t.days ? esc(t.days) : 'Length on WhatsApp', ds.length ? 'Next: ' + ds.slice(0, 2).map(short).join(', ') : 'Next dates on WhatsApp')}
          ${fact('group', 'Ages 18–25 or 26–36', 'ID checked for every traveller')}
        </ul>
        <div class="tp-small ti-small"><span><i class="open">Explore</i></span></div>
      </div>
    </div>
  </div>
</section>

<section class="tp-sec flush" id="who">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">Who you'll travel with</span><h2 class="h2" data-words>Strangers on day one. A crew by day two.</h2></div><p class="lead" data-reveal>Open trips are made for people who come on their own. Here's how we keep every group safe and easy to be part of.</p></div>
    <ul class="ti-prom" data-stagger>
      <li><b>ID check for everyone</b><span>We check a government ID for every traveller before the trip. If we can't verify someone, their advance is refunded in full.</span></li>
      <li><b>Separate age groups</b><span>Two age groups, 18–25 and 26–36, so you travel with people at the same stage of life.</span></li>
      <li><b>Single-gender rooms</b><span>Rooms are always shared with travellers of the same gender.</span></li>
      <li><b>A trip coordinator</b><span>Our coordinator travels with the group from ${esc(t.start || 'Delhi')} and back, and sorts out anything on the way.</span></li>
    </ul>
  </div>
</section>

${plan(t, `Every day of the trip, from ${esc(t.start || 'Delhi')} and back.`)}

<section class="tp-sec${t.plan ? '' : ' cream'}" id="book">
  <div class="wrap tp-enq">
    <div class="tp-fcard" data-reveal>
      <span class="eyebrow">Book a seat</span>
      <h2 class="h2" data-words>No payment now.</h2>
      <p class="lead">Send this on WhatsApp. We reply with the open dates, the final price and how to pay the advance. Your seat is held once the advance is paid and your ID is checked.</p>
      ${ds.length ? `<ul class="ti-dl" aria-label="Upcoming departures">${ds.map(d => `<li><span>${dd(d, { weekday: 'short' })}</span><b>${short(d)}</b></li>`).join('')}</ul>` : ''}
      <form class="tp-form" data-wa="Hi Grit & Trail, I'm {name}. I'd like to join the ${esc(t.name)} trip from ${esc(t.start || 'Delhi')}${ds.length ? '{date|}.' : ". I'm free {when|in the coming weeks}."} We are {size|1} traveller(s), age group {age}. ${ds.length ? 'Please confirm the price and how to book.' : 'Please share the open dates and the price.'}">
        <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Your name"></label>
        <label class="fld"><span>Travellers</span><input name="size" inputmode="numeric" placeholder="e.g. 1"></label>
        <label class="fld"><span>Age group</span><select name="age"><option>18–25</option><option>26–36</option></select></label>
        ${ds.length ? `<label class="fld"><span>Date</span><select name="date"><option value="">Not sure yet</option>${ds.map(d => `<option value=", leaving ${dd(d, { weekday: 'short', day: 'numeric', month: 'short' })}"${d === params.get('date') ? ' selected' : ''}>${dd(d, { weekday: 'short', day: 'numeric', month: 'short' })}</option>`).join('')}</select></label>` : `<label class="fld"><span>When are you free?</span><input name="when" placeholder="e.g. late January"></label>`}
        <button class="btn dark full" type="submit">Continue on WhatsApp <span class="ar"></span></button>
        <p class="out" aria-live="polite"></p>
      </form>
    </div>
    <div class="ti-in dark ti-pay2">
      <h3>Paying and refunds</h3>
      <p class="ti-pay">You pay an advance to hold your seat and the balance before the trip. We send the amounts with the open dates.</p>
      <ul class="ti-list ref"><li><b>30+ days before:</b> full advance back</li><li><b>15–29 days:</b> half the advance</li><li><b>Under 15 days:</b> no refund</li><li><b>Seat transfer:</b> to a friend, until 7 days before</li><li><b>ID not verified:</b> full advance back</li></ul>
      <a class="btn sm" href="safety.html#refunds">Refund rules <span class="ar"></span></a>
    </div>
  </div>
</section>

<section class="tp-sec cream">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">In the box</span><h2 class="h2" data-words>What's included.</h2></div><p class="lead" data-reveal>Starts and ends in ${esc(t.start || 'Delhi')}.</p></div>
    <div class="ti-box two" data-stagger>
      <div class="ti-in"><h3>Included</h3>${t.incl ? `<ul class="ti-list yes">${t.incl.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="ti-sm">We'll send the full list with the dates and the price.</p>`}</div>
      <div class="ti-in"><h3>Not included</h3><ul class="ti-list no">${(t.excl || ['Travel insurance']).map(x => `<li>${esc(x)}${x === 'Travel insurance' ? ': we advise taking it' : ''}</li>`).join('')}</ul><p class="ti-sm">Unsure about anything else? Ask us before you book.</p></div>
    </div>
    ${t.trails.includes('campus') ? `<p class="ti-alt">Planning this for a college group? <a href="${link(t, 'campus')}">See it as a study tour</a>.</p>` : ''}
  </div>
</section>

${others.length ? `
<section class="tp-sec flush">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">More open trips</span><h2 class="h2" data-words>You might also like.</h2></div><a class="btn dark" href="trips.html">All upcoming trips <span class="ar"></span></a></div>
    <div class="tp-grid" data-stagger>${others.map(x => card(x, 'open')).join('')}</div>
  </div>
</section>` : ''}`;

  } else {
    /* ---- a study tour idea for colleges ---- */
    const k = 'campus';
    document.title = `${t.name} · Study tour for colleges · Grit & Trail`;
    desc(`${t.name}, ${t.where}${t.days ? ', ' + t.days : ''}. A study tour for college groups by Grit & Trail, planned on request${t.start ? ', starting and ending in ' + t.start : ''}. MOU, consent forms, a coordinator on the ground and a certificate for every student.`);
    const others = TRIPS.filter(x => x.id !== t.id && x.trails.includes(k)).sort((a, b) => (b.kind === t.kind) - (a.kind === t.kind)).slice(0, 3);
    page.innerHTML = `
<section class="tp-hero on-dark">
  <div class="wrap">
    ${crumbs('Colleges', 'colleges.html#tours', t.name)}
    <div class="tp-top">
      <div><span class="eyebrow">Study tour · ${esc(t.kind)} · ${esc(t.where)}</span><h1 class="tp-title ti-title">${esc(t.name)}</h1></div>
      <div class="tp-side">
        <p>${t.about ? esc(t.about) : `${esc(t.kind)} in ${esc(t.where)}. We plan the route, the stays and the visits around your course, and share the day-by-day plan on WhatsApp.`}</p>
        <div class="tp-btns"><a class="btn" href="${wa(ask(k, t))}" target="_blank" rel="noopener">Request a proposal <span class="ar"></span></a><a class="btn line" href="#days">${t.plan ? 'Day by day' : 'Get the plan'} <span class="ar"></span></a></div>
      </div>
    </div>
    <div class="tp-media">
      <div class="tp-big" data-par="6">${imgTag(t, 'fetchpriority="high"')}</div>
      <div class="tp-col">
        <ul class="tp-facts">
          ${fact('price', 'Price per student on request', t.start ? 'Starts and ends in ' + esc(t.start) : 'Sent with your proposal')}
          ${fact('days', t.days ? esc(t.days) : 'Length on request', t.plan ? 'Full plan below' : 'Plan shared on WhatsApp')}
          ${fact('college', 'For college groups', 'MOU, consent forms and a certificate for every student')}
        </ul>
        <div class="tp-small ti-small"><span><i class="campus">Learn</i></span></div>
      </div>
    </div>
  </div>
</section>

<section class="tp-sec flush">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">Who it's for</span><h2 class="h2" data-words>Built for your college group.</h2></div><p class="lead" data-reveal>We plan this tour for your department, your course and your dates.</p></div>
    <div class="ti-ways ti-n1" data-stagger>
      <article class="ti-way campus on"><span class="wd">Learn</span><h3>Study tour</h3><p>A coordinator on the ground, a female coordinator on mixed groups and rooms shared by gender. An MOU and consent forms before the trip, a certificate for every student after it. Add an industrial visit on the way.</p><div class="ti-wb"><a class="btn sm dark" href="colleges.html#ask">Request a proposal <span class="ar"></span></a>${t.trails.includes('open') ? `<a class="ti-wa" href="${link(t, 'open')}">Travelling on your own? Join the open trip</a>` : ''}</div></article>
    </div>
  </div>
</section>

${plan(t, 'Every day of the tour, from the meeting point and back. We can change it to fit your course and your dates.') || `
<section class="tp-sec cream" id="days">
  <div class="wrap">
    <div class="ti-none" data-reveal><span class="eyebrow">Day by day</span><h2 class="h2">The full plan comes on WhatsApp.</h2><p class="lead">Ask us and we'll send a day-by-day plan for ${esc(t.name)}, built around your course and your dates.</p><div class="tp-btns"><a class="btn dark" href="${wa(ask(k, t))}" target="_blank" rel="noopener">Get the plan on WhatsApp <span class="ar"></span></a></div></div>
  </div>
</section>`}

<section class="tp-sec">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">In the box</span><h2 class="h2" data-words>What's included.</h2></div>${t.start ? `<p class="lead" data-reveal>Starts and ends in ${esc(t.start)}. Tell us where your college is and we'll suggest the best way to get there.</p>` : ''}</div>
    <div class="ti-box" data-stagger>
      <div class="ti-in"><h3>Included</h3>${t.incl ? `<ul class="ti-list yes">${t.incl.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="ti-sm">We'll send the full list with the plan and the price.</p>`}</div>
      <div class="ti-in"><h3>Not included</h3><ul class="ti-list no">${(t.excl || ['Travel insurance']).map(x => `<li>${esc(x)}${x === 'Travel insurance' ? ': we advise taking it' : ''}</li>`).join('')}</ul><p class="ti-sm">Unsure about anything else? Ask us before you book.</p></div>
      <div class="ti-in dark"><h3>Paying and refunds</h3><p class="ti-pay">The price per student, the advance and the balance date come with your proposal.</p><ul class="ti-list ref"><li><b>30+ days before:</b> full advance back</li><li><b>15–29 days:</b> half the advance</li><li><b>Under 15 days:</b> no refund</li><li><b>Seat transfer:</b> to another student, until 7 days before</li></ul><a class="btn sm" href="safety.html#refunds">Refund rules <span class="ar"></span></a></div>
    </div>
  </div>
</section>

${others.length ? `
<section class="tp-sec flush">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">More study tour ideas</span><h2 class="h2" data-words>You might also like.</h2></div><a class="btn dark" href="colleges.html#tours">All study tour ideas <span class="ar"></span></a></div>
    <div class="tp-grid" data-stagger>${others.map(x => card(x, k)).join('')}</div>
  </div>
</section>` : ''}`;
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

  /* hero: photos open up from a soft crop on load; the photo inside keeps drifting on scroll */
  if (anim) {
    const boxes = document.querySelectorAll('.tp-big,.tp-small,.tp-facts');
    if (boxes.length) gsap.fromTo(boxes, { clipPath: 'inset(14% 8% 0% 8% round 28px)', opacity: 0, y: 40 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1, y: 0, duration: 1.5, ease: 'expo.out', stagger: .12, delay: .35, clearProps: 'clipPath,transform' });
    if (document.querySelector('.tp-side')) gsap.fromTo('.tp-side > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .1, delay: .5, clearProps: 'transform' });
    gsap.fromTo('.hd > *', { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .08, delay: .2, clearProps: 'opacity,transform' });
  }
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
