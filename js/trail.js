/* Grit & Trail v2: trip cards, trail and place filters, trip teasers, the single-trip page and step lines.
   Load after trips.js and before site.js: everything is built straight away so site.js can wire image
   fallbacks and reveals; anything interactive starts once site.js is ready.
   - .tp-grid[data-trail]       trip cards; data-trail is open | campus | work | all (data-ids picks trips)
   - .tp-tsw[data-for]          trail switch (All, Open, Campus, Work) for an "all" grid
   - .tp-flt[data-for]          filter by kind of place
   - .tp-teaser[data-trail]     short "where this trail goes" box on a trail page, linking to trips.html
   - #tripPage                  trip.html: one trip, picked by ?id=, with its day-by-day plan */
(() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa = t => 'https://wa.me/917023554889?text=' + encodeURIComponent(t);
const ARR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="6.5" r="1.8" fill="currentColor"/></svg>';
const KINDS = ['Mountains','Beaches','Deserts','Backwaters','Forests','Cities','Abroad'];
const TRAILS = ['open','campus','work'];
const WORD = { open:'Explore', campus:'Learn', work:'Unwind' };
const ASK = {
  open: "Hi Grit & Trail, I'd like to join the {trip} trip on Open Trail. What are the next dates?",
  campus: "Hi Grit & Trail, we'd like a proposal for a study tour to {trip} for our students.",
  work: "Hi Grit & Trail, I'd like to plan a workation or team trip to {trip}.",
  all: "Hi Grit & Trail, I'd like details for the {trip} trip."
};
const byId = id => TRIPS.find(t => t.id === id);
const ask = (k, t) => (ASK[k] || ASK.all).replace('{trip}', t.name);
const link = (t, k) => `trip.html?id=${t.id}${TRAILS.includes(k) ? '&trail=' + k : ''}`;
const imgTag = (t, extra = 'loading="lazy"') => `<img src="${esc(t.img)}" ${t.fb ? `data-fb="${esc(t.fb)}"` : ''} alt="${esc(t.alt || t.name)}" ${extra}>`;
const params = new URLSearchParams(location.search);

/* one trip card; k is the trail the card is shown under ('all' shows every trail it runs on) */
const card = (t, k) => `
  <article class="tp-card" data-kind="${esc(t.kind)}" data-trails="${t.trails.join(' ')}">
    <a class="tp-im" href="${link(t, k)}" tabindex="-1" aria-hidden="true">${imgTag(t)}</a>
    <div class="tp-bd">
      <div class="tp-tg"><span class="tag ${TRAILS.includes(k) ? k : 'any'}">${esc(t.kind)}</span><span class="tp-pr ${t.price ? '' : 'req'}">${t.price ? esc(t.price) : 'Price on request'}</span></div>
      <h3><a href="${link(t, k)}">${esc(t.name)}</a></h3>
      <div class="tp-meta">${PIN}<span>${esc(t.where)}${t.days ? ' · ' + esc(t.days) : ''}</span></div>
      ${k === 'all' ? `<div class="tp-on"><span class="tp-sr">Runs on </span>${t.trails.map(x => `<span class="tp-dot ${x}">${TRAIL_NAMES[x].replace(' Trail', '')}</span>`).join('')}</div>` : ''}
      <div class="tp-act"><a class="tp-more" href="${link(t, k)}">${t.plan ? 'Day by day' : 'See the trip'}</a><a class="ibtn" href="${wa(ask(k, t))}" target="_blank" rel="noopener" aria-label="Ask about ${esc(t.name)} on WhatsApp">${ARR}</a></div>
    </div>
  </article>`;

/* ---------- trip grids ---------- */
document.querySelectorAll('.tp-grid[data-trail]').forEach(grid => {
  const k = grid.dataset.trail;
  const ids = grid.dataset.ids ? grid.dataset.ids.split(' ') : null;
  const list = ids ? ids.map(byId).filter(Boolean) : TRIPS.filter(t => k === 'all' || t.trails.includes(k));
  grid.innerHTML = list.map(t => card(t, k)).join('');
});

/* trip pickers in the enquiry forms */
document.querySelectorAll('select[data-trips]').forEach(s => {
  s.innerHTML = '<option value="">Not sure yet</option>' + TRIPS.filter(t => t.trails.includes(s.dataset.trips)).map(t => `<option>${esc(t.name)}</option>`).join('');
});

/* ---------- trail switch and place filter (built now, wired later) ---------- */
document.querySelectorAll('.tp-tsw[data-for]').forEach(f => {
  const pick = TRAILS.includes(params.get('trail')) ? params.get('trail') : 'all';
  f.innerHTML = [['all', 'All trails', 'Every place'], ...TRAILS.map(x => [x, TRAIL_NAMES[x], WORD[x]])].map(([x, n, w]) =>
    `<button type="button" class="${x}" data-v="${x}" aria-pressed="${x === pick}"><b>${n}</b><small>${w}</small></button>`).join('');
});
document.querySelectorAll('.tp-flt[data-for]').forEach(f => {
  const grid = document.getElementById(f.dataset.for);
  const have = new Set([...grid.querySelectorAll('.tp-card')].map(c => c.dataset.kind));
  const pick = have.has(params.get('kind')) ? params.get('kind') : 'All';
  f.innerHTML = '<span class="tp-ind" aria-hidden="true"></span>' + ['All', ...KINDS.filter(x => have.has(x))].map(x => `<button type="button" aria-pressed="${x === pick}">${x}</button>`).join('');
});

/* ---------- "where this trail goes" teaser on a trail page ---------- */
document.querySelectorAll('.tp-teaser[data-trail]').forEach(box => {
  const k = box.dataset.trail;
  const list = TRIPS.filter(t => t.trails.includes(k));
  const kinds = KINDS.filter(x => list.some(t => t.kind === x));
  box.innerHTML = `
    <div class="tp-tz-in">
      <span class="eyebrow">${box.dataset.label || 'Where ' + TRAIL_NAMES[k] + ' goes'}</span>
      <h2 class="h2"><span class="tp-tz-n">${list.length}</span> places. Every itinerary on its own page.</h2>
      <p class="lead">${kinds.join(' · ')}. Each trip has its price, day-by-day plan and what's included.</p>
      <div class="tp-btns"><a class="btn dark" href="trips.html?trail=${k}">See all ${TRAIL_NAMES[k]} trips <span class="ar"></span></a></div>
    </div>
    <ul class="tp-tz-row">${list.slice(0, 4).map(t => `<li><a href="${link(t, k)}">${imgTag(t)}<span><b>${esc(t.name)}</b><small>${t.price ? esc(t.price) : 'Price on request'}</small></span></a></li>`).join('')}</ul>`;
});

/* ---------- trip.html: one trip ---------- */
const page = document.getElementById('tripPage');
if (page) {
  const t = byId(params.get('id'));
  if (!t) {
    page.innerHTML = `<section class="tp-hero on-dark ti-miss"><div class="wrap"><ol class="tp-crumbs" aria-label="You are here"><li><a href="index.html">Home</a></li><li><a href="trips.html">Trips</a></li></ol><h1 class="tp-title">We couldn't find that trip.</h1><div class="tp-btns" style="margin-top:28px"><a class="btn" href="trips.html">See all trips <span class="ar"></span></a></div></div></section>`;
  } else {
    const k = t.trails.includes(params.get('trail')) ? params.get('trail') : t.trails[0];
    document.title = `${t.name} · ${t.kind} trip · Grit & Trail`;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.content = `${t.name}, ${t.where}${t.days ? ', ' + t.days : ''}. ${t.price ? t.price + ' per person, Bhopal to Bhopal.' : 'Price on request.'} Runs on ${t.trails.map(x => TRAIL_NAMES[x]).join(', ')}.`;
    const how = {
      open: { p: 'Solo travellers matched into a circle of your age, in the 18–25 or 26–36 edition. A person checks every ID, rooms are single-gender, a woman trip lead comes along, and trip goodies reach your door afterwards.', b: 'Take the 2-minute quiz', h: 'open-trail.html#quiz' },
      campus: { p: 'A study tour built around your course, with an MOU, bilingual consent forms, certificates for every student and a trip report for the college.', b: 'Request a proposal', h: 'campus-trail.html#ask' },
      work: { p: 'As a workation (7–20 days, stays checked for Wi-Fi, power backup and a real desk), a reward trip (3–6 days) or a team offsite (2–4 days).', b: 'Plan a Work Trail trip', h: 'work-trail.html#ask' }
    };
    const others = TRIPS.filter(x => x.id !== t.id && x.trails.includes(k)).sort((a, b) => (b.kind === t.kind) - (a.kind === t.kind)).slice(0, 3);
    const short = t.name.split(/,| &/)[0];
    page.innerHTML = `
<section class="tp-hero on-dark">
  <div class="wrap">
    <ol class="tp-crumbs" aria-label="You are here"><li><a href="index.html">Home</a></li><li><a href="trips.html?trail=${k}">Trips</a></li><li aria-current="page">${esc(t.name)}</li></ol>
    <div class="tp-top">
      <div><span class="eyebrow">${esc(t.kind)} · ${esc(t.where)}</span><h1 class="tp-title ti-title">${esc(t.name)}</h1></div>
      <div class="tp-side">
        <p>${t.about ? esc(t.about) : `${esc(t.kind)} in ${esc(t.where)}. The day-by-day plan, stays and next dates are shared on WhatsApp, and dates can be set for your group.`}</p>
        <div class="tp-btns"><a class="btn" href="${wa(ask(k, t))}" target="_blank" rel="noopener">Ask on WhatsApp <span class="ar"></span></a><a class="btn line" href="#days">${t.plan ? 'Day by day' : 'Get the plan'} <span class="ar"></span></a></div>
      </div>
    </div>
    <div class="tp-media">
      <div class="tp-big" data-par="6">${imgTag(t, 'fetchpriority="high"')}</div>
      <div class="tp-col">
        <ul class="tp-facts">
          <li><span class="fi"><svg viewBox="0 0 20 20"><path d="M3 15l4.5-8 3 5 2-3L17 15z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span><span><b>${t.price ? esc(t.price) + ' per person' : 'Price on request'}</b><small>${t.price ? 'Bhopal to Bhopal, as of November 2026' : 'Ask us for dates and a price'}</small></span></li>
          <li><span class="fi"><svg viewBox="0 0 20 20"><rect x="3" y="4.5" width="14" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 8.5h14M7 3v3M13 3v3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span><span><b>${t.days ? esc(t.days) : 'Length on request'}</b><small>${t.plan ? 'Full plan below' : 'Plan shared on WhatsApp'}</small></span></li>
          <li><span class="fi"><svg viewBox="0 0 20 20"><circle cx="10" cy="7" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 17c1-3.2 3.6-4.8 6.5-4.8s5.5 1.6 6.5 4.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span><span><b>Runs on ${t.trails.length} ${t.trails.length === 1 ? 'trail' : 'trails'}</b><small>${t.trails.map(x => TRAIL_NAMES[x]).join(' · ')}</small></span></li>
        </ul>
        <div class="tp-small ti-small"><span>${t.trails.map(x => `<i class="${x}">${WORD[x]}</i>`).join('')}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="tp-sec flush">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">Who it's for</span><h2 class="h2" data-words>Pick how you'd like to go.</h2></div><p class="lead" data-reveal>The same place, planned differently for each trail it runs on.</p></div>
    <div class="ti-ways ti-n${t.trails.length}" data-stagger>${t.trails.map(x => `
      <article class="ti-way ${x}${x === k ? ' on' : ''}"><span class="wd">${WORD[x]}</span><h3>${TRAIL_NAMES[x]}</h3><p>${how[x].p}</p><div class="ti-wb"><a class="btn sm ${x === k ? 'dark' : ''}" href="${how[x].h}">${how[x].b} <span class="ar"></span></a><a class="ti-wa" href="${wa(ask(x, t))}" target="_blank" rel="noopener">Ask on WhatsApp</a></div></article>`).join('')}
    </div>
  </div>
</section>

${t.plan ? `
<section class="tp-sec cream" id="days">
  <div class="wrap ti-plan">
    <div class="ti-ph"><span class="eyebrow">Day by day</span><h2 class="h2" data-words>${t.plan.length} days, ${esc(short)} and back.</h2><p class="lead" data-reveal>Every day of the trip, from the first train to the last.</p></div>
    <ol class="ti-days" data-stagger>${t.plan.map((d, i) => `<li><span class="ti-d"><small>Day</small>${i + 1}</span><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>` : `
<section class="tp-sec cream" id="days">
  <div class="wrap">
    <div class="ti-none" data-reveal><span class="eyebrow">Day by day</span><h2 class="h2">The full plan comes on WhatsApp.</h2><p class="lead">Ask us and we'll send the day-by-day plan for ${esc(t.name)}, the stays and the next dates.</p><div class="tp-btns"><a class="btn dark" href="${wa(ask(k, t))}" target="_blank" rel="noopener">Get the plan on WhatsApp <span class="ar"></span></a></div></div>
  </div>
</section>`}

<section class="tp-sec">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">In the box</span><h2 class="h2" data-words>What you pay for.</h2></div>${t.price ? '<p class="lead" data-reveal>Per person, Bhopal to Bhopal, as of November 2026.</p>' : ''}</div>
    <div class="ti-box" data-stagger>
      <div class="ti-in"><h3>Included</h3>${t.incl ? `<ul class="ti-list yes">${t.incl.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="ti-sm">We'll send the full list with the plan and the price.</p>`}</div>
      <div class="ti-in"><h3>Not included</h3><ul class="ti-list no">${(t.excl || ['Travel insurance']).map(x => `<li>${esc(x)}${x === 'Travel insurance' ? ': we advise taking your own' : ''}</li>`).join('')}</ul><p class="ti-sm">Unsure about anything else? Ask us before you book.</p></div>
      <div class="ti-in dark"><h3>Paying and refunds</h3><p class="ti-pay">${t.pay ? esc(t.pay) : 'An advance confirms your seat; the balance is due before departure.'}</p><ul class="ti-list ref"><li><b>30+ days before:</b> advance back, minus train charges</li><li><b>15–29 days:</b> half the advance</li><li><b>Under 15 days:</b> no refund</li><li><b>Seat transfer:</b> until 7 days before</li></ul><a class="btn sm" href="safety.html">Refund rules <span class="ar"></span></a></div>
    </div>
  </div>
</section>

${others.length ? `
<section class="tp-sec flush">
  <div class="wrap">
    <div class="tp-head"><div><span class="eyebrow">More on ${TRAIL_NAMES[k]}</span><h2 class="h2" data-words>You might also like.</h2></div><a class="btn dark" href="trips.html?trail=${k}">All ${TRAIL_NAMES[k]} trips <span class="ar"></span></a></div>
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
    const tsw = document.querySelector(`.tp-tsw[data-for="${grid.id}"]`);
    if (!flt && !tsw) return;
    const cards = [...grid.querySelectorAll('.tp-card')];
    const count = document.querySelector(`[data-count-for="${grid.id}"]`);
    const empty = document.querySelector(`[data-empty-for="${grid.id}"]`);
    const ind = flt && flt.querySelector('.tp-ind');
    const place = b => { if (ind && b) { ind.style.left = b.offsetLeft + 'px'; ind.style.width = b.offsetWidth + 'px'; } };
    const state = () => ({
      kind: flt ? flt.querySelector('[aria-pressed="true"]').textContent : 'All',
      trail: tsw ? tsw.querySelector('[aria-pressed="true"]').dataset.v : 'all'
    });
    const show = (c, s) => (s.kind === 'All' || c.dataset.kind === s.kind) && (s.trail === 'all' || c.dataset.trails.split(' ').includes(s.trail));
    const setCount = (n, s) => {
      if (count) count.innerHTML = `<b>${n}</b> ${n === 1 ? 'trip' : 'trips'}${s.trail !== 'all' ? ' on ' + TRAIL_NAMES[s.trail] : ''}`;
      if (empty) empty.hidden = n > 0;
    };
    /* on the all-trips grid, links and WhatsApp messages follow the chosen trail */
    const relink = s => { if (!tsw) return; cards.forEach(c => {
      const t = byId(c.querySelector('a[href^="trip.html"]').getAttribute('href').match(/id=([^&]+)/)[1]);
      c.querySelectorAll('a[href^="trip.html"]').forEach(a => a.href = link(t, s.trail));
      c.querySelector('.ibtn').href = wa(ask(s.trail, t));
    }); };
    const url = s => { if (!tsw) return; const q = new URLSearchParams(); if (s.trail !== 'all') q.set('trail', s.trail); if (s.kind !== 'All') q.set('kind', s.kind); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '')); };
    let busy = false;
    const apply = first => {
      const s = state();
      setCount(cards.filter(c => show(c, s)).length, s);
      relink(s);
      if (tsw) { document.body.dataset.trail = s.trail; if (!first) url(s); }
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
    if (flt) flt.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || busy || b.getAttribute('aria-pressed') === 'true') return;
      press(flt, b); place(b);
      if (flt.scrollWidth > flt.clientWidth) flt.scrollTo({ left: b.offsetLeft - 40, behavior: reduce ? 'auto' : 'smooth' });
      apply();
    });
    if (tsw) tsw.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || busy || b.getAttribute('aria-pressed') === 'true') return;
      press(tsw, b); apply();
    });
    const home = () => flt && place(flt.querySelector('[aria-pressed="true"]'));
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
