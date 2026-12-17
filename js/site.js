/* Grit & Trail v2: shared behaviour for every page.
   Load order: gsap.min.js, ScrollTrigger.min.js, lenis.min.js, site.js, then the page's own script.
   Motion only runs when the visitor has not asked for reduced motion; without it every element
   is already in its final, visible state (animations use fromTo at run time, never hidden CSS). */
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const WA = 'https://wa.me/917023554889';
const wa = text => `${WA}?text=${encodeURIComponent(text)}`;
const hasGsap = !!(window.gsap && window.ScrollTrigger);
const motion = hasGsap && !reduce;
const GT = window.GT = { reduce, motion, $, $$, wa, lenis: null };

/* arrow inside every button circle (two copies so one can slide out as the other slides in) */
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$$('.ar:empty').forEach(a => a.innerHTML = ARROW + ARROW);
GT.ARROW = ARROW;

/* ---------- flat brand landscapes, used until a real photo exists ---------- */
const P = {
  mountain:{sky:'#FCD9B6',sun:'#FFF4DC',a:'#9BCFC6',b:'#4AA9A2',c:'#1C8377',d:'#0F2F2B'},
  snow:{sky:'#CFE7F2',sun:'#FFFFFF',a:'#E9F3F4',b:'#8FC3CE',c:'#3E7F8C',d:'#1F4A52'},
  beach:{sky:'#BFE6F2',sun:'#FFDC92',a:'#3FA7C9',b:'#1C7FA3',c:'#F5D9A6',d:'#E8C07D'},
  desert:{sky:'#F7B35A',sun:'#FFF4DC',a:'#E9A25E',b:'#D9833F',c:'#B85A26',d:'#7A3714'},
  backwater:{sky:'#DDF0C8',sun:'#FFDC92',a:'#7DBF8E',b:'#3F8F5E',c:'#5FB3B3',d:'#2E7A6B'},
  forest:{sky:'#CDE8D5',sun:'#FFFDF8',a:'#7FBF8F',b:'#3F8F5E',c:'#23603D',d:'#123B26'},
  city:{sky:'#FCE3C4',sun:'#F08A3E',a:'#E8B98F',b:'#C27C55',c:'#8A4B30',d:'#4E2A1C'},
  temple:{sky:'#F9D2C4',sun:'#E16949',a:'#9FCFB0',b:'#4AA98A',c:'#2C6E5A',d:'#163F33'},
  island:{sky:'#C9EEF0',sun:'#FFDC92',a:'#4BBFC0',b:'#1C9AA0',c:'#3F8F5E',d:'#23603D'},
  night:{sky:'#241F5C',sun:'#FFF4DC',a:'#392F7B',b:'#4AA9A2',c:'#1C8377',d:'#0F2F2B'}
};
const W = 1440, H = 1000;
const ridge = (pts, y0, amp, seed) => { let s = seed, d = `M0 ${H}L0 ${y0}`; for (let i = 0; i <= pts; i++) { s = s * 16807 % 2147483647; const x = i * W / pts, y = y0 - (s % 1000) / 1000 * amp; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d + `L${W} ${H}Z`; };
const palm = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 C 6 -60, 18 -120, 10 -170" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>${[-70,-30,10,50,90].map(a => `<ellipse cx="10" cy="-170" rx="70" ry="14" fill="${c}" transform="rotate(${a} 10 -170) translate(55 0)"/>`).join('')}</g>`;
function scene(type) {
  const p = P[type] || P.mountain;
  let g = `<rect width="${W}" height="${H}" fill="${p.sky}"/><circle cx="${W*.7}" cy="${H*.34}" r="${H*.08}" fill="${p.sun}"/>`;
  if (type === 'night') g += Array.from({length:40}, (_, i) => `<circle cx="${(i*373)%W}" cy="${(i*197)%(H*.5)}" r="${1+i%3*.6}" fill="#FFF4DC"/>`).join('');
  if (['mountain','snow','night'].includes(type)) g += `<path d="${ridge(9,H*.55,H*.28,7)}" fill="${p.a}"/><path d="${ridge(7,H*.68,H*.22,11)}" fill="${p.b}"/><path d="${ridge(5,H*.82,H*.12,3)}" fill="${p.c}"/><rect y="${H*.9}" width="${W}" height="${H*.1}" fill="${p.d}"/>`;
  if (type === 'beach' || type === 'island') g += `<rect y="${H*.58}" width="${W}" height="${H*.1}" fill="${p.a}"/><rect y="${H*.66}" width="${W}" height="${H*.1}" fill="${p.b}"/><path d="M0 ${H*.78} Q ${W*.4} ${H*.7} ${W} ${H*.8} L${W} ${H} L0 ${H}Z" fill="${p.c}"/><path d="M0 ${H*.88} Q ${W*.5} ${H*.82} ${W} ${H*.9} L${W} ${H} L0 ${H}Z" fill="${p.d}"/>${type==='island'?`<path d="M${W*.55} ${H*.6} Q ${W*.68} ${H*.4} ${W*.82} ${H*.6}Z" fill="${p.c}"/>`:''}${palm(W*.16,H*.86,1.1,'#23603D')}${palm(W*.24,H*.88,.8,'#2C6E5A')}`;
  if (type === 'desert') g += `<path d="M0 ${H*.62} Q ${W*.3} ${H*.5} ${W*.6} ${H*.63} T ${W} ${H*.6} L${W} ${H} L0 ${H}Z" fill="${p.a}"/><g fill="${p.c}"><rect x="${W*.62}" y="${H*.47}" width="${W*.16}" height="${H*.12}"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${W*.62+i*W*.024}" y="${H*.45}" width="${W*.012}" height="${H*.02}"/>`).join('')}<rect x="${W*.68}" y="${H*.41}" width="${W*.04}" height="${H*.08}"/></g><path d="M0 ${H*.74} Q ${W*.45} ${H*.62} ${W} ${H*.76} L${W} ${H} L0 ${H}Z" fill="${p.b}"/><path d="M0 ${H*.88} Q ${W*.55} ${H*.78} ${W} ${H*.9} L${W} ${H} L0 ${H}Z" fill="${p.d}"/>`;
  if (type === 'backwater') g += `<path d="${ridge(6,H*.6,H*.1,5)}" fill="${p.a}"/><rect y="${H*.64}" width="${W}" height="${H*.36}" fill="${p.c}"/><path d="M${W*.42} ${H*.74} L${W*.62} ${H*.74} L${W*.58} ${H*.8} L${W*.46} ${H*.8}Z" fill="${p.d}"/><path d="M${W*.45} ${H*.74} Q ${W*.52} ${H*.66} ${W*.59} ${H*.74}Z" fill="#E8C07D"/>${palm(W*.12,H*.68,1,p.b)}${palm(W*.86,H*.68,1.1,p.b)}${palm(W*.94,H*.7,.8,p.d)}`;
  if (type === 'forest') g += `<path d="${ridge(6,H*.6,H*.14,9)}" fill="${p.a}"/><rect x="${W*.56}" y="${H*.38}" width="${W*.05}" height="${H*.4}" fill="#E9F3F4"/><path d="${ridge(8,H*.76,H*.08,4)}" fill="${p.b}"/>${Array.from({length:14},(_,i)=>{const x=i*W/13,r=H*(.06+(i%3)*.015);return`<rect x="${x-6}" y="${H*.82}" width="12" height="${H*.1}" fill="${p.d}"/><circle cx="${x}" cy="${H*.8}" r="${r}" fill="${i%2?p.c:p.b}"/>`}).join('')}<rect y="${H*.9}" width="${W}" height="${H*.1}" fill="${p.d}"/>`;
  if (type === 'city') g += `${Array.from({length:22},(_,i)=>{const x=i*W/22,h=H*(.12+((i*7)%5)*.05);return`<rect x="${x}" y="${H*.72-h}" width="${W/22-6}" height="${h+H*.1}" fill="${i%2?p.a:p.b}"/>`}).join('')}<circle cx="${W*.36}" cy="${H*.5}" r="${H*.08}" fill="${p.c}"/><rect x="${W*.36-H*.08}" y="${H*.5}" width="${H*.16}" height="${H*.25}" fill="${p.c}"/><rect x="${W*.28}" y="${H*.36}" width="${W*.012}" height="${H*.4}" fill="${p.c}"/><rect x="${W*.43}" y="${H*.36}" width="${W*.012}" height="${H*.4}" fill="${p.c}"/><rect y="${H*.78}" width="${W}" height="${H*.22}" fill="${p.d}"/>`;
  if (type === 'temple') g += `<path d="${ridge(7,H*.62,H*.2,13)}" fill="${p.a}"/><g fill="${p.c}">${[0,1,2,3].map(i=>`<path d="M${W*.5-W*(.12-i*.025)} ${H*(.72-i*.09)} L${W*.5+W*(.12-i*.025)} ${H*(.72-i*.09)} L${W*.5+W*(.09-i*.025)} ${H*(.66-i*.09)} L${W*.5-W*(.09-i*.025)} ${H*(.66-i*.09)}Z"/>`).join('')}</g><rect y="${H*.74}" width="${W}" height="${H*.26}" fill="${p.b}"/><rect y="${H*.86}" width="${W}" height="${H*.14}" fill="${p.d}"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
}
GT.scene = scene;

/* ---------- images: try the new photo, fall back to a real photo or a drawing ----------
   <img src="img/new/x.jpg" data-fb="img/p092.jpg">   or   data-fb="scene:beach"
   Inside <picture>, give each <source> a data-fb srcset as well. */
function fallback(img) {
  if (img.dataset.fbDone) return;
  img.dataset.fbDone = 1;
  const fb = img.dataset.fb;
  const pic = img.parentElement && img.parentElement.tagName === 'PICTURE' ? img.parentElement : null;
  if (fb && fb.startsWith('scene:')) {
    const box = document.createElement('span');
    box.className = img.className + ' scene';
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', img.dataset.fbAlt || img.alt || '');
    box.innerHTML = scene(fb.slice(6));
    (pic || img).replaceWith(box);
    return;
  }
  if (pic) $$('source', pic).forEach(s => { if (s.dataset.fb) s.srcset = s.dataset.fb; else s.remove(); });
  if (fb) img.src = fb;
  if (img.dataset.fbAlt) img.alt = img.dataset.fbAlt;
}
$$('img[data-fb]').forEach(img => {
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fallback(img);
  img.addEventListener('error', () => fallback(img));
});

/* ---------- split text into words (keeps <br>, <em> and links) ---------- */
function splitWords(el, cls = 'w') {
  if (el._words) return el._words;
  const out = [];
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
          const s = document.createElement('span'); s.className = cls; s.textContent = part; frag.append(s); out.push(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  el._words = out;
  return out;
}
GT.splitWords = splitWords;

/* ---------- header: transparent over the hero, then solid; hides on the way down ---------- */
const hd = $('.hd');
let lastY = 0;
function onScroll(y) {
  if (hd) {
    const past = y > innerHeight * .55;
    hd.classList.toggle('solid', past);
    if (past && y > lastY + 6 && !document.body.classList.contains('menu-open')) hd.classList.add('hide');
    else if (y < lastY - 6 || !past) hd.classList.remove('hide');
  }
  const wf = $('.wa-float');
  if (wf) wf.classList.toggle('show', y > innerHeight * .9);
  lastY = y;
}

/* pill nav: a white pill glides to the hovered link */
$$('.pills').forEach(p => {
  const ind = document.createElement('span'); ind.className = 'ind'; p.prepend(ind);
  const links = $$('a', p);
  const place = a => { if (!a) { ind.style.opacity = 0; return; } ind.style.opacity = 1; ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; ind.style.top = a.offsetTop + 'px'; ind.style.height = a.offsetHeight + 'px'; links.forEach(l => l.classList.toggle('hot', l === a)); };
  const home = () => place(links.find(a => a.classList.contains('on')));
  links.forEach(a => a.addEventListener('mouseenter', () => place(a)));
  p.addEventListener('mouseleave', home);
  addEventListener('resize', home);
  document.fonts && document.fonts.ready.then(home);
  home();
});

/* phone menu */
const menuBtn = $('.hd .menu');
if (menuBtn) {
  const set = open => { document.body.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); if (GT.lenis) open ? GT.lenis.stop() : GT.lenis.start(); };
  menuBtn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

/* ---------- page veil: fade in on load, fade out before going to another page ---------- */
const veil = $('.veil');
if (veil) {
  requestAnimationFrame(() => veil.classList.add('off'));
  addEventListener('pageshow', e => { if (e.persisted) { veil.classList.remove('on'); veil.classList.add('off'); } });
  if (!reduce) document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !/\.html$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    veil.classList.remove('off'); veil.classList.add('on');
    setTimeout(() => { location.href = a.href; }, 420);
  });
}

/* ---------- forms: leads to the sheet, the rest to WhatsApp ---------- */
/* data-wa holds the WhatsApp message; {field} is replaced by that field's value, {field|text} uses text when it's blank.
   Forms with data-lead (Book a seat, the college proposal forms, Talk to us; 18 Dec 2026) save the request to
   Grit & Trail's Google Sheet through js/codes.js and then show a thank-you (data-done, {phone} = their number)
   with WhatsApp as a shortcut. If saving fails, the form offers the same message on WhatsApp so no request is lost.
   Other forms (Call me back) open WhatsApp as before. */
const WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/></svg>';
/* a phone number as the sheet keeps it (the same rules as Code.gs): Indian mobiles as 98765 43210, others as +<number>; '' if it isn't one */
const phoneFmt = v => {
  const s = String(v || '').trim(), plus = /^(\+|00)/.test(s);
  let d = s.replace(/\D/g, '');
  if (/^00/.test(s.replace(/[^\d+]/g, ''))) d = d.slice(2);
  if (!plus && d.length === 11 && d[0] === '0') d = d.slice(1);
  if (d.length === 12 && d.slice(0, 2) === '91') d = d.slice(2);
  if (d.length === 10 && /^[6-9]/.test(d)) return d.slice(0, 5) + ' ' + d.slice(5);
  if (plus && d.length >= 8 && d.length <= 15 && d.slice(0, 2) !== '91') return '+' + d;
  return '';
};
const waLink = (url, label, cls) => { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; if (cls) a.className = cls; a.textContent = label; return a; };

function sendLead(f, text, out) {
  if (f.dataset.busy) return;
  const el = f.elements, phone = el.phone ? phoneFmt(el.phone.value) : '';
  if (el.phone && !phone) { out.textContent = 'Please enter a 10-digit mobile number.'; el.phone.focus(); return; }
  let d = { form: f.dataset.lead };
  [...el].forEach(x => { if (x.name && x.type !== 'submit' && x.type !== 'button') d[x.name] = x.value.trim(); });
  if (f.leadHook) d = f.leadHook(d);
  const msg = f.waHook ? f.waHook(text) : text;
  const btn = $('[type="submit"]', f), label = btn.innerHTML;
  f.dataset.busy = '1'; f.setAttribute('aria-busy', 'true'); btn.disabled = true;
  btn.innerHTML = 'Sending… <span class="ar"></span>'; $('.ar', btn).innerHTML = ARROW + ARROW;
  out.textContent = '';
  const slow = setTimeout(() => { out.textContent = 'Still sending. This can take a few seconds.'; }, 6000);
  const stop = () => { clearTimeout(slow); delete f.dataset.busy; f.removeAttribute('aria-busy'); btn.disabled = false; btn.innerHTML = label; };

  window.GTC.lead(d).then(r => {
    stop();
    /* "Priya Sharma" → Priya; "Dr Anil Mehta" → Dr Mehta */
    const w = String(d.name || '').split(/\s+/).filter(Boolean);
    const first = w.length > 1 && /^(dr|prof|mr|mrs|ms|miss|shri|smt)\.?$/i.test(w[0]) ? `${w[0]} ${w[w.length - 1]}` : (w[0] || '');
    const done = document.createElement('div');
    done.className = 'tp-done'; done.tabIndex = -1; done.setAttribute('role', 'status');
    done.innerHTML = '<span class="tp-dic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h3></h3><p></p>';
    $('h3', done).textContent = `Thanks${first ? ', ' + first : ''}. We’ve got it.`;
    $('p', done).textContent = (f.dataset.done || "We'll call or WhatsApp you on {phone} soon.").replace('{phone}', phone || 'the number you gave');
    const hurry = waLink(wa(msg.includes(r.ref) ? msg : `${msg} Ref ${r.ref}.`), 'In a hurry? Chat on WhatsApp now', 'tp-dwa');
    hurry.insertAdjacentHTML('afterbegin', WAI);
    done.append(hurry);
    f.hidden = true; f.after(done);
    done.focus({ preventScroll: true });
  }, err => {
    stop();
    const code = err && err.code;
    if (code === 'phone') { out.textContent = 'Please check your phone number.'; if (el.phone) el.phone.focus(); return; }
    out.textContent = code === 'wait' ? "You've already sent us a few requests. We'll be in touch soon, or " : "We couldn't send this just now. ";
    out.append(waLink(wa(msg), code === 'wait' ? 'message us on WhatsApp.' : 'Send it on WhatsApp instead.'));
  });
}

$$('form[data-wa]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const fields = $$('input,textarea', f).filter(x => x.value.trim() && x.name !== 'website');
  const text = f.dataset.wa.replace(/\{(\w+)(?:\|([^}]*))?\}/g, (_, k, d) => { const x = f.elements[k]; const v = x ? x.value.trim() : ''; return v || d || ''; }).replace(/ {2,}/g, ' ').trim();
  const out = $('.out', f);
  if (!fields.length && $$('input,textarea', f).length) { if (out) out.textContent = 'Please fill this in first.'; return; }
  if (f.dataset.lead && window.GTC && GTC.on && out) return sendLead(f, text, out);
  /* a page can add to the message (trail.js adds a creator's code) */
  const url = wa(f.waHook ? f.waHook(text) : text);
  window.open(url, '_blank', 'noopener');
  if (out) { out.textContent = 'Opening WhatsApp… '; out.append(waLink(url, 'Tap here if it didn’t open.')); }
}));

/* ---------- rolling digits (odometer) ---------- */
function buildOdo(el) {
  const v = el.dataset.value || el.textContent.trim();
  el.setAttribute('aria-label', v);
  el.textContent = '';
  const strips = [];
  [...v].forEach(ch => {
    if (/\d/.test(ch)) {
      const col = document.createElement('span'); col.className = 'od'; col.setAttribute('aria-hidden', 'true');
      const s = document.createElement('span'); s.className = 'ods';
      s.innerHTML = Array.from({length: 20}, (_, k) => `<span>${k % 10}</span>`).join('');
      s.dataset.d = ch; col.append(s); el.append(col); strips.push(s);
    } else {
      const c = document.createElement('span'); c.className = 'odc'; c.setAttribute('aria-hidden', 'true'); c.textContent = ch; el.append(c);
    }
  });
  return strips;
}
$$('[data-odo]').forEach(el => {
  const strips = buildOdo(el);
  const final = s => `translateY(${-(10 + +s.dataset.d) * 5}%)`;
  if (!motion) { strips.forEach(s => s.style.transform = final(s)); return; }
  strips.forEach(s => gsap.set(s, { yPercent: 0 }));
  ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => strips.forEach((s, i) => gsap.to(s, { yPercent: -(10 + +s.dataset.d) * 5, duration: 1.9 + i * .14, ease: 'power3.inOut' })) });
});

if (!motion) {
  addEventListener('scroll', () => onScroll(scrollY), { passive: true });
  onScroll(scrollY);
  GT.ready = true;
  return;
}

/* ---------- smooth scrolling ---------- */
gsap.registerPlugin(ScrollTrigger);
if (window.Lenis) {
  const lenis = GT.lenis = new Lenis({ lerp: .085, smoothWheel: true, wheelMultiplier: .95 });
  lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault(); lenis.scrollTo(t, { offset: -90, duration: 1.6, easing: x => 1 - Math.pow(1 - x, 4) });
  }));
} else addEventListener('scroll', () => onScroll(scrollY), { passive: true });
onScroll(scrollY);

/* headings: words rise out of a soft blur, one after another */
$$('[data-words]').forEach(el => {
  const w = splitWords(el);
  gsap.fromTo(w, { opacity: 0, yPercent: 40, filter: 'blur(10px)' }, {
    opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.15, ease: 'power3.out', stagger: .055,
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }, clearProps: 'filter,transform'
  });
});

/* long statements: each word darkens as you scroll past it */
$$('[data-ink]').forEach(el => {
  const w = splitWords(el, 'iw');
  gsap.fromTo(w, { color: el.dataset.from || '#AFBDB8' }, {
    color: el.dataset.to || '#0F2F2B', ease: 'none', stagger: .12,
    scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: .6 }
  });
});

/* blocks fade up */
$$('[data-reveal]').forEach(el => {
  gsap.fromTo(el, { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: +(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 90%', once: true }, clearProps: 'transform' });
});
/* groups fade up in sequence */
$$('[data-stagger]').forEach(el => {
  gsap.fromTo(el.children, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.15, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: el, start: 'top 88%', once: true }, clearProps: 'transform' });
});

/* images drift slower than the page (the wrapper clips, the image moves) */
$$('[data-par]').forEach(box => {
  const img = box.querySelector('img,.scene,video');
  if (!img) return;
  const amt = +(box.dataset.par || 8);
  gsap.fromTo(img, { yPercent: -amt, scale: 1.18 }, { yPercent: amt, scale: 1.18, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
});

/* footer: "Go beyond the usual" rises line by line, then the call-me-back pill swings in */
const fh = $('.ft-head');
if (fh) {
  const st = { trigger: fh, start: 'top 88%', once: true };
  gsap.fromTo($$('.ft-ln', fh), { opacity: 0, yPercent: 70 }, { opacity: 1, yPercent: 0, duration: 1.3, ease: 'power3.out', stagger: .12, scrollTrigger: st, clearProps: 'transform' });
  const cbw = $('.ft-cbw');
  if (cbw) gsap.fromTo(cbw, { opacity: 0, y: 60, rotate: 12, scale: .9 }, { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 1.2, delay: .45, ease: 'back.out(1.5)', scrollTrigger: { ...st }, clearProps: 'transform' });
}

addEventListener('load', () => ScrollTrigger.refresh());
GT.ready = true;
})();
