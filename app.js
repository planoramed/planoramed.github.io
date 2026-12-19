// PlanoraMed — strona projektu: język PL/EN, pojawianie się sekcji, pokaz ekranów, nawigacja.
(() => {
  // Adres kontaktowy (przycisk „Kopiuj adres” w sekcji kontaktu).
  const CONTACT_EMAIL = 'planoramed@gmail.com';

  document.documentElement.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const EN = {
    skip: 'Skip to content',
    'nav.modules': 'Modules', 'nav.tour': 'Product tour', 'nav.security': 'Security', 'nav.roadmap': 'Roadmap', 'nav.deploy': 'Deployment', 'nav.about': 'About us',
    'cta.contact': 'Contact', 'cta.tour': 'See how it works', 'cta.write': 'Contact us',
    'hero.eyebrow': 'For maternity ward front desks',
    'hero.title': 'Every room, every stay<br><span>and every payment in one place</span>',
    'hero.lead': 'PlanoraMed organises the front desk: room calendar, stay reservations, billing and patient records. Installed on a server in your facility: patient data never leaves the hospital.',
    'hero.note': 'Beta version, not yet for use with real patient data. Screenshots from the working application, sample data.',
    'facts.1t': 'Encrypted PESEL', 'facts.1d': 'and masked on screen',
    'facts.2t': 'Audit log', 'facts.2d': 'who, what and when, cannot be deleted',
    'facts.3t': 'Two-factor sign-in', 'facts.3d': 'with recovery codes',
    'facts.4t': 'On your facility’s server', 'facts.4d': 'no cloud, data stays with you',
    'mod.eyebrow': 'Modules', 'mod.title': 'Everything the front desk needs',
    'mod.sub': 'Modules work together: a reservation appears in the calendar at once, a payment on the patient record, and every change in the log.',
    'lb.close': 'Close', 'm1.k': 'Room calendar', 'm1.t': 'Free rooms at a glance', 'm1.d': 'A month-long calendar of all rooms, booking in a single form, a stay across several rooms billed together.',
    'm2.k': 'Payments and billing', 'm2.t': 'Always know what is paid and what is left', 'm2.d': 'Total, paid, due. Every night and add-on itemised, payment history, discounts, corrections and refunds with a full trail.',
    'm3.k': 'Patient record', 'm3.t': 'All of a patient’s stays in one place', 'm3.d': 'All stays, expected delivery date and the total amount due. The PESEL number visible only to authorised staff.',
    'm4.k': 'Documents and PDF', 'm4.t': 'Stay confirmation ready to sign', 'm4.d': 'Stay confirmation with clinic details and logo, and signature fields configured in settings.',
    'm5.k': 'Import from Excel', 'm5.t': 'Bookings from a spreadsheet, no retyping', 'm5.d': 'Move bookings from a spreadsheet: preview before saving, occupied rooms and duplicates flagged right away.',
    'm6.k': 'Permissions and audit log', 'm6.t': 'Everyone sees only what they need', 'm6.d': 'Ready-made groups (front desk, billing, manager), per-person exceptions, an audit log with before and after values.',
    'mod.planned': 'Planned', 'mod.plannedSub': 'Modules we are developing next. No dates: we set the order together with clinics.',
    'p1.t': 'Additional nursing care', 'p1.d': 'A care service added to a stay, with a choice of midwife and a “My patients” view for staff.',
    'p2.t': 'Antenatal classes and other meetings', 'p2.d': 'Classes and dates, sign-ups with a seat limit and waiting list, attendance and payments.',
    'p3.t': 'Procedure schedule', 'p3.d': 'Procedures linked to a stay, room and staff, with no overlapping slots.',
    'p4.t': 'New statistics', 'p4.d': 'Room occupancy, revenue and unpaid stays over time, with period comparison.',
    'tour.eyebrow': 'Product tour', 'tour.title': 'Real screens, no mock-ups',
    t1: 'Calendar', t2: 'New booking', t3: 'Payments', t4: 'Patient record', t5: 'Import', t6: 'Settings',
    cap0: 'A whole month and all rooms at once. The bar colour shows whether a patient is arriving, on the ward or has left.',
    cap1: 'Patient, room, dates and add-ons on one page; free days and the price visible before saving.',
    cap2: 'An expanded booking: total, paid and due, itemised nights and add-ons, payment history.',
    cap3: 'All stays of a patient and the total due; PESEL masked until an authorised person reveals it.',
    cap4: 'A CSV file from Excel checked row by row before anything is saved.',
    cap5: 'Clinic details, documents, sign-in rules and limits: changes take effect immediately and are logged.',
    'r1.e': 'Booking', 'r1.t': 'A form that does the maths', 'r1.a': 'Free days of the chosen room right next to it', 'r1.b': 'Room and add-on prices calculated as you type', 'r1.c': 'A second room in the same stay with one button',
    'r2.e': 'Billing', 'r2.t': 'What is paid, what is left', 'r2.a': 'Three numbers on top: total, paid, due', 'r2.b': 'Every night and add-on itemised', 'r2.c': 'Payments with the date and who received them',
    'r3.e': 'Moving from Excel', 'r3.t': 'Preview first, then import', 'r3.a': 'Columns matched by their headers', 'r3.b': 'Checking saves nothing', 'r3.c': 'Errors explained in plain language',
    'sec.eyebrow': 'Security', 'sec.title': 'Patient data under your facility’s control',
    'sec.1': 'PESEL encrypted in the database and masked on screen; the full number only with permission',
    'sec.2': 'Account lock after several failed attempts and two-factor sign-in',
    'sec.3': 'Permissions enforced by the server, not just hidden buttons',
    'sec.4': 'Audit log: who viewed and changed what, with before and after values',
    'sec.5': 'Automated security tests with every release: access without signing in or without permission, sessions after sign-out and password change, CSRF and SQL injection protection, the full PESEL never in lists or error messages, payments that cannot be edited or deleted',
    'dep.eyebrow': 'Deployment', 'dep.title': 'Installed on a server in your facility',
    'dep.sub': 'PlanoraMed is not a cloud service. It is installed on the hospital’s or clinic’s own server, on its network. Staff work in the browser and the data stays on site.',
    'dep4.t': 'Who installs it', 'dep4.d': 'We install the system together with the facility’s IT team, or IT does it on its own with a step-by-step guide.',
    'dep5.t': 'Staff training', 'dep5.d': 'We train the front desk during deployment. Guides and printable leaflets stay behind: sign-in, bookings, billing, PESEL.',
    'dep5.link': 'See the front desk guide (PDF, in Polish)',
    'dep6.t': 'Documentation for IT', 'dep6.d': 'Installation, backups, encryption keys and a post-install checklist in one place.',
    'dep.beta': '<b>The current version is a beta.</b> It is meant for testing and demos with sample data, not for real patient data. That requires a stable release with a complete set of GDPR documents for the data protection officer (v2.0 on the roadmap).',
    'dep1.t': 'Where the data lives', 'dep1.d': 'The database sits on the facility’s server; the browser connection is encrypted (HTTPS). The vendor has no standing access to the data.',
    'dep2.t': 'Backups', 'dep2.d': 'The facility’s IT team makes database backups following the documentation. The PESEL encryption key is stored separately from the backups.',
    'dep3.t': 'Updates', 'dep3.d': 'Every version comes with release notes and a pre-install checklist. Updating keeps all history: bookings, payments and the audit log stay.',
    'faq.title': 'Questions from IT',
    'faq1.q': 'What does the server need?', 'faq1.a': 'Linux or Windows, Node.js 20.19+ (or 22.12+) and a standard PostgreSQL 13+ install. No Docker needed. nginx with HTTPS sits in front of the app: a ready configuration with security headers is included, and the certificate comes from the IT department. First-time setup is guided by an in-browser installer that switches itself off when finished.',
    'faq2.q': 'Does PlanoraMed connect to the hospital information system (HIS)?', 'faq2.a': 'No. PlanoraMed works on its own. Existing bookings are moved over by importing an Excel (CSV) file, with a preview before saving.',
    'faq3.q': 'What about GDPR?', 'faq3.a': 'Patient data stays on the server of the facility, which is its controller. That alone does not make processing GDPR-compliant: the facility also needs its own rules, such as staff authorisations and a record of processing activities. PlanoraMed provides the tools for this: encrypted PESEL, permissions and an audit log. A description of processing and safeguards for the data protection officer is being prepared before the first production deployment.',
    'faq5.q': 'Is the PESEL number mandatory?', 'faq5.a': 'No, it is optional by default. The facility decides in Settings: the PESEL field can be required, optional or switched off entirely, in which case it disappears from the forms.',
    'faq6.q': 'What does staff training look like?', 'faq6.a': 'During deployment we train the front desk at their workstations. They keep a guide with screenshots and printable leaflets: signing in, new booking, payments, PESEL. <a class="dep-link" href="assets/PlanoraMed-poradnik-recepcji.pdf" target="_blank" rel="noopener">Download the front desk guide (PDF, in Polish)</a>',
    'faq7.q': 'How does support access work?', 'faq7.a': 'The vendor has no standing access to the server or the data. When the facility reports a problem, support works on its terms: over a remote connection provided by the IT department, for the duration of the request, on an account created by the facility’s administrator with limited permissions. Every action in the application is logged. The rules for such access are set out in the data processing agreement.',
    'faq4.q': 'Who can see the PESEL number?', 'faq4.a': 'Only people with a separate permission. Everyone else sees it masked, and every reveal of the full number is logged.',
    'rm.eyebrow': 'Roadmap', 'rm.title': 'Where PlanoraMed is heading',
    'rm.done': 'Released', 'rm.now': 'In progress', 'rm.next': 'Next', 'rm.plan': 'Planned',
    'rm1.t': 'Foundations', 'rm1.d': 'Calendar, bookings, payments, encrypted PESEL, permissions, 2FA, import, multi-room stays',
    'rm2.t': 'Front desk comfort', 'rm2.d': 'Polished calendar and form layout, a simpler booking list, new statistics, check-in from the arrival day',
    'ab.eyebrow': 'Who we are', 'ab.title': '3 years in healthcare IT',
    'ab.sub': 'Every day we see up close what front desks and wards are missing. PlanoraMed is our answer: we fill the gaps that are handled today in a notebook, a spreadsheet or from memory.',
    'rm3.t': 'IT department pack', 'rm3.d': 'Step-by-step installation, backups, GDPR documents for the data protection officer',
    'rm4.d': 'Choice of midwife, “My patients” view',
    'rm5.t': 'Antenatal classes', 'rm5.d': 'Classes, sign-ups with a seat limit, attendance',
    'rm.note': 'The plan may change; we set the order based on what clinics need.',
    'cta.title': 'PlanoraMed is being built now', 'cta.addr': 'Address:', 'cta.copy': 'copy', 'cta.copied': 'Copied.', 'cta.sub': 'This is a project in development, currently in beta. Have a question, feedback or an idea for what it should include? Get in touch.',
    foot: 'Screenshots come from the application with sample data. The interface is in Polish.',
    'alt.calendar': 'PlanoraMed room calendar: eight rooms over December with coloured bars for patient stays.',
    'alt.reserve': 'New booking form with patient, room and dates, availability calendar and a summary of 1215 PLN.',
    'alt.payments': 'Expanded booking with a payments card: total, paid, due, itemised lines and payment history.',
    'alt.patient': 'Patient record of Anna Nowak with a masked PESEL, total due and two visits.',
    'alt.import': 'Import preview: rows from a CSV file marked ready, already in the system or error.',
    'alt.params': 'Settings page with clinic details and logo used on the stay confirmation.',
    'alt.form': 'Filled-in booking form with a room, dates, add-ons and a live price summary.',
    'alt.login': 'Sign-in settings: account lock after failed attempts, lock time and two-factor code limit.',
  };
  const TOUR_PATH = ['kalendarz', 'nowa-rezerwacja', 'rezerwacje', 'pacjenci', 'import', 'parametry'];
  const TOUR_PATH_EN = ['calendar', 'new-booking', 'bookings', 'patients', 'import', 'settings'];

  // polskie teksty = to, co jest w HTML; zapamiętujemy je przy starcie
  const PL = {};
  $$('[data-i18n]').forEach((el) => { PL[el.dataset.i18n] = el.textContent; });
  $$('[data-i18n-html]').forEach((el) => { PL[el.dataset.i18nHtml] = el.innerHTML; });
  const PL_ALT = {
    'alt.calendar': 'Kalendarz pokoi w PlanoraMed: osiem pokoi w grudniu z kolorowymi paskami pobytów pacjentek.',
    'alt.reserve': 'Formularz nowej rezerwacji z danymi pacjentki, pokojem i terminem, kalendarzem dostępności i podsumowaniem 1215 zł.',
    'alt.payments': 'Rozwinięta rezerwacja z kartą Płatności: razem, wpłacono, do zapłaty, pozycje i historia wpłat.',
    'alt.patient': 'Karta pacjentki Anna Nowak z zamaskowanym PESEL, łączną kwotą do zapłaty i dwiema wizytami.',
    'alt.import': 'Podgląd importu: wiersze z pliku CSV ze stanami Gotowe, Już w systemie i Błąd.',
    'alt.params': 'Parametry z danymi kliniki i logo używanymi na potwierdzeniu pobytu.',
    'alt.form': 'Wypełniony formularz rezerwacji z pokojem, terminem, dodatkami i podsumowaniem ceny na bieżąco.',
    'alt.login': 'Ustawienia logowania: blokada konta po błędnych próbach, czas blokady i limit kodów weryfikacji dwuetapowej.',
  };
  const CAP_PL = [
    PL.cap0,
    'Dane pacjentki, pokój, termin i dodatki na jednej stronie; wolne dni i cena widoczne przed zapisem.',
    'Rozwinięta rezerwacja: razem, wpłacono i do zapłaty, rozpisane doby i dodatki, historia wpłat.',
    'Wszystkie pobyty pacjentki i łączna kwota; PESEL zamaskowany, dopóki uprawniona osoba go nie odkryje.',
    'Plik CSV z Excela sprawdzony wiersz po wierszu, zanim cokolwiek zostanie zapisane.',
    'Dane kliniki, dokumenty, zasady logowania i limity: zmiana działa od razu i trafia do dziennika.',
  ];

  PL['cta.copied'] = 'Skopiowano.';
  let lang = 'pl';
  const t = (k) => (lang === 'en' ? EN[k] : PL[k]) ?? PL[k];
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'pl';
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { const v = t(el.dataset.i18n); if (v != null) el.textContent = v; });
    $$('[data-i18n-html]').forEach((el) => { const v = t(el.dataset.i18nHtml); if (v != null) el.innerHTML = v; });
    $$('[data-i18n-alt]').forEach((el) => { el.alt = lang === 'en' ? EN[el.dataset.i18nAlt] : PL_ALT[el.dataset.i18nAlt]; });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.title = lang === 'en' ? 'PlanoraMed — stay booking system for maternity wards' : 'PlanoraMed — system rezerwacji pobytów dla oddziałów położniczych';
    try { localStorage.setItem('pm-lang', lang); } catch { /* bez pamięci w trybie prywatnym */ }
    showTour(cur, false);
  }

  // kontakt
  // FAQ: odpowiedź wysuwa się w dół i chowa w górę; otwarcie jednego pytania zamyka pozostałe
  const faqs = $$('.faq details');
  function faqSet(d, open) {
    const body = d.querySelector('p');
    d.dataset.state = open ? 'open' : 'closed';
    if (reduced) { d.open = open; return; }
    body.getAnimations().forEach((a) => a.cancel());
    if (open) {
      d.open = true;
      const h = body.scrollHeight;
      body.animate([{ height: '0px', paddingBottom: '0px', opacity: 0 }, { height: h + 'px', paddingBottom: '18px', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    } else {
      const h = body.scrollHeight;
      const a = body.animate([{ height: h + 'px', paddingBottom: '18px', opacity: 1 }, { height: '0px', paddingBottom: '0px', opacity: 0 }], { duration: 160, easing: 'cubic-bezier(.4, 0, .2, 1)' });
      a.onfinish = () => { if (d.dataset.state === 'closed') d.open = false; };
    }
  }
  faqs.forEach((d) => d.querySelector('summary').addEventListener('click', (e) => {
    e.preventDefault();
    const willOpen = d.dataset.state !== 'open';
    if (willOpen) faqs.forEach((o) => { if (o !== d && o.dataset.state === 'open') faqSet(o, false); });
    faqSet(d, willOpen);
  }));
  // przyciski kontaktu przewijają do sekcji z adresem (mailto bez programu pocztowego nic nie robi), tam „Kopiuj adres”
  const copied = $('[data-copied]');
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const v = b.dataset.copy || CONTACT_EMAIL;
    try { await navigator.clipboard.writeText(v); }
    catch { const r = document.createRange(); r.selectNodeContents($('.cta-in p.mail b')); const sel = getSelection(); sel.empty(); sel.addRange(r); document.execCommand('copy'); }
    copied.textContent = t('cta.copied');
  }));

  // pojawianie się sekcji przy przewijaniu (z lekkim opóźnieniem dla elementów w jednym rzędzie)
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.reveal').forEach((el) => {
    const sib = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    if (el.closest('.mods, .deps, .plans, .facts-in, .road, .checks')) el.style.setProperty('--d', Math.min(sib.indexOf(el), 6) * 80 + 'ms');
    io.observe(el);
  });
  // zabezpieczenie: po skoku (link w menu, odświeżenie w połowie strony) pokaż wszystko, co jest już nad dolną krawędzią ekranu
  let pending = false;
  const sweep = () => { pending = false; $$('.reveal:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) { el.classList.add('in'); io.unobserve(el); } }); };
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(sweep); } }, { passive: true });
  addEventListener('load', sweep);
  const road = $('.road');
  new IntersectionObserver((ents, o) => ents.forEach((e) => { if (e.isIntersecting) { road.classList.add('in'); o.disconnect(); } }), { threshold: .3 }).observe(road);

  // pokaz ekranów: zakładki, automatyczne przełączanie, pauza po najechaniu i po kliknięciu
  const tabs = $$('[data-tab]'), slides = $$('.slides img'), bar = $('.progress i'), cap = $('[data-tour-cap]'), title = $('[data-tour-title]');
  const MS = 6000; let cur = 0, timer = null, auto = !reduced, hover = false;
  function showTour(i, focus) {
    cur = i;
    tabs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    slides.forEach((s, j) => s.classList.toggle('on', j === i));
    if (slides[i].loading === 'lazy') slides[i].loading = 'eager';
    cap.textContent = lang === 'en' ? EN['cap' + i] : CAP_PL[i];
    title.textContent = 'planoramed / ' + (lang === 'en' ? TOUR_PATH_EN : TOUR_PATH)[i];
    if (focus) tabs[i].focus();
    restart();
  }
  function restart() {
    clearTimeout(timer); bar.classList.remove('run'); void bar.offsetWidth;
    if (!auto) return;
    bar.classList.add('run');
    const tick = () => { if (hover) { timer = setTimeout(tick, 300); return; } showTour((cur + 1) % slides.length); };
    timer = setTimeout(tick, MS);
  }
  document.documentElement.style.setProperty('--tour-ms', MS + 'ms');
  const stage = $('.tour-stage');
  stage.addEventListener('mouseenter', () => { hover = true; });
  stage.addEventListener('mouseleave', () => { hover = false; });
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => { auto = false; showTour(i); });
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); auto = false; showTour((i + d + tabs.length) % tabs.length, true); }
    });
  });
  // pokaz rusza dopiero, gdy sekcja jest na ekranie
  new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) restart(); else clearTimeout(timer); }), { threshold: .3 }).observe(stage);

  // nawigacja: cień po przewinięciu i podświetlenie bieżącej sekcji
  const nav = $('.nav');
  addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 8);
    // nad pierwszą sekcją z menu nic nie jest podświetlone
    if ($('#moduly').getBoundingClientRect().top > innerHeight / 2) navLinks.forEach((a) => a.classList.remove('on'));
  }, { passive: true });
  const navLinks = $$('.links a');
  const spy = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('#moduly, #bezpieczenstwo, #wdrozenie, #plan, #o-nas').forEach((s) => spy.observe(s));

  // powiększenie wycinka ekranu po kliknięciu; Esc, przycisk i kliknięcie w tło zamykają
  const lb = $(".lb"), lbImg = $(".lb img"), lbTitle = $("#lb-title");
  let lbFrom = null;
  $$(".shot").forEach((b) => b.addEventListener("click", () => {
    lbFrom = b;
    const m = b.closest(".mod"), title = (m.querySelector(".mod-k") || m.querySelector("h3")).textContent;
    lbTitle.textContent = title; lbImg.src = b.dataset.full; lbImg.alt = title;
    lb.showModal();
  }));
  $(".lb-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => { if (lbFrom) lbFrom.focus(); });

  // język: ?lang=en w adresie, potem zapamiętany wybór, potem język przeglądarki
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let start = new URLSearchParams(location.search).get('lang');
  if (!start) { try { start = localStorage.getItem('pm-lang'); } catch { start = null; } }
  if (!start) start = (navigator.language || 'pl').toLowerCase().startsWith('pl') ? 'pl' : 'en';
  setLang(start);
})();
