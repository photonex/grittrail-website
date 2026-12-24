/* Grit & Trail · website leads and creator codes (17 Dec 2026; leads 18 Dec 2026)
   Website leads: the "Book a seat" form on open trips, the college proposal forms and the "Talk to us" form save
   each request to Grit & Trail's Google Sheet (TRACK, a Google Apps Script web app set up from
   influencer-codes/SETUP.md, outside the site) with lead(); site.js shows the thank-you, or WhatsApp if saving fails.
   Creator codes: a creator's link (trip.html?id=manali&batch=bareilly-jan&ref=naman) or a code typed into a trip's
   booking form is remembered on this device for 30 days (localStorage, not a cookie). Opening a creator's link adds
   one visit to that code's count (each device once per 30 days; only the code and the day are sent). A booking with
   a code also counts for that creator (first name only), and the creator gets an email. partner.html uses login()
   for the creators' own page, and admin.html uses admin() for every creator's numbers.
   Load before trail.js and site.js. */
(() => {
/* the Apps Script web app address (https://script.google.com/macros/s/…/exec), once it is deployed */
const TRACK = 'https://script.google.com/macros/s/AKfycbzJNNLb3mPoFwSKvWa5h5EwcI1pAV7_TytGyM9ySZqurFMC1ahaPBlU6SoYVG-wFeXmYA/exec';

/* on localhost, localStorage 'gt-track' can point at a stand-in for testing */
let url = TRACK;
try { if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('gt-track')) url = localStorage.getItem('gt-track'); } catch (e) {}

const KEY = 'gt-ref', KEEP = 30 * 864e5;
const norm = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && Date.now() - v.at < KEEP ? v : null; } catch (e) { return null; } };
const st = load() || { code: '', batch: '' };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ code: st.code, batch: st.batch, at: Date.now() })); } catch (e) {} };

/* a link's ref (and batch) take over from what was stored */
const q = new URLSearchParams(location.search);
const qc = norm(q.get('ref')), qb = (q.get('batch') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
if (qc) { st.code = qc; st.batch = qb; keep(); }
else if (qb) { st.batch = qb; keep(); }

/* opening a creator's link counts one visit for that code, once per device per 30 days (no personal data) */
const post = body => {
  try { fetch(url, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body }); }
  catch (e) { try { navigator.sendBeacon(url, new Blob([body], { type: 'text/plain;charset=utf-8' })); } catch (e2) {} }
};
if (qc && url) {
  let seen = {};
  try { seen = JSON.parse(localStorage.getItem('gt-seen') || '{}') || {}; } catch (e) {}
  Object.keys(seen).forEach(k => { if (Date.now() - seen[k] > KEEP) delete seen[k]; });
  if (!seen[qc]) {
    seen[qc] = Date.now();
    try { localStorage.setItem('gt-seen', JSON.stringify(seen)); } catch (e) {}
    post(JSON.stringify({ type: 'visit', code: qc, page: location.pathname }));
  }
}

/* one reference per page visit, so the booking card and then the form update the same row */
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const bytes = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint8Array(4)) : [0, 0, 0, 0].map(() => Math.floor(Math.random() * 256));
const tag = Array.from(bytes, b => ABC[b % 32]).join('');

const checked = {};
const C = window.GTC = {
  on: !!url,
  norm,
  get code() { return st.code; },
  get batch() { return st.batch; },
  set(code) { const c = norm(code); if (c !== st.code) { st.code = c; keep(); } return c; },
  ref: () => st.code ? `${st.code}-${tag}` : '',
  /* is this a live code? resolves to { ok, name }, or null when it can't be checked (no sheet yet, offline) */
  check(code) {
    const c = norm(code);
    if (!url || !c) return Promise.resolve(null);
    return checked[c] || (checked[c] = fetch(`${url}?a=check&code=${encodeURIComponent(c)}`, { credentials: 'omit' })
      .then(r => r.json()).catch(() => { delete checked[c]; return null; }));
  },
  /* save an enquiry made with a code: fire and forget, never in the way of WhatsApp */
  send(d) {
    if (!url || !st.code) return;
    post(JSON.stringify(Object.assign({}, d, { code: st.code, ref: C.ref(), page: location.pathname + location.search })));
  },
  /* this page visit's reference: the row in the sheet (the same one again updates it) */
  leadRef: () => st.code ? `${st.code}-${tag}` : `GT-${tag}`,
  /* save a website form to the Leads tab. Resolves to { ok: true, ref } once the sheet has it. A failed request
     (Google's odd error page, a dropped connection, no answer within 30 s) is tried once more; the same ref means
     a second try updates the row rather than adding one. Anything else rejects, and the form offers WhatsApp */
  lead(d) {
    if (!url) return Promise.reject(new Error('no sheet'));
    const body = JSON.stringify(Object.assign({}, d, { a: 'lead', ref: C.leadRef(), page: location.pathname + location.search }));
    const once = () => {
      const ctl = window.AbortController ? new AbortController() : null;
      const timer = ctl && setTimeout(() => ctl.abort(), 30000);
      return fetch(url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, signal: ctl ? ctl.signal : undefined })
        .then(r => r.json())
        .finally(() => { if (timer) clearTimeout(timer); })
        .then(r => { if (r && r.ok && r.lead) return r; const e = new Error((r && r.error) || 'not saved'); e.code = (r && r.error) || 'old'; throw e; });
    };
    /* the sheet answered with a reason (phone, wait, an older script): no second try */
    return once().catch(e => e.code ? Promise.reject(e) : new Promise(r => setTimeout(r, 1500)).then(once));
  },
  /* a creator logs in on partner.html: their codes, numbers and enquiries. Sent in the body, never in the address */
  login: (user, pin) => fetch(url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ a: 'login', user, pin }) }).then(r => r.json()),
  /* the admin page (admin.html): { password, keep } the first time, then { token }. Every creator's numbers, read only */
  admin: d => fetch(url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ a: 'admin' }, d)) }).then(r => r.json())
};
})();
