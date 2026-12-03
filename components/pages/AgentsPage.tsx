import React, { useEffect, useRef, useState } from 'react';
import { OFFER, money, price } from './agents/offer';

// Hero notifications: what the team finished while the agent was out. All example names.
// Real moments an agent gets back while the team works (candid photos, Pexels license). The hero cross-fades between them.
const LIFE = [
  ['/agents/life1.jpg', 'A couple laughing over dinner at home'],
  ['/agents/life2.jpg', 'A woman laughing with a friend over coffee'],
  ['/agents/life3.jpg', 'A dad helping his daughter learn to ride a bike'],
] as const;

// Each notification comes from the teammate who did the work.
const PINGS = [
  ['Ruby', 'Friday update sent to your sellers', 'The Garcias at 2231 NE Knott St'],
  ['Grace', 'Dana replied: "We\'re thinking about selling in the spring."', 'Past client since 2019. Ready for you to call her.'],
  ['Eli', 'New lead answered in 8 seconds', 'A buyer asking about your listing on Maple Ave'],
  ['Grace', 'The Parks left you a 5-star review', 'Their home closed two weeks ago'],
  ['Ravi', 'The inspection period ends Thursday', 'Your buyer and the title company were reminded'],
];

// The work the team takes off the agent's plate. Counts are an example week for one agent.
const JOBS = [
  ['Past-client check-ins', 'A note from you with a real reason to write: their closing anniversary, a sale on their street, a home a friend of theirs might like.', 18, 'past clients contacted', 'Grace'],
  ['Friday seller updates', 'Showings, what buyers said, what sold nearby and what happens next week, sent to every seller every Friday.', 6, 'sellers updated', 'Ruby'],
  ['New lead replies', 'Every inquiry answered in your voice within seconds, day or night, and ranked so you know who to call first.', 17, 'leads answered', 'Eli'],
  ['Open-house follow-up', 'Every visitor who signed in gets a note that evening, before another agent calls them.', 31, 'visitors followed up', 'Leah'],
  ['Listing launch', 'MLS remarks, flyer copy, social posts, an email to your list and a shot list for the photographer.', 4, 'listings launched', 'Clara'],
  ['Reviews and referrals', 'A review request and a referral ask, timed for the week your client is happiest.', 3, 'clients asked', 'Grace'],
  ['Listing appointment prep', 'Your comps written up in plain English, plus the questions the seller will likely ask and how to answer them.', 4, 'appointments prepared', 'Omar'],
  ['Showing-day notes', 'Notes on every home on the tour and how each one fits your buyer.', 12, 'homes with notes', 'Mei'],
  ['Contract deadlines', 'Every date on your calendar, with the lender, title and your client reminded before anything is due.', 41, 'dates tracked', 'Ravi'],
] as const;

// The 29 core specialists (David's final suite, 2026-11-30). Seven more are add-ons, named in the FAQ.
const DEPTS = [
  ['Your daily rhythm', 'Your Chief of Staff sends a 6 AM brief, builds your call list, sets Monday priorities and sends a Friday scorecard.',
    [['Runs your day and your 6 AM brief', 'Avery'], ['Writes your daily market report', 'Theo']]],
  ['New leads', 'Every inquiry is captured, cleaned up, sorted by your rules and ranked so you know who to call first.',
    [['Captures every new lead', 'Priya'], ['Sorts leads by your rules', 'Marcus'], ['Tells you who to call first', 'Jun'], ['Replies to every missed call', 'Rosa']]],
  ['Follow-up', 'First replies go out in seconds, and past clients, leads who stopped replying and open-house visitors all hear from you.',
    [['Answers new leads in seconds', 'Eli'], ['Builds your follow-up campaigns', 'Nadia'], ['Reconnects with leads who stopped replying', 'Sam'], ['Follows up with open-house visitors', 'Leah'], ['Checks in with past clients and asks for reviews', 'Grace']]],
  ['Listings and sellers', 'Everything from the listing appointment packet to the Friday seller update, with every number sourced.',
    [['Preps your listing appointments', 'Omar'], ['Sends Friday seller updates', 'Ruby'], ['Sums up showing feedback', 'Felix'], ['Tracks competing listings and comps', 'Imani'], ['Writes neighborhood briefs', 'Diego'], ['Writes MLS remarks and flyers', 'Clara'], ['Plans your open houses', 'Rafi']]],
  ['Buyers and deals', 'Matches for your buyers, offer comparisons, inspection notes, contract dates and a deal folder for every closing.',
    [['Matches new listings to your buyers', 'Mei'], ['Compares offers side by side', 'Owen'], ['Turns inspection reports into clear lists', 'Tess'], ['Tracks every contract date', 'Ravi'], ['Sets up a folder for every deal', 'Nora'], ["Flags what's due in the next 72 hours", 'Wes'], ['Books showings and vendor visits', 'Lena']]],
  ['Content', 'A short weekly interview with you becomes a month of posts, captions and video scripts in your voice.',
    [['Plans a month of content', 'Kai'], ['Writes your posts and video scripts', 'Zoe']]],
  ['Safeguards', 'Nobody on your do-not-contact list hears from your team, your CRM stays clean, and every ad and post is checked for your license number and brokerage name.',
    [['Protects your do-not-contact list', 'Hugo'], ['Keeps your CRM clean', 'Ada'], ['Checks every ad before it runs', 'Iris']]],
] as const;

// When each job stopped needing a look, in an example rollout.
const LEARN = [
  ['Contract deadlines', 2], ['Friday seller updates', 3], ['New lead replies', 3],
  ['Open-house follow-up', 4], ['Reviews and referrals', 5], ['Past-client check-ins', 7],
] as const;
const SAVED = ['Use the word "showing," never "tour"', "Don't contact the Lee family until after the holidays", 'Dana prefers a text over an email', 'Never mention a price drop in a text'];

const WEEKS = [
  ['Week one', 'Your past clients', 'We plug your team into your email, calendar and CRM, and show you how it writes to your past clients.'],
  ['Week two', 'Leads', 'See how new inquiries get answered within seconds, and how your team tells you which leads to call first.'],
  ['Week three', 'Listings', 'See your listing launch materials, Friday seller updates and listing appointment prep at work.'],
  ['Week four', 'Closings', 'See contract dates, review and referral asks, and your first Friday report on everything your team did.'],
];

const FAQ = [
  ["Will it sound like me?", "Yes, and it gets closer every week. On your first call, your team studies the emails and texts you've already sent: the words you use, how you open, how you sign off. We build your personal voice guide from your own best writing plus the two or three voices from our library of 457 that fit you. Every edit you make is saved, so a draft in week six already knows what you changed in week one. And every message runs through 144 checks for robot writing before you see it."],
  ["Will it send things without asking me?", "Only when you say so. Every job starts by bringing you its work to approve with one tap on your phone. As it learns your edits, you'll change less, and your Monday receipt shows how often you sent its drafts as written. When a job earns your trust, you can let that one run on its own and keep approving the rest. If you'd rather approve everything forever, that works too."],
  ["Are these real people?", "They're AI, trained the way you'd train a new hire if you could sit them down with the best in the business. Each of the 30 has one job, a written playbook for it, and rules it can't break, like never making up a fact and never contacting anyone on your do-not-contact list. Those playbooks come from our research into how the best negotiators, marketers and communicators work, from Robert Cialdini on influence to Daniel Kahneman on how people decide, plus 47 million words of the best writing we could find. Before a big plan reaches you, it gets checked by AI advisors built from the published thinking of real marketers, operators and sales leaders. Then your team learns your preferences from every edit you make. Behind them are three real people, Bri, David and Alstun, who set it up with you on live calls, watch it in the background and fix anything that breaks."],
  ["Do I need to be technical?", "Not at all. It's already built and tested. On your first call we connect your email, calendar and CRM with you, which takes about as long as signing in to each one. After that, everything happens in plain conversation: you text Avery what you need, and your team does the rest. The four live calls show you how to get the most out of it, and every call is recorded so you can rewatch any step."],
  ["Which CRM and email does it work with?", "Gmail, Outlook and Google Calendar connect directly in a couple of taps. CRMs like Follow Up Boss and KW Command connect on your first call, and if you use something else, we set it up with you in week one. If you don't have a CRM you love, we can set you up with one, including a texting number, that wakes your team the moment a new lead arrives."],
  ["What happens to my clients' information?", "It stays yours. Your team works inside your own email, calendar, CRM and AI plan, and your logins are kept in a secure vault that nobody can read back, including us. Nothing about your clients is shared with other members. Anyone on your do-not-contact list never hears from your team, and nothing goes out that breaks the rules you set."],
  ["What else will I pay for?", "Just your own AI plan, paid directly to the provider, so you own it and it's never marked up. Everything else is in your membership: your team of 30, the four setup calls, two live group calls a month, the Monday receipt, both promises, and every update and new tool we build for the jobs your team already does."],
  ["Can I add more specialists?", "Yes, and your team grows with you. At checkout you can add a Roleplay Coach to your team for unlimited listing appointment practice ($49 once), and right after you join you can add local search and AI visibility ($149 a month). Once your team is running, you can add specialists that take on new work: an expired-listings finder ($149 a month), an AI video version of you ($99 a month), advanced CRM workflows ($79 a month) and a lead router for teams ($149 a month per team)."],
  ["What if we're a team of agents?", "Every agent on your team gets their own AI team, in their own voice. Add the lead router, and each new lead goes to the right agent by your team's rules, with an alert if one sits unclaimed. Team pricing depends on how many agents you have, so text or email us and we'll send you a quote."],
];

// GoHighLevel only saves a phone given as +<country><number>. US numbers typed as 10 digits get +1.
const e164 = (raw: string) => {
  const d = raw.replace(/\D/g, '');
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith('1')) return `+${d}`;
  return d ? `+${d}` : '';
};

// Two steps, ClickFunnels-style: details first (they land in GoHighLevel, so anyone who stops at the card still
// gets a follow-up and the team is texted), then the order summary and the secure GoHighLevel checkout, prefilled.
// Teammate portrait: one studio style for all 30, tinted so each person keeps the same color everywhere they appear.
const TEAM_ORDER = ['avery','theo','priya','marcus','jun','rosa','eli','nadia','sam','leah','grace','omar','ruby','felix','imani','diego','clara','rafi','mei','owen','tess','ravi','nora','wes','lena','kai','zoe','hugo','ada','iris'];
const TINTS = ['#8FB0FF', '#8FE0BC', '#FFB59E', '#FFC93C'];
const Av: React.FC<{ n: string; s: number; lg?: boolean }> = ({ n, s, lg }) => {
  const k = n.toLowerCase();
  return (
    <span className={lg ? 'ag-av ag-av-lg' : 'ag-av'} style={{ width: s, height: s, background: TINTS[Math.max(0, TEAM_ORDER.indexOf(k)) % TINTS.length] }}>
      <img src={`/agents/team/${k}.jpg`} alt="" width={s} height={s} loading="lazy" />
    </span>
  );
};

const OrderForm: React.FC<{ bonusTotal: number }> = ({ bonusTotal }) => {
  const p = price();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '' });
  const [sending, setSending] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const next = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch(OFFER.formWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: f.first.trim(), last_name: f.last.trim(), phone: e164(f.phone), email: f.email.trim(),
          source: 'agents-page',
          // /agents?test=1 marks a test: the contact is tagged "test" and the team is not texted.
          ...(new URLSearchParams(window.location.search).has('test') ? { test: 'yes' } : {}),
        }),
      });
    } catch { /* ponytail: never block a buyer on the lead capture; the checkout saves the contact too */ }
    // ponytail: the GHL checkout (checkout.eighty5labs.com) takes the card, the $49 bump and the one-click add-on.
    window.location.assign(`${OFFER.checkout}?${new URLSearchParams({
      firstName: f.first.trim(), lastName: f.last.trim(), email: f.email.trim(), phone: e164(f.phone),
    })}`);
  };

  return (
    <div className="ag-order">
      <ol className="ag-steps" aria-label="Order steps">
        <li aria-current="step"><b>1</b> Your details</li>
        <li><b>2</b> Payment</li>
      </ol>
        <form className="ag-form" onSubmit={next}>
          <div className="ag-row2">
            <label>First name<input required autoComplete="given-name" value={f.first} onChange={set('first')} /></label>
            <label>Last name<input required autoComplete="family-name" value={f.last} onChange={set('last')} /></label>
          </div>
          <label>Mobile<input required type="tel" autoComplete="tel" inputMode="tel" value={f.phone} onChange={set('phone')} /></label>
          <label>Email<input required type="email" autoComplete="email" value={f.email} onChange={set('email')} /></label>
          <button className="ag-btn ag-buy ag-buy-ink ag-btn-wide" type="submit" disabled={sending}>
            {sending ? 'One moment…' : 'Lock in my founding price'}
          </button>
        </form>
      <div className="ag-promises">
        <p><span className="ag-seal-sm" aria-hidden="true">✓</span><span><b>Up-and-Running Promise.</b> Your team drafts in your voice by your fourth call, or you don't pay until it does.</span></p>
        <p><span className="ag-seal-sm" aria-hidden="true">✓</span><span><b>Time-Back Guarantee.</b> Use your team for 60 days. If it hasn't given you real time back, we'll refund every dollar you've paid.</span></p>
        <a className="ag-terms-link" href="/agents/promise">See the full terms</a>
      </div>
    </div>
  );
};

// Visuals: one request moving through the team, what feeds the team, and an example Monday receipt.
const FLOW: [string, string, string][] = [
  ['You', 'Text Avery: "Friday update for the Garcias. Mention the two showings."', 'Sent'],
  ['Avery', 'Hands it to Ruby, who writes your Friday seller updates.', 'Assigned'],
  ['Ruby', "Drafts it from this week's showing notes, in your voice.", 'Draft ready'],
  ['You', 'Approve it, or change a word. One tap.', 'Approved'],
  ['Avery', "Remembers your change, so next Friday's draft already has it.", 'Learned'],
];
const HUB = ['457 studied voices', '3,000+ live data sources', 'Trend research twice a week', 'Expert advisor panels', '144 writing checks', 'Fixes from our own businesses'];
const HUB_POS: [number, number][] = [[50, 6], [79, 24], [79, 76], [50, 94], [21, 76], [21, 24]];
const RECEIPT: [string, string, string][] = [
  ['New leads', '14 came in', '14 replies drafted'],
  ['Friday seller updates', '6 active sellers', '6 sent'],
  ['Past-client check-ins', '12 due', '12 sent'],
  ['Contract reminders', '5 dates coming up', '5 set'],
];
// "On your own" vs "with your membership", row by row. The log is real, dated changes to the shared system.
// Pros and cons, side by side (Bri's dad: red X vs green check, old way vs new). Costs match the value stack.
const WITHOUT: [string, string][] = [
  ['Hire a part-time assistant for lead follow-up', '$995 a month'],
  ['Pay a transaction coordinator', '$400 a file'],
  ['Pay a social media manager', '$500 a month'],
  ['Pay an editor to check your writing', '$97 a month'],
  ['Pay for group coaching', '$149 a month'],
  ['Manage five people, five logins and five invoices', ''],
  ['New leads wait until your showing ends', ''],
  ['Past clients hear from you when you finally remember', ''],
];
const WITH: string[] = [
  '30 specialists doing all of that work, every week',
  'New leads answered in seconds, nights and weekends included',
  'Every past client checked in on, in your voice',
  'One brief from Avery each morning. Approve from your phone',
  'Your team gets better with every edit you make',
  'Time-Back Guarantee: real time back in 60 days, or every dollar back',
];
// Hire-it-out vs your AI team: [role you'd hire, what it costs, what your team does]. Costs match the value stack.
const VS: [string, string, string][] = [
  ['Part-time assistant for lead follow-up', '$995 a month, during their working hours', 'Every lead answered in seconds, nights and weekends included'],
  ['Transaction coordinator', '$400 per file', 'Every contract date tracked and every deal folder kept, on every file'],
  ['Social media manager', '$500 a month', 'Listing launches, posts and video scripts in your voice'],
  ['Editor to check your writing', '$97 a month', '144 checks on every draft, automatically'],
  ['Group coaching', '$149 a month', 'Two live group calls a month'],
];
const LOG: [string, string][] = [
  ['Dec 2', 'New creators swapped into the trend research.'],
  ['Nov 30', 'Trend research now replaces any creator who goes quiet for four weeks.'],
  ['Nov 15', 'Every blog post now gets its own on-brand cover image.'],
  ['Oct 12', 'A writing check was re-tuned after testing it against 485 real writers, so it stops flagging normal English.'],
];

// Phones: a buy bar pinned to the bottom once the hero is gone, hidden while the order form is on screen.
const StickyBuy: React.FC = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('.ag-hero .ag-btn'), join = document.getElementById('join');
    if (!hero || !join || !('IntersectionObserver' in window)) return;
    const vis = new Map<Element, boolean>([[hero, true], [join, false]]);
    const io = new IntersectionObserver(es => {
      es.forEach(e => vis.set(e.target, e.isIntersecting));
      setShow(!vis.get(hero) && !vis.get(join));
    });
    io.observe(hero); io.observe(join);
    return () => io.disconnect();
  }, []);
  // Slides away while the reader scrolls down, comes back when they pause or scroll up.
  const [reading, setReading] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY, t: number | undefined;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY + 4) setReading(true); else if (y < lastY - 4) setReading(false);
      lastY = y;
      window.clearTimeout(t);
      t = window.setTimeout(() => setReading(false), 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.clearTimeout(t); };
  }, []);
  return (
    <div className={`ag-sticky${show && !reading ? ' on' : ''}`} aria-hidden={!show}>
      <span><b>{money(price().monthly)}/mo</b> founding price</span>
      <a className="ag-btn ag-buy ag-buy-sun ag-buy-sm" href="#join" tabIndex={show ? 0 : -1}>Get my AI team</a>
    </div>
  );
};

// A buy button between sections, for readers who are ready before the end of the page.
const InlineCTA: React.FC<{ label: string; dark?: boolean }> = ({ label, dark }) => (
  <div className={`ag-wrap ag-icta${dark ? ' ag-icta-dark' : ''}`}>
    <a className="ag-btn ag-buy" href="#join">{label}<span aria-hidden="true" className="ag-buy-arrow">→</span></a>
    <span>Founding price: {money(price().monthly)} a month, no setup fee, until {OFFER.foundingEnds}.</span>
  </div>
);

// Exit nudge, once per visit: the pop-up is the product working on the visitor (a lead leaving, caught by a follow-up).
// Desktop: the mouse leaves through the top of the window. Phones: a fast flick back up after reading a good way down.
const ExitNudge: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem('ag-exit')) return; } catch { /* private mode: may show again next visit */ }
    let armed = false;
    const arm = setTimeout(() => { armed = true; }, 8000);
    let lastY = window.scrollY, lastT = Date.now(), maxY = 0;
    const onOut = (e: MouseEvent) => { if (!e.relatedTarget && e.clientY <= 0) fire(); };
    const onScroll = () => {
      const y = window.scrollY, now = Date.now();
      maxY = Math.max(maxY, y);
      if ((lastY - y) / Math.max(1, now - lastT) > 2.5 && maxY > innerHeight * 3 && y > innerHeight) fire();
      lastY = y; lastT = now;
    };
    const stop = () => { document.removeEventListener('mouseout', onOut); window.removeEventListener('scroll', onScroll); };
    function fire() {
      if (!armed) return;
      const j = document.getElementById('join')?.getBoundingClientRect();
      if (j && j.top < innerHeight && j.bottom > 0) return; // never interrupt someone at the order form
      try { sessionStorage.setItem('ag-exit', '1'); } catch { /* fine */ }
      stop(); setOpen(true);
    }
    if (window.matchMedia('(pointer: coarse)').matches) window.addEventListener('scroll', onScroll, { passive: true });
    else document.addEventListener('mouseout', onOut);
    return () => { clearTimeout(arm); stop(); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setTyped(true), 1900);
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    return () => { clearTimeout(t); window.removeEventListener('keydown', k); };
  }, [open]);
  if (!open) return null;
  return (
    <div className="ag-exit" role="dialog" aria-modal="true" aria-labelledby="ag-exit-h" onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="ag-exit-card">
        <button type="button" className="ag-exit-x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <h2 id="ag-exit-h">Wait. You're doing the thing.</h2>
        <p>Someone shows interest, then leaves before anyone follows up. That's the exact moment your AI team is built for. Watch:</p>
        <div className="ag-exit-phone" aria-live="polite">
          <div className="ag-exit-from"><Av n="Avery" s={22} /><span>Avery · your Chief of Staff</span></div>
          {typed
            ? <p className="ag-exit-msg">Hi! Saw you were looking at the founding membership. Want me to hold the {money(price().monthly)} a month price for you? It goes up after {OFFER.foundingEnds}.</p>
            : <p className="ag-exit-typing" aria-label="Avery is typing"><i /><i /><i /></p>}
        </div>
        <a className="ag-btn ag-buy ag-btn-wide" href="#join" onClick={() => setOpen(false)}>Ha. Okay, hold my spot<span aria-hidden="true" className="ag-buy-arrow">→</span></a>
        <button type="button" className="ag-exit-no" onClick={() => setOpen(false)}>I'll risk it</button>
      </div>
    </div>
  );
};

export const AgentsPage: React.FC = () => {
  const p = price();
  const root = useRef<HTMLDivElement>(null);
  const [pings, setPings] = useState(1);
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setSlide(s => (s + 1) % LIFE.length), 5200);
    return () => clearInterval(t);
  }, []);
  const [sel, setSel] = useState(0);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const end = new Date(`${OFFER.foundingEnds}, ${now.getFullYear()}`);
    setDaysLeft(Math.round((end.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000));
  }, []);

  useEffect(() => {
    const t = setInterval(() => setPings(n => n + 1), 2600);
    return () => clearInterval(t);
  }, []);

  // Buy buttons scroll to the order form without putting #join in the address, so a copied or shared link opens at the top.
  // An old #join link also opens at the top (Bri, 2026-12-02).
  useEffect(() => {
    if (window.location.hash === '#join') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
      // Safari jumps to the anchor after load, so reset again once it has.
      const top = () => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      top(); requestAnimationFrame(top); setTimeout(top, 120); setTimeout(top, 450);
      window.addEventListener('load', () => setTimeout(top, 0), { once: true });
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href="#join"], a[href="/agents#join"]');
      if (!a || !window.location.pathname.startsWith('/agents')) return;
      const join = document.getElementById('join');
      if (!join) return;
      e.preventDefault();
      join.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Sections animate as they scroll into view. Without JS everything just shows.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    el.classList.add('ag-js');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -12% 0px' });
    el.querySelectorAll('.ag-reveal').forEach(n => io.observe(n));
    return () => io.disconnect();
  }, []);

  const shown = Array.from({ length: Math.min(pings, 3) }, (_, i) => {
    const n = pings - Math.min(pings, 3) + i;
    return { n, p: PINGS[n % PINGS.length] };
  });
  const total = JOBS.reduce((a, j) => a + j[2], 0);
  const lockValue = (OFFER.monthly.full - OFFER.monthly.founding) * 12;
  // Every number below is measured from the real asset (brain/systems/tone-library, ~/tone-corpus,
  // content-engine/scan_tells.py, radar-roster.csv, radar/*.json) on 2026-12-02. Re-measure before changing.
  type Bonus = { t: string; lead: string; v: number; per: 'one time' | 'a month'; stats?: [string, string][]; inside: string[] };
  const BONUS: Bonus[] = [
    { t: 'The Voice Vault', v: 2500, per: 'one time',
      lead: 'Most AI sounds like everyone else because it learned from everyone at once. Your team writes from a library of 457 writers, speakers and brands, each studied one at a time, and we use it to build a voice guide that sounds like you on your best day.',
      stats: [['457', 'voices studied, from Paul Arden to Oatly to Ramit Sethi'], ['47 million', 'words of their real writing and talks collected, in more than 33,000 pieces'],
        ['3,000+', 'hours just to read that material, about a year and a half of full-time work'], ['7.6 million', 'tokens of analysis written on what makes each voice land']],
      inside: ['For every voice, a breakdown of why it works: what the reader feels, what causes it, and what falls flat if you take that piece away.',
        'Twelve tones mapped, from warm to blunt to funny, in 217 separate studies.',
        "Your personal voice guide, built from your own best writing plus the two or three voices that fit you, pushed as far as you like. It's yours to keep."] },
    { t: 'The Robot-Writing Scrubber', v: 97, per: 'a month',
      lead: 'Every message your team writes is checked for the things that make writing sound like a robot, before you ever see it.',
      stats: [['144', 'words and phrases that give AI writing away'], ['12', 'checks on sentence shape and rhythm'],
        ['485', 'real writers it was tested against, so it flags robots and leaves normal English alone'], ['8,200', 'words of writing rules behind it']],
      inside: ['It catches the tells people notice without naming them: stacked short sentences, a payoff tacked on after a comma, filler like "truly" and "incredibly," and vague words where a specific one belongs.',
        'It compares every draft with 47 million words of studied writing and flags any phrase lifted from it, so what goes out is in your words.',
        'Hand Avery anything you wrote yourself, and it comes back without the robot phrases.',
        'The rules grow every time we catch something new, and your team gets each update.'] },
    { t: 'The Weekly Trend Report', v: 149, per: 'a month',
      lead: "Twice a week, your team studies what's outperforming online, most of it from outside real estate, and turns it into posts for you.",
      stats: [['44', 'standout creators tracked, from MrBeast to Studio McGee'], ['2x', "a post has to beat that creator's usual views by at least double to count"],
        ['2,300+', 'posts scanned since September'], ['15', "top posts transcribed every run, so the study covers what's said out loud, not only the caption"]],
      inside: ['Each report explains why each post worked and how the same format fits a real estate agent.',
        'Creators who go quiet for four weeks are swapped for new names rising on trending feeds, so the list changes as trends do.',
        'Your team drafts your posts from it in your voice, ready for you to approve.'] },
    { t: 'The Listing Appointment Playbook', v: 259, per: 'one time',
      lead: 'Walk into every listing appointment knowing what the seller is worried about underneath and how the best negotiators answer it.',
      inside: ['For each objection, from "Another agent will list it higher" to "We\'ll wait until spring," the worry underneath it and what the seller needs to hear.',
        'The psychology behind each one, drawn from our studies of Robert Cialdini on influence, Daniel Kahneman on how people decide and Dale Carnegie on winning people over.',
        'Before every appointment, your team tailors it to that house, that street and your comps.',
        'After each appointment, you tell your team how it went, and the playbook learns which answers win listings.'] },
    { t: 'A free spot for your assistant', v: OFFER.setup.full, per: 'one time',
      lead: 'The person who already helps you learns the whole system alongside you.',
      inside: ['Your assistant or a teammate joins all four live setup calls with you.', 'They get the recordings too, so they can go back to any step.'] },
  ];
  // First-year value: one-time prices once, monthly prices for 12 months.
  const bonusTotal = BONUS.reduce((a, b) => a + (b.per === 'a month' ? b.v * 12 : b.v), 0);
  // The core work, valued at what it costs to hire it done for a year.
  const STACK: [string, number | string][] = [
    ['Lead follow-up, past-client care and reactivation, the work of a part-time assistant', 11940],
    ['Contract dates, deal folders and transaction updates for 12 closings', 4800],
    ['Listing launches, social posts and video scripts', 6000],
    ['Four weeks of live, guided setup', OFFER.setup.full],
    ['Live group coaching, twice a month, all year', 1788],
    ['Every new specialist and tool we build', 'Included'],
  ];
  const stackTotal = STACK.reduce((a, [, v]) => a + (typeof v === 'number' ? v : 0), 0) + bonusTotal;
  let mate = 0; // runs across all 30 team pills so their colors and shapes vary

  return (
    <div className="ag" ref={root}>
      <link rel="stylesheet" precedence="default"
        href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&family=Big+Shoulders+Display:wght@800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=JetBrains+Mono:wght@500&family=Instrument+Serif:ital@1&display=swap" />
      <style>{CSS}</style>

      <header className="ag-top ag-pad">
        <a className="ag-mark" href="/">eighty5labs</a>
        <a className="ag-top-cta ag-buy ag-buy-sun ag-buy-sm" href="#join">Get my AI team</a>
      </header>

      {/* HERO */}
      <section className="ag-hero ag-pad">
        <div className="ag-wrap ag-hero-g">
          <p className="ag-for">For real estate agents and their teams</p>
          <h1 className="ag-h1 ag-hero-h">Keep your past clients close, even when your calendar is full.</h1>
          <div className="ag-hero-copy">
            <p className="ag-lede">
              Your clients want their agent face to face. Your AI team handles the rest: answering new leads in seconds, tracking every
              contract date, keeping deal paperwork complete, researching your market and checking in with past clients. Nothing
              slips while you're at a showing, at dinner or asleep.
            </p>
            <a className="ag-btn ag-buy ag-buy-sun" href="#join">Put my AI team to work<span aria-hidden="true" className="ag-buy-arrow">→</span></a>
            <p className="ag-price-line">{money(p.monthly)} a month for founding agents. No setup fee.</p>
          </div>
          <figure className="ag-photo">
            {LIFE.map(([src, alt], i) => (
              <img key={src} src={src} alt={alt} width={1400} height={933} className={i === slide ? 'on' : ''}
                loading={i === 0 ? 'eager' : 'lazy'} />
            ))}
            <span className="ag-count">A sample of what your team does</span>
            <div className="ag-pings" aria-live="polite">
              {shown.map(({ n, p: [i, t, s] }) => (
                <div className="ag-ping" key={n}><Av n={i} s={34} /><span>{t}<small>{i} · {s}</small></span></div>
              ))}
            </div>
          </figure>
        </div>
              </section>

      {/* THE WORK */}
      <section className="ag-work ag-pad" id="work">
        <div className="ag-wrap ag-work-g">
          <div>
            <h2 className="ag-h2 ag-shout">Top teams have people for all of this. Now you do too.</h2>
            <p className="ag-lede">
              The agents who get referred for twenty years write to every past client with a real reason and update every seller
              every Friday. Most agents can't get to all of it between showings, offers and closings. Your team does this work every
              week, in your voice. Tap any job to see exactly what it does.
            </p>
            <div className="ag-tiles">
              {JOBS.map((j, i) => (
                <button key={j[0]} type="button" className="ag-tile" aria-pressed={i === sel} onClick={() => setSel(i)}>{j[0]}</button>
              ))}
            </div>
          </div>
          <aside className="ag-receipt">
            <h3>Off your plate this week</h3>
            <ul>
              {JOBS.map((j, i) => (
                <li key={j[0]} className={i === sel ? 'on' : ''}>
                  <span className="ag-rj"><Av n={j[4]} s={26} /><span>{j[0]}{i === sel && <small>{j[1]} {j[4]} handles this.</small>}</span></span>
                  <span className="n">{j[2]}<i>{j[3]}</i></span>
                </li>
              ))}
            </ul>
            <div className="ag-tot"><span>Tasks done for you</span><span>{total}</span></div>
            <p className="ag-tiny">Example week for one agent.</p>
          </aside>
        </div>
      </section>

      {/* WITHOUT US VS WITH US */}
      <section className="ag-pc ag-pad">
        <div className="ag-wrap">
          <h2 className="ag-h2">What doing it all yourself costs you.</h2>
          <div className="ag-pc-g">
            <div className="ag-pc-card ag-pc-no">
              <h3><i aria-hidden="true">✗</i>Without your AI team</h3>
              <ul>{WITHOUT.map(([w, c]) => <li key={w}><i aria-hidden="true">✗</i><span>{w}</span>{c && <b>{c}</b>}</li>)}</ul>
              <p className="ag-pc-tot"><b>$2,141+</b> a month, and you're still the one managing it all.</p>
            </div>
            <div className="ag-pc-card ag-pc-yes">
              <h3><i aria-hidden="true">✓</i>With your AI team</h3>
              <ul>{WITH.map(w => <li key={w}><i aria-hidden="true">✓</i><span>{w}</span></li>)}</ul>
              <p className="ag-pc-tot"><b>{money(price().monthly)}</b> a month. No setup fee.</p>
            </div>
          </div>
          <p className="ag-pc-keep">You keep <b>$1,644+</b> every month.</p>
        </div>
        <InlineCTA label="Keep my $1,644+" />
      </section>

      {/* SEE IT WORK */}
      <section className="ag-bonus ag-pad">
        <div className="ag-wrap">
          <h2 className="ag-h2">Ask most AI to write to a past client, and you get this.</h2>
          <div className="ag-compare ag-reveal">
            <div className="ag-msg ag-msg-ai">
              <p className="ag-msg-k">What most AI writes</p>
              <p>"Hi Dana! I hope this message finds you well. As we navigate today's ever-changing market, I wanted to reach out and touch base. Don't hesitate to reach out with any questions!"</p>
            </div>
            <div className="ag-msg ag-msg-you">
              <p className="ag-msg-k ag-msg-by"><Av n="Grace" s={30} />What Grace, your past-client teammate, writes</p>
              <p>"Hi Dana, it's been three years this week since you and Chris got the keys to your house. Did the maple tree in your front yard ever recover after last winter's ice storm? If you're ever curious what your home is worth now, I'd be happy to put together a free market report for you."</p>
            </div>
          </div>
          <p className="ag-lede ag-why">Grace found the closing date in your CRM and the ice storm in an email Dana sent you last February. She writes past-client notes and nothing else, she remembers every word you change, and she shows you each note before it goes.</p>
        </div>
      </section>

      {/* THE TEAM */}
      <section className="ag-roster ag-pad">
        <div className="ag-wrap">
          <h2 className="ag-h2">Meet your team: <span className="ag-num ag-num-line">{DEPTS.reduce((n, d) => n + d[2].length, 0)} specialists.</span></h2>
          <p className="ag-lede">
            Avery, your Chief of Staff, is the only one you talk to. Tell Avery what you need and the right specialist prepares it.
            You approve it or make an edit, and Avery saves that preference for next time. One brief instead of a dozen apps.
          </p>
          <figure className="ag-flow">
            <figcaption className="ag-flow-k">How one request moves through your team</figcaption>
            <ol>
              {FLOW.map(([who, txt, chip], i) => (
                <li key={i} className="ag-reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="ag-flow-who">{who === 'You' ? <span className="ag-you">You</span> : <Av n={who} s={34} />}<b>{who}</b></span>
                  <p>{txt}</p>
                  <span className={`ag-chip ag-chip-${i}`}>{chip}</span>
                </li>
              ))}
            </ol>
          </figure>
          <div className="ag-depts">
            {DEPTS.map(([name, line, people]) => (
              <div className="ag-dept ag-reveal" key={name}>
                <h3>{name}</h3>
                <p>{line}</p>
                {name === 'Your daily rhythm' && (
                  <div className="ag-chief">
                    <Av n="Avery" s={112} lg />
                    <p><b>Meet Avery, your Chief of Staff.</b> Every other teammate reports to Avery, so you get one brief, one list and one place to say yes.</p>
                  </div>
                )}
                <p className="ag-mates-k">{`The ${people.length} AI teammates who handle this`}</p>
                <ul>{people.map(([task, name]) => {
                  const k = mate++;
                  return (
                    <li key={task} className={`ag-mate c${k % 5} s${k % 3}`}>
                      <Av n={name} s={40} />
                      <span><b>{task}</b><small>{name}</small></span>
                    </li>
                  );
                })}</ul>
              </div>
            ))}
          </div>
        </div>
        <InlineCTA label="Hire my 30 specialists" />
      </section>

      {/* IT LEARNS */}
      <section className="ag-learn ag-pad">
        <div className="ag-wrap ag-learn-g">
          <div>
            <h2 className="ag-h2">Every edit you make teaches your team.</h2>
            <p className="ag-lede">
              At first you look over what it writes. It remembers every change you make, from a word you never use to a
              client who needs a little space this year. You check less each week. When you trust a job, you can let it run on its own, or keep approving everything. Your call.
            </p>
            <ul className="ag-saved" aria-label="Things it remembered">
              {SAVED.map(s => <li key={s}><Av n="Avery" s={26} /><span><b>Avery saved</b> {s}</span></li>)}
            </ul>
          </div>
          <div className="ag-meter ag-reveal" aria-label="Example: the week each job started running on its own">
            <div className="ag-meter-head"><span>Job</span><span>Week you let it run on its own</span></div>
            {LEARN.map(([job, wk], i) => (
              <div className="ag-mrow" key={job}>
                <span>{job}</span>
                <span className="ag-bar">
                  <i style={{ width: `${(wk / 8) * 100}%`, transitionDelay: `${i * 120}ms` }}>{wk} weeks</i>
                </span>
              </div>
            ))}
            <p className="ag-tiny">Example. Yellow: weeks you review. Green: you let it run.</p>
          </div>
        </div>
      </section>

      {/* WHAT THE MEMBERSHIP PLUGS YOU INTO */}
      <section className="ag-hood ag-pad">
        <div className="ag-wrap">
          <div className="ag-hood-top">
            <div>
              <p className="ag-kicker">What your membership plugs you into</p>
              <h2 className="ag-h2">Everyone has AI now. Your team gets the judgment behind it.</h2>
              <p className="ag-lede ag-hood-lede">
                Your team is wired into everything we research, test and fix while running our own businesses. When we find a better
                way to do a job, every member's team gets it that week. That connection is what your membership pays for, and it gets
                better the longer you're in.
              </p>
            </div>
            <figure className="ag-hub" aria-label="What your team plugs into">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {HUB_POS.map(([x, y]) => <line key={`${x}-${y}`} x1={x} y1={y} x2={50} y2={50} />)}
              </svg>
              <div className="ag-hub-core"><Av n="Avery" s={52} /><b>Your AI team</b></div>
              {HUB.map((h, i) => <span key={h} className="ag-hub-n" style={{ left: `${HUB_POS[i][0]}%`, top: `${HUB_POS[i][1]}%` }}>{h}</span>)}
            </figure>
          </div>
          <div className="ag-hood-g">
            <aside className="ag-log">
              <p className="ag-log-k">Recent upgrades to the system your team runs on</p>
              <ol>{LOG.map(([d, x]) => <li key={d}><time>{d}</time><span>{x}</span></li>)}</ol>
            </aside>
          </div>
        </div>
        <InlineCTA label="Plug my business in" />
      </section>

      {/* BONUSES */}
      <section className="ag-bonus ag-pad">
        <div className="ag-wrap">
          <h2 className="ag-h2">Founding members also get {BONUS.length === 5 ? 'five' : BONUS.length} bonuses</h2>
          <ol className="ag-bgrid">
            {BONUS.map(({ t, lead, v, per, stats, inside }, i) => (
              <li key={t} className={`ag-bcard ag-reveal${stats ? ' ag-bcard-big' : ''}`} style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="ag-bnum">Bonus {i + 1}</span>
                <h3>{t}</h3>
                <p className="ag-blead">{lead}</p>
                {stats && (
                  <dl className="ag-bstats">
                    {stats.map(([n, l]) => <div key={n}><dt>{n}</dt><dd>{l}</dd></div>)}
                  </dl>
                )}
                <ul className="ag-binside">{inside.map(x => <li key={x}>{x}</li>)}</ul>
                <span className="ag-bval">Worth {per === 'a month' ? `${money(v * 12)} a year` : money(v)}</span>
              </li>
            ))}
          </ol>
          <div className="ag-vstack">
            <div><span className="ag-vk">Total value of all five bonuses</span><s className="ag-vbig ag-vwas">{money(bonusTotal)}</s></div>
            <span className="ag-varrow" aria-hidden="true">→</span>
            <div><span className="ag-vk">Your price as a founding member</span><b className="ag-vbig">$0</b></div>
            <p className="ag-vsave"><span>You save {money(bonusTotal)}</span> in your first year. Every bonus is included with your {money(p.monthly)} a month membership.</p>
          </div>
        </div>
        <InlineCTA label={`Claim my ${money(bonusTotal)} in bonuses`} dark />
      </section>

      {/* FOUR WEEKS */}
      <section className="ag-weeks ag-pad">
        <div className="ag-wrap">
          <h2 className="ag-h2">It's already built. Four live calls show you how to use it.</h2>
          <p className="ag-lede">Start with your past clients. On the first call, we connect your email, calendar and CRM, and you read Avery's first drafts together. You approve or edit each one. The next three calls add leads, listings and closings, one at a time. Bring your assistant at no extra charge, and every session is recorded.</p>
          <ol className="ag-wgrid">
            {WEEKS.map(([k, t, b]) => (
              <li key={k} className="ag-reveal"><span>{k}</span><h3>{t}</h3><p>{b}</p></li>
            ))}
          </ol>
          <p className="ag-after">After week four, our own agents keep working in the background with yours. They check that everything runs properly and add new tools and jobs as we build them. You also get two live group calls a month and a receipt every Monday showing what came in and what got done.</p>
          <figure className="ag-receipt2">
            <div className="ag-r2-h"><b>Your Monday receipt</b><span>Example</span></div>
            <ul>{RECEIPT.map(([job, inn, done]) => <li key={job}><span>{job}</span><span>{inn}</span><b>✓ {done}</b></li>)}</ul>
            <p className="ag-r2-rate"><b>Drafts you sent as written:</b> 8 in 10 <small>up from 3 in 10 in week one</small></p>
            <div className="ag-r2-bar" aria-hidden="true"><i /></div>
            <p className="ag-r2-est">Estimated time saved this week: about 7 hours. This is an estimate based on the tasks done and the minutes each usually takes.</p>
          </figure>
        </div>
      </section>

      {/* YOUR GUIDES */}
      <section className="ag-guides ag-pad">
        <div className="ag-wrap ag-guides-wrap">
          <div>
          <h2 className="ag-h2">Your guides: the real people behind your AI team.</h2>
          <p className="ag-lede">
            Two of us have worked beside real estate agents for more than 30 years as mortgage loan officers. We know your week
            because we're on the other end of it: the Friday seller calls, the Sunday open houses, the past clients you meant to call.
            Then we built AI teams for our own businesses first. Our mortgage team's AI answers borrowers day and night, and Rinse It Off,
            the exterior cleaning company Bri and Alstun co-own, books jobs through its own AI receptionist. Everything we set up for you, we use
            ourselves. One of us is on every live call.
          </p>
          </div>
          <div className="ag-guides-g">
            <figure className="ag-guide">
              <img src="/agents/bri-lg.jpg" alt="Bri Lindley" width={800} height={800} loading="lazy" />
              <figcaption>
                <b>Bri Lindley</b>
                <span>Co-founder. Mortgage loan officer for 11 years, after nine years as a product manager building medical devices. She designs and builds every system eighty5labs runs.</span>
              </figcaption>
            </figure>
            <figure className="ag-guide">
              <img src="/agents/david-lg.jpg" alt="David Chandler" width={800} height={800} loading="lazy" />
              <figcaption>
                <b>David Chandler</b>
                <span>Co-founder. More than 20 years as a mortgage loan officer, working with agents on jumbo, new construction and self-employed buyers. He leads strategy and client relationships.</span>
              </figcaption>
            </figure>
            <figure className="ag-guide">
              <img src="/agents/alstun-lg.jpg" alt="Alstun Thurman" width={800} height={800} loading="lazy" />
              <figcaption>
                <b>Alstun Thurman</b>
                <span>Operations. Alstun co-owns Rinse It Off, an exterior cleaning company in the Portland area, and runs its field operations: the crews, the schedule and every job on the calendar. Here he handles the details behind everything we build, from setup to the connections that keep your team running. If a detail matters, he's already on it, and he's who you'll hear from most while your team gets set up.</span>
              </figcaption>
            </figure>
            <figure className="ag-guide">
              <img src="/agents/kirstan-lg.jpg" alt="Kirstan Rogers" width={800} height={800} loading="lazy" />
              <figcaption>
                <b>Kirstan Rogers</b>
                <span>Founding agent advisor. Kirstan has sold homes in East Portland and East County for 25 years and leads the Rog3rs Realty Team at Keller Williams Realty Portland Central, with more than 500 homes sold and 1,000+ happy clients. She's a graduate of Leadership Gresham, the Gresham Area Chamber of Commerce's leadership academy, and spent nine years in commercial leasing before real estate. Every specialist on your team has been put through her real business first. She pushes each one hard, finds the flaws and anything that wastes a busy agent's time, and we fix them before anything reaches you.</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <InlineCTA label="Get my time back" dark />
      </section>

      {/* EVERYTHING YOU GET */}
      <section className="ag-work ag-pad">
        <div className="ag-wrap ag-stack-g">
          <div>
            <h2 className="ag-h2 ag-shout">Everything you get.</h2>
            <p className="ag-lede">This is the work most agents would need to hire three people and a coach to get done. Your team does it every week, and it gets better at it every month.</p>
          </div>
          <aside className="ag-receipt">
            <h3>Your first year</h3>
            <ul>
              {STACK.map(([item, v]) => (
                <li key={item}><span>{item}</span><span className="n">{typeof v === 'number' ? money(v) : v}</span></li>
              ))}
              <li><span>Five founding bonuses</span><span className="n">{money(bonusTotal)}</span></li>
            </ul>
            <div className="ag-tot"><span>Total value</span><span><s>{money(stackTotal)}</s></span></div>
            <div className="ag-tot ag-tot-you"><span>Your founding price</span><span>{money(p.monthly)}/mo</span></div>
          </aside>
        </div>
      </section>

      {/* FOUNDING PRICE, LOCKED */}
      {p.founding && (
        <section className="ag-lock ag-pad">
          <div className="ag-wrap">
            <p className="ag-lock-k">Founding members only · ends {OFFER.foundingEnds}{daysLeft === 0 ? ' · last day' : daysLeft !== null && daysLeft > 0 ? ` · ${daysLeft} day${daysLeft === 1 ? '' : 's'} left` : ''}</p>
            <h2 className="ag-lock-h">Lock in your price for as long as you stay.</h2>
            <div className="ag-lock-g">
              <div className="ag-tag ag-tag-now ag-reveal">
                <span className="ag-tag-k">Join by {OFFER.foundingEnds}</span>
                <span className="ag-tag-big">{money(OFFER.monthly.founding)}<small>/month</small></span>
                <span>{money(OFFER.setup.founding)} setup fee</span>
                <span className="ag-stamp" aria-hidden="true">Locked</span>
              </div>
              <div className="ag-tag ag-tag-later ag-reveal">
                <span className="ag-tag-k">Join after {OFFER.foundingEnds}</span>
                <span className="ag-tag-big"><s>{money(OFFER.monthly.full)}</s><small>/month</small></span>
                <span><s>{money(OFFER.setup.full)}</s> setup fee</span>
              </div>
            </div>
            <p className="ag-lock-save">
              Founding members keep {money(lockValue)} a year, every year they stay, and skip the {money(OFFER.setup.full)} setup fee.
              Your price never goes up, even as we add new specialists and tools.
            </p>
            <a className="ag-btn ag-buy ag-buy-sun" href="#join">Lock in my {money(OFFER.monthly.founding)} price<span aria-hidden="true" className="ag-buy-arrow">→</span></a>
          </div>
        </section>
      )}

      {/* PRICE + ORDER */}
      <section className="ag-seat ag-pad" id="join">
        <div className="ag-wrap ag-seat-g">
          <div className="ag-pricecard">
            <h2 className="ag-h2 ag-shout">Founding membership</h2>
            <p className="ag-big">{money(p.monthly)}<small> a month</small></p>
            {p.founding && <p className="ag-was">After {OFFER.foundingEnds}: <s>{money(OFFER.monthly.full)} a month</s></p>}
            <p className="ag-big ag-big-2">$0<small> setup fee</small></p>
            {p.founding && <p className="ag-was">After {OFFER.foundingEnds}: <s>{money(OFFER.setup.full)}</s></p>}
            <ul className="ag-incl-list">
              <li>Your whole AI team, working every week in your voice</li>
              <li>Four weeks of live, guided setup</li>
              <li>Founding bonuses worth {money(bonusTotal)} in your first year</li>
              <li>Two live group calls a month and every new tool we build</li>
              <li>Your founding price, locked for as long as you stay: {money(lockValue)} a year you keep</li>
            </ul>
            <p className="ag-note">Your only other cost is your own AI subscription, which you pay for directly and own.</p>
          </div>
          <div>
            <h2 className="ag-h2">Get your team</h2>
            <p className="ag-lede">Founding pricing ends {OFFER.foundingEnds}. Pay today, and one of us texts you within one business day with your first call time.</p>
            <OrderForm bonusTotal={bonusTotal} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ag-faq ag-pad">
        <div className="ag-wrap">
          <div className="ag-faq-g">
            <h2 className="ag-h2">Questions agents ask</h2>
            <div>
              {FAQ.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSE */}
      <section className="ag-close ag-pad">
        <div className="ag-wrap">
          <h2 className="ag-h1">Your past clients are going to hear from an agent this year. Make sure it's you.</h2>
          <a className="ag-btn ag-buy ag-buy-sun" href="#join">Make sure it's me<span aria-hidden="true" className="ag-buy-arrow">→</span></a>
        </div>
      </section>

      <footer className="ag-foot ag-pad">
        <div className="ag-wrap"><a href="/">eighty5labs</a> · Portland, Oregon<span className="ag-credit">Photos by Anna Shvets, Jonathan Borba and Pavel Danilyuk on Pexels.</span></div>
      </footer>
      <StickyBuy />
      <ExitNudge />
    </div>
  );
};

// One offer right after payment (ClickFunnels' post-purchase step). The buyer's details come from the order form.
// The add-on is offered one-click inside the GHL checkout; this only confirms it when they took it.
const Upsell: React.FC = () => {
  const [added, setAdded] = useState(false);
  useEffect(() => { setAdded(new URLSearchParams(window.location.search).get('added') === 'local-search'); }, []);
  return added ? <p className="ag-upsell-done">{OFFER.upsell.name} is added to your team.</p> : null;
};

// Terms of the Up-and-Running Promise, linked from the order section.
export const AgentsPromisePage: React.FC = () => (
  <div className="ag">
    <link rel="stylesheet" precedence="default"
      href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&family=Big+Shoulders+Display:wght@800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&display=swap" />
    <style>{CSS}</style>
    <header className="ag-top ag-pad"><a className="ag-mark" href="/agents">eighty5labs</a><a className="ag-top-cta ag-buy ag-buy-sun ag-buy-sm" href="/agents#join">Get my AI team</a></header>
    <section className="ag-terms ag-pad">
      <div className="ag-wrap">
        <h1 className="ag-h2">The Up-and-Running Promise</h1>
        <p className="ag-lede">By the end of your fourth live call, your team will be drafting your past-client check-ins, Friday seller updates and new-lead replies in your voice. If it isn't, we keep working with you one-on-one at no charge, and you don't pay another month until it is.</p>
        <h2>What you do</h2>
        <p>Your team learns from you, so the promise covers members who take part in the setup:</p>
        <ol>
          <li>Join all four live calls, or watch each recording within 7 days of the call.</li>
          <li>Connect your email, calendar and CRM during week one.</li>
          <li>Share at least 10 emails or texts you've written to clients, so your team can learn how you write.</li>
          <li>Review and edit your team's drafts at least twice a week during the four weeks.</li>
        </ol>
        <h2>How to use it</h2>
        <p>Within 14 days of your fourth call, text or email us and tell us which of the three jobs isn't drafting in your voice yet. We'll book one-on-one sessions with you and work on it until it is. Your monthly payments pause from the day you tell us until it's working.</p>
        <h2>What "in your voice" means</h2>
        <p>Drafts that use your words and the changes you've saved, ready for you to approve or adjust. Your team keeps getting better with every edit you make, so early drafts improving over time is part of how it works.</p>
        <h1 className="ag-h2" style={{ marginTop: 48 }}>The Time-Back Guarantee</h1>
        <p className="ag-lede">You're buying this to get hours of your week back. Use your team for your first 60 days. If you don't feel it's given you real time back, tell us by text or email and we'll refund every dollar you've paid. You don't have to prove anything or fill out a form, and you keep the personal voice guide we built for you either way.</p>
        <h2>How to use it</h2>
        <p>Text or email us within 60 days of your first payment. We refund every payment you've made to the card you used, within 5 business days. We'd love one sentence on what didn't work so we can fix it for the next agent, but it isn't required.</p>
        <p className="ag-tiny">Questions about the promise or the guarantee? Ask on your first call, or text us.</p>
        <a className="ag-btn ag-buy" href="/agents#join">Back to get your team<span aria-hidden="true" className="ag-buy-arrow">→</span></a>
      </div>
    </section>
  </div>
);

// Where the GoHighLevel checkout sends a buyer after they pay (payment link redirect).
export const AgentsWelcomePage: React.FC = () => (
  <div className="ag">
    <link rel="stylesheet" precedence="default"
      href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&family=Big+Shoulders+Display:wght@800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&display=swap" />
    <style>{CSS}</style>
    <header className="ag-top ag-pad"><a className="ag-mark" href="/">eighty5labs</a></header>
    <section className="ag-hero ag-pad ag-welcome">
      <div className="ag-wrap">
        <h1 className="ag-h1">You're in. Welcome to your team.</h1>
        <p className="ag-lede">Your payment went through, and a receipt is on its way to your email. Here's what happens next.</p>
        <Upsell />
        <div className="ag-avery-hi">
          <Av n="Avery" s={72} lg />
          <p><b>Avery, your Chief of Staff, is getting your team ready.</b> After your first call, your 6 AM brief starts arriving every morning.</p>
        </div>
        <ol className="ag-next" id="next">
          <li><b>Within one business day,</b> one of us will text you to set the time for your first live call.</li>
          <li><b>On that first call,</b> we plug your team into your email, calendar and CRM, and you'll see it write to your past clients.</li>
          <li><b>Over the next three weeks,</b> we add your leads, listings and closings, one call at a time, and every call is recorded.</li>
        </ol>
        <p className="ag-faces">
          <img src="/agents/bri.jpg" alt="Bri Lindley" width={36} height={36} />
          <img src="/agents/david.jpg" alt="David Chandler" width={36} height={36} />
          <span>We're glad you're here. Bri and David</span>
        </p>
      </div>
    </section>
  </div>
);

export default AgentsPage;

const CSS = `
.ag{--red:#D52C26;--ox:#5A0F0C;--sun:#FFC93C;--cream:#FFF6EF;--ink:#160A08;--cob:#2D5BFF;--tom:#F2542D;--grn:#1B9C64;
  background:var(--cream);color:var(--ink);font:17px/1.55 "DM Sans",system-ui,sans-serif;overflow-x:clip}
.ag *{box-sizing:border-box;min-width:0}
.ag-pad{padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}
.ag-wrap{max-width:1240px;margin:0 auto}
:where(.ag) :where(h1,h2,h3,p,ul,ol){margin:0}
.ag-h1{font:700 clamp(46px,7vw,96px)/.98 "Familjen Grotesk",sans-serif;letter-spacing:-.03em}
.ag-h2{font:700 clamp(32px,4.2vw,56px)/1.02 "Familjen Grotesk",sans-serif;letter-spacing:-.02em}
.ag-shout{font:900 clamp(46px,6.6vw,96px)/.9 "Big Shoulders Display",sans-serif;text-transform:uppercase;letter-spacing:-.005em}
.ag-lede{font-size:clamp(18px,1.6vw,21px);max-width:34em;margin-top:18px}
.ag-tiny{font-size:13px;opacity:.75;margin-top:12px}
.ag-btn{display:inline-block;font:700 17px "DM Sans";padding:16px 28px;border-radius:999px;text-decoration:none;border:0;cursor:pointer}
.ag-btn-sun{background:var(--sun);color:var(--ink);margin-top:26px}
.ag-btn-ink{background:var(--ink);color:var(--sun)}
.ag-btn:focus-visible,.ag-tile:focus-visible,.ag summary:focus-visible{outline:3px solid var(--cob);outline-offset:3px}

.ag-top{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;background:var(--red);color:var(--cream);padding-block:12px}
.ag-mark{font:700 20px "Familjen Grotesk";color:inherit;text-decoration:none}
.ag-top-cta{color:var(--ink);background:var(--sun);text-decoration:none;font-weight:700;font-size:15px;padding:9px 16px;border-radius:999px}

.ag-hero{background:var(--red);color:var(--cream);padding-block:clamp(24px,5vw,72px) 28px}
.ag-hero-g{display:grid;gap:18px clamp(28px,4vw,56px);grid-template-areas:"e" "h" "p" "c"}
.ag-hero-h{grid-area:h}.ag-hero-copy{grid-area:c}.ag-hero-g .ag-photo{grid-area:p}
@media(max-width:899px){.ag-hero .ag-h1{font-size:clamp(36px,9.6vw,56px)}.ag-hero .ag-photo{aspect-ratio:16/10}.ag-hero-copy{display:flex;flex-direction:column;align-items:flex-start}.ag-hero-copy .ag-lede{order:3;margin-top:18px}.ag-hero-copy .ag-btn{margin-top:0}.ag-hero-copy .ag-price-line{margin-top:10px}.ag-ping:nth-child(n+2),.ag-count{display:none}.ag-hero .ag-pings{left:10px;right:10px;bottom:10px}.ag-hero .ag-ping{padding:8px 12px;font-size:14px;line-height:1.25}.ag-hero .ag-ping small{font-size:12px}}
.ag-price-line{margin-top:14px;font-weight:600}
.ag-faces{display:flex;align-items:center;margin-top:20px;font-size:15px}
.ag-faces img{width:36px;height:36px;border-radius:50%;border:2px solid var(--cream);object-fit:cover;margin-right:-8px}
.ag-faces span{margin-left:18px}
.ag-photo{position:relative;margin:0;border-radius:28px;overflow:hidden;aspect-ratio:4/3.7;background:var(--ox)}
.ag-photo > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity 1.4s ease}
.ag-photo > img.on{opacity:1}
.ag-count{position:absolute;top:14px;left:14px;background:var(--ink);color:var(--sun);border-radius:999px;padding:8px 14px;font:600 14px "DM Sans"}
.ag-pings{position:absolute;left:14px;right:14px;bottom:14px;display:flex;flex-direction:column;gap:8px}
.ag-ping{background:var(--cream);color:var(--ink);border-radius:16px;padding:10px 14px;font:500 15px/1.3 "DM Sans";display:flex;gap:10px;align-items:center;box-shadow:0 6px 18px rgba(22,10,8,.25);animation:ag-pop .45s cubic-bezier(.2,1.4,.4,1) both}
.ag-ping small{display:block;color:#7a5a55;font-size:13px}
@keyframes ag-pop{from{opacity:0;transform:translateY(14px) scale(.92)}}
@media(min-width:900px){.ag-hero-g{grid-template-columns:1fr 1fr;grid-template-areas:"e p" "h p" "c p";align-items:center}.ag-hero-h{align-self:end}.ag-hero-copy{align-self:start}}

.ag-work{background:var(--sun);padding-block:clamp(48px,7vw,104px)}
.ag-work-g{display:grid;gap:clamp(28px,4vw,48px)}
.ag-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:24px}
.ag-tile{font:600 16px/1.25 "DM Sans";text-align:left;padding:16px 14px;border-radius:16px;border:3px solid var(--ink);color:#fff;cursor:pointer;min-height:78px;display:flex;align-items:flex-end;transition:transform .15s}
.ag-tile:nth-child(3n+1){background:var(--tom)}.ag-tile:nth-child(3n+2){background:var(--cob)}.ag-tile:nth-child(3n){background:var(--grn)}
.ag-tile[aria-pressed=true]{background:var(--ink);color:var(--sun);transform:translateY(-3px)}
.ag-receipt{background:var(--cream);border-radius:6px;padding:22px 20px 28px;font:500 15px "JetBrains Mono",monospace;align-self:start;box-shadow:0 14px 0 -6px var(--ink);-webkit-mask:radial-gradient(circle 7px at 50% 100%,#0000 98%,#000) 50% 100%/18px 100% repeat-x;mask:radial-gradient(circle 7px at 50% 100%,#0000 98%,#000) 50% 100%/18px 100% repeat-x}
.ag-receipt h3{font:900 34px/1 "Big Shoulders Display";text-transform:uppercase;margin-bottom:12px}
.ag-receipt ul{list-style:none;padding:0}
.ag-receipt li{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed #bbb}
.ag-receipt li.on{background:#FFE9A8;margin:0 -8px;padding:8px}
.ag-receipt small{display:block;font:400 14px/1.4 "DM Sans";color:#444;margin-top:4px}
.ag-rj{display:flex;gap:8px;align-items:flex-start}
.ag-receipt .n{flex:none;text-align:right;font-weight:700}
.ag-receipt .n i{display:block;font:400 12px "DM Sans";color:#666;font-style:normal}
.ag-tot{display:flex;justify-content:space-between;font:900 28px "Big Shoulders Display";margin-top:12px;text-transform:uppercase}
@media(min-width:900px){.ag-work-g{grid-template-columns:1.2fr .8fr;align-items:start}.ag-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}

.ag-roster{padding-block:clamp(48px,7vw,104px)}
.ag-num{font:900 1.25em/1 "Big Shoulders Display";color:var(--red)}
.ag-num-line{display:block;font-size:clamp(44px,12vw,112px);line-height:.95;text-transform:uppercase;letter-spacing:.005em;margin-top:4px;white-space:nowrap}
.ag-depts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:14px;margin-top:28px}
.ag-dept{border:3px solid var(--ink);border-radius:20px;padding:20px;background:#fff;display:flex;flex-direction:column;gap:10px}
.ag-dept:first-child{background:var(--sun)}
@media(min-width:1180px){.ag-depts{grid-template-columns:repeat(4,minmax(0,1fr))}.ag-dept:first-child{grid-column:span 2}}
.ag-dept h3{font:900 30px/1 "Big Shoulders Display";text-transform:uppercase}
.ag-dept p{font-size:16px}
.ag-dept ul{list-style:none;padding:0;display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin-top:4px!important}
.ag-chief{display:flex;gap:16px;align-items:center;margin-top:6px}
.ag-chief p{font-size:17px;max-width:28em}
.ag-mate{display:flex;align-items:center;gap:10px;padding:5px 14px 5px 5px;border-radius:999px;background:var(--ink);color:var(--cream)}
.ag-mate span{display:flex;flex-direction:column;gap:1px}
.ag-mate b{font:700 15px/1.2 "Familjen Grotesk"}
.ag-mate small{font:400 12px/1.2 "DM Sans";opacity:.8}
.ag-mate.c1{background:var(--cob);color:#fff}.ag-mate.c2{background:var(--grn);color:#fff}.ag-mate.c3{background:var(--tom);color:#fff}
.ag-mate.c4{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.ag-mate.s1{border-radius:14px}.ag-mate.s2{border-radius:14px 999px 999px 14px}
.ag-credit{display:block;margin-top:6px;opacity:.7;font-size:12px}
.ag-learn{padding-block:clamp(48px,7vw,104px);background:#E6EDFF}
.ag-learn-g{display:grid;gap:clamp(28px,4vw,56px)}
.ag-saved{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.ag-saved li{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid var(--ink);border-radius:999px;padding:4px 14px 4px 4px;font-size:15px}
.ag-saved b{color:var(--grn)}
.ag-meter{background:var(--ink);color:var(--cream);border-radius:24px;padding:22px}
.ag-meter-head{display:flex;justify-content:space-between;font-size:13px;opacity:.7;padding-bottom:8px;border-bottom:1px solid rgba(255,246,239,.2)}
.ag-mrow{display:grid;grid-template-columns:minmax(0,10.5em) 1fr;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,246,239,.12);font-size:15px}
.ag-bar{position:relative;height:30px;border-radius:8px;background:var(--grn)}
.ag-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:8px 0 0 8px;background:var(--sun);width:0;font:700 12px/30px "DM Sans";font-style:normal;color:var(--ink);text-align:right;padding-right:8px;white-space:nowrap;overflow:hidden}
.ag-js .ag-meter .ag-bar i{transition:width .9s cubic-bezier(.2,.8,.2,1)}
.ag-js .ag-meter:not(.is-in) .ag-bar i{width:0!important}
@media(max-width:520px){.ag-mrow{grid-template-columns:1fr}}
@media(min-width:900px){.ag-learn-g{grid-template-columns:1fr 1fr;align-items:center}}

.ag-bonus{background:var(--ink);color:var(--cream);padding-block:clamp(48px,7vw,104px)}
.ag-why{color:#e8dcd6;margin-top:22px!important;max-width:46em}
.ag-close{background:var(--red);color:var(--cream);padding-block:clamp(56px,8vw,120px)}
.ag-close .ag-h1{max-width:18em}
.ag-compare{display:grid;gap:14px;margin-top:28px}
.ag-msg{border-radius:20px;padding:20px;font-size:17px}
.ag-msg-k{font:700 13px "DM Sans";text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px!important}
.ag-msg-ai{background:#2a1d1a;color:#b9aaa5;text-decoration:line-through;text-decoration-color:rgba(242,84,45,.7)}
.ag-msg-by{display:flex;align-items:center;gap:8px}
.ag-msg-ai .ag-msg-k{text-decoration:none;display:block}
.ag-msg-you{background:var(--cream);color:var(--ink)}
@media(min-width:800px){.ag-compare{grid-template-columns:1fr 1fr}}
.ag-bgrid{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:14px;margin-top:28px}
.ag-bcard{background:var(--cream);color:var(--ink);border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:10px;box-shadow:6px 6px 0 var(--sun)}
@media(min-width:900px){.ag-bgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.ag-bcard-big{grid-column:1/-1}}
@media(min-width:1100px){
.ag-bgrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}
.ag-bcard-big{grid-column:auto}
.ag-bcard:nth-child(4){grid-column:span 2}
.ag-bcard{padding:18px 18px 16px;gap:8px;border-radius:18px}
.ag-bcard h3,.ag-bcard-big h3{font-size:22px}
.ag-bnum{font-size:12px}
.ag-blead{font-size:15px!important;line-height:1.45}
.ag-bgrid .ag-bstats{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:2px 0}
.ag-bgrid .ag-bstats div{padding:9px 11px;border-radius:12px}
.ag-bgrid .ag-bstats dt{font-size:27px}
.ag-bgrid .ag-bstats dd{font-size:12px;margin-top:4px}
.ag-bgrid .ag-binside{font-size:13.5px;gap:5px;line-height:1.4}
.ag-bcard:nth-child(4) .ag-binside{grid-template-columns:1fr 1fr;column-gap:28px}
.ag-bval{font-size:13px;padding:5px 11px}
}
.ag-bnum{font:700 13px "DM Sans";color:var(--red)}
.ag-bcard h3{font:700 24px/1.15 "Familjen Grotesk"}
.ag-bcard p{color:#3b2a25;font-size:16px}
.ag-blead{font-size:18px!important;max-width:52em}
.ag-bstats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:6px 0 4px}
@media(min-width:900px){.ag-bstats{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.ag-bcard-big h3{font-size:32px}}
.ag-bstats div{background:var(--ink);color:var(--cream);border-radius:14px;padding:14px 16px}
.ag-bstats dt{font:900 clamp(28px,3.4vw,44px)/1 "Big Shoulders Display";color:var(--sun)}
.ag-bstats dd{margin:6px 0 0;font-size:13.5px;line-height:1.35;color:#f1e4dc}
.ag-bstats div{padding:12px 13px}
.ag-binside{margin:0;padding-left:1.1em;display:grid;gap:8px;align-content:start;color:#3b2a25;font-size:16px;flex:1}
.ag-binside li::marker{color:var(--red)}
.ag-bval{align-self:flex-start;background:var(--sun);color:var(--ink);font:700 15px "DM Sans";padding:6px 12px;border-radius:999px}
.ag-vstack{margin-top:22px;background:var(--sun);color:var(--ink);border-radius:20px;padding:18px 22px;display:grid;gap:8px 22px;align-items:center;box-shadow:6px 6px 0 var(--red)}
.ag-vstack > div{display:grid;gap:2px}
.ag-vk{font:700 12px "DM Sans";text-transform:uppercase;letter-spacing:.05em}
.ag-vbig{font:900 clamp(46px,5vw,66px)/1 "Big Shoulders Display";color:var(--ink)}
.ag-vwas{color:var(--red);text-decoration-thickness:5px;text-decoration-color:var(--ink)}
.ag-varrow{font:900 40px/1 "DM Sans";display:none}
.ag-vsave{font-size:16px;line-height:1.4}
.ag-vsave span{display:inline-block;background:var(--ink);color:var(--sun);font-weight:700;padding:2px 10px;border-radius:999px;margin-right:4px}
@media(min-width:900px){.ag-vstack{grid-template-columns:auto auto auto 1fr;padding:20px 28px}.ag-varrow{display:block}.ag-vsave{font-size:17px;max-width:24em}}
.ag-stack{margin-top:28px;display:flex;flex-wrap:wrap;gap:8px 24px;align-items:baseline}
.ag-stack p:first-child{font-size:20px}
.ag-stack-big{font:900 clamp(28px,3.4vw,44px)/1 "Big Shoulders Display";text-transform:uppercase;color:var(--sun)}

.ag-weeks{padding-block:clamp(48px,7vw,104px)}
.ag-wgrid{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px;margin-top:28px}
.ag-wgrid li{border:3px solid var(--ink);border-radius:20px;padding:20px;background:#fff}
.ag-wgrid span{font:700 14px "DM Sans";color:var(--red)}
.ag-wgrid h3{font:900 32px/1 "Big Shoulders Display";text-transform:uppercase;margin:6px 0 8px}
.ag-wgrid p{font-size:16px}
.ag-after{margin-top:22px;font-weight:600;max-width:40em}


.ag-seat{background:var(--sun);padding-block:clamp(48px,7vw,104px)}
.ag-seat-g{display:grid;gap:clamp(28px,4vw,56px)}
.ag-pricecard{background:var(--cream);border:3px solid var(--ink);border-radius:24px;padding:24px;box-shadow:8px 8px 0 var(--ink)}
.ag-big{font:900 clamp(48px,6vw,76px)/1 "Big Shoulders Display";margin-top:18px!important}
.ag-big small{font:600 18px "DM Sans"}
.ag-big-2{font-size:clamp(36px,4.4vw,56px)}
.ag-was{font-size:15px;color:#555;margin-top:4px!important}
@media(min-width:900px){.ag-seat-g{grid-template-columns:1fr 1fr;align-items:start}}
.ag-form{margin-top:22px;display:grid;gap:12px}
.ag-row2{display:grid;gap:12px}
@media(min-width:520px){.ag-row2{grid-template-columns:1fr 1fr}}
.ag-form label{display:grid;gap:6px;font-weight:600;font-size:15px}
.ag-form input{font:400 16px "DM Sans";padding:13px 14px;border:2px solid var(--ink);border-radius:12px;background:var(--cream);color:var(--ink)}
.ag-form button{justify-self:start}
.ag-note{font-size:14px}
.ag-done{margin-top:22px!important;font-size:20px;font-weight:600;background:var(--cream);border:2px solid var(--ink);border-radius:16px;padding:18px}

.ag-order{background:var(--cream);border:3px solid var(--ink);border-radius:24px;padding:20px;margin-top:22px;box-shadow:8px 8px 0 var(--ink)}
.ag-steps{list-style:none;padding:0;display:flex;gap:8px;margin:0 0 6px}
.ag-steps li{flex:1;font:600 14px "DM Sans";padding:10px 12px;border-radius:12px;background:#f1e6dc;color:#6b5a55;display:flex;align-items:center;gap:8px}
.ag-steps li b{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#d8c8bd;color:var(--ink);font-size:12px}
.ag-steps li[aria-current]{background:var(--ink);color:var(--sun)}
.ag-steps li[aria-current] b{background:var(--sun)}
.ag-btn-wide{width:100%;text-align:center;justify-self:stretch!important}
.ag-summary{display:grid;gap:10px;margin-top:14px}
.ag-sum-k{font:700 13px "DM Sans";text-transform:uppercase;letter-spacing:.04em;color:#6b5a55}
.ag-sum-row{display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px dashed #c9b9ae;font-size:16px}
.ag-sum-row span:last-child{white-space:nowrap;font-weight:700}
.ag-sum-row s{font-weight:400;color:#8a7a74;margin-right:6px}
.ag-sum-tot{font:900 26px "Big Shoulders Display";text-transform:uppercase;border-bottom:0}
.ag-secure{font-size:13px;color:#555}
.ag-back{background:none;border:0;padding:0;font:600 14px "DM Sans";color:var(--ink);text-decoration:underline;cursor:pointer;justify-self:start}
.ag-stack-g{display:grid;gap:clamp(28px,4vw,48px)}
@media(min-width:900px){.ag-stack-g{grid-template-columns:1fr 1fr;align-items:start}}
.ag-tot-you{color:var(--red)}
.ag-promise{display:flex;gap:14px;align-items:flex-start;margin-top:22px;background:var(--cream);border:3px dashed var(--ink);border-radius:18px;padding:16px}
.ag-promise-seal{flex:none;width:46px;height:46px;border-radius:50%;background:var(--grn);color:#fff;display:grid;place-items:center;font:900 24px "Big Shoulders Display";border:3px solid var(--ink)}
.ag-promise p{font-size:16px}
.ag-terms-link{display:block;margin-top:6px;font-size:13px;color:var(--ink);text-decoration:underline}
.ag-terms{padding-block:clamp(40px,7vw,96px)}
.ag-terms .ag-wrap{max-width:760px}
.ag-terms h2{font:700 24px "Familjen Grotesk";margin-top:32px!important}
.ag-terms p,.ag-terms li{font-size:17px;margin-top:10px!important}
.ag-terms ol{padding-left:1.2em;margin-top:10px!important}
.ag-terms .ag-btn{margin-top:28px}
.ag-incl-list{margin-top:18px!important;padding-left:0;list-style:none;display:grid;gap:8px;font-size:16px}
.ag-incl-list li::before{content:"✓ ";font-weight:700;color:var(--grn)}
.ag-welcome{min-height:80svh;padding-block:clamp(40px,8vw,120px)}
.ag-avery-hi{display:flex;gap:14px;align-items:center;margin-top:28px!important;max-width:38em}
.ag-next{margin-top:28px!important;padding-left:1.2em;display:grid;gap:14px;max-width:38em;font-size:clamp(18px,1.6vw,21px)}
.ag-bump{display:flex;gap:12px;align-items:flex-start;border:3px dashed var(--red);background:#FFF3C4;border-radius:16px;padding:14px;font-size:15px;cursor:pointer}
.ag-bump input{width:22px;height:22px;flex:none;margin-top:2px;accent-color:var(--red)}
.ag-bump b{color:var(--red)}
.ag-bump i{display:block;margin-top:6px;font-style:normal;color:#6b5a55;font-size:14px}
.ag-upsell{background:var(--cream);color:var(--ink);border-radius:24px;padding:22px;margin-top:28px;display:grid;gap:12px;max-width:640px;box-shadow:8px 8px 0 var(--ink)}
.ag-upsell-k{font:700 13px "DM Sans";text-transform:uppercase;letter-spacing:.04em;color:var(--red)}
.ag-upsell h2{font:700 clamp(26px,3vw,34px)/1.1 "Familjen Grotesk"}
.ag-upsell-anchor{font-size:14px;color:#6b5a55}
.ag-upsell-done{margin-top:24px!important;background:var(--sun);color:var(--ink);border-radius:16px;padding:14px 18px;font-weight:700;display:inline-block}
.ag-lock{background:var(--red);color:var(--cream);padding-block:clamp(56px,8vw,120px);background-image:radial-gradient(circle at 85% 15%,rgba(255,201,60,.22),transparent 45%)}
.ag-lock-k{font:700 14px "DM Sans";text-transform:uppercase;letter-spacing:.05em;color:var(--sun)}
.ag-lock-h{font:900 clamp(48px,7.4vw,108px)/.9 "Big Shoulders Display";text-transform:uppercase;margin-top:12px!important;max-width:14em}
.ag-lock-g{display:grid;gap:16px;margin-top:32px}
@media(min-width:800px){.ag-lock-g{grid-template-columns:1.2fr 1fr;align-items:center}}
.ag-tag{position:relative;border-radius:24px;padding:24px;display:grid;gap:6px;font-size:18px}
.ag-tag-now{background:var(--sun);color:var(--ink);box-shadow:10px 10px 0 var(--ink);transform:rotate(-1.5deg)}
.ag-tag-later{background:rgba(22,10,8,.25);color:rgba(255,246,239,.75)}
.ag-tag-later s{text-decoration-thickness:4px;text-decoration-color:var(--sun)}
.ag-tag-k{font:700 14px "DM Sans";text-transform:uppercase;letter-spacing:.04em;text-decoration:none}
.ag-tag-big{font:900 clamp(64px,9vw,128px)/.9 "Big Shoulders Display"}
.ag-tag-big small{font:700 22px "DM Sans"}
.ag-stamp{position:absolute;top:18px;right:18px;border:4px solid var(--red);color:var(--red);font:900 28px/1 "Big Shoulders Display";text-transform:uppercase;padding:6px 12px;border-radius:10px;transform:rotate(8deg)}
.ag-lock-save{font-size:clamp(18px,1.7vw,22px);max-width:36em;margin-top:28px!important}
.ag-lock .ag-btn{margin-top:22px}
.ag-av{display:inline-block;flex:none;border-radius:50%;overflow:hidden;border:2px solid var(--ink)}
.ag-av-lg{border-width:3px}
.ag-av img{width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1) contrast(1.12) brightness(1.06);mix-blend-mode:multiply}
.ag-guides{padding-block:clamp(48px,7vw,104px);background:var(--ink);color:var(--cream)}
.ag-guides .ag-lede{color:#f1e4dc}
.ag-guides .ag-lede{max-width:44em}
.ag-guides-wrap{display:grid;gap:clamp(24px,4vw,48px)}
@media(min-width:700px){.ag-guides .ag-guides-g{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1100px){.ag-guides .ag-guides-g{grid-template-columns:repeat(4,minmax(0,1fr))}.ag-guides .ag-lede{max-width:52em}}
.ag-guides-g{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:520px){.ag-guides-g{grid-template-columns:1fr}.ag-guides .ag-guide{display:grid;grid-template-columns:118px 1fr}.ag-guides .ag-guide img{width:118px;height:118px;aspect-ratio:1/1;object-fit:cover;object-position:50% 25%;align-self:start;border-bottom:3px solid var(--ink);border-right:3px solid var(--ink);border-bottom-right-radius:14px}.ag-guide figcaption{padding:12px 14px;font-size:14px}.ag-guide b{font-size:19px}}
.ag-guide{margin:0;background:#fff;color:var(--ink);border:3px solid var(--cream);border-radius:22px;overflow:hidden;box-shadow:6px 6px 0 var(--sun)}
.ag-guide img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;display:block;border-bottom:3px solid var(--ink)}
.ag-guide figcaption{padding:14px 16px 18px;display:grid;gap:6px;font-size:15px}
.ag-guide b{font:700 22px "Familjen Grotesk"}
.ag-sticky{position:fixed;left:10px;right:10px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(22,10,8,.76);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);color:var(--cream);border:1px solid rgba(255,246,239,.18);border-radius:16px;padding:6px 6px 6px 14px;box-shadow:0 6px 20px rgba(22,10,8,.22);font-size:13px;transform:translateY(160%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.ag-sticky.on{transform:none}
.ag-sticky b{color:var(--sun);font-size:15px}
.ag-sticky .ag-btn{margin:0!important;padding:9px 16px;font-size:15px;white-space:nowrap}
@media(min-width:900px){.ag-sticky{display:none}}
@media(max-width:899px){.ag:has(.ag-sticky.on) .ag-top-cta{opacity:0;pointer-events:none}}
.ag-top-cta{transition:opacity .25s}
@media(max-width:899px){.ag-foot{padding-bottom:96px}}
.ag-exit{position:fixed;inset:0;z-index:80;background:rgba(22,10,8,.62);display:grid;place-items:center;padding:16px;animation:ag-fade .25s ease both}
.ag-exit-card{position:relative;width:min(440px,100%);background:var(--cream);color:var(--ink);border:3px solid var(--ink);border-radius:24px;padding:26px 22px 18px;box-shadow:8px 8px 0 var(--sun);display:grid;gap:12px;animation:ag-drop .55s cubic-bezier(.2,1.5,.4,1) both}
.ag-exit-card h2{font:700 30px/1.05 "Familjen Grotesk";padding-right:28px}
.ag-exit-card > p{font-size:16px;color:#3b2a25}
.ag-exit-x{position:absolute;top:10px;right:12px;background:none;border:0;font:400 30px/1 "DM Sans";color:var(--ink);cursor:pointer}
.ag-exit-phone{background:#fff;border:2px solid var(--ink);border-radius:18px;padding:12px;display:grid;gap:8px;min-height:120px;align-content:start}
.ag-exit-from{display:flex;align-items:center;gap:8px;font:600 13px "DM Sans";color:#6b5a55}
.ag-exit-msg{background:#E9E9EB;border-radius:18px 18px 18px 4px;padding:10px 14px;font-size:15px;line-height:1.4;animation:ag-pop .45s cubic-bezier(.2,1.4,.4,1) both}
.ag-exit-typing{display:inline-flex;gap:5px;background:#E9E9EB;border-radius:18px;padding:12px 14px;justify-self:start}
.ag-exit-typing i{width:8px;height:8px;border-radius:50%;background:#8e8e93;animation:ag-dot 1s infinite}
.ag-exit-typing i:nth-child(2){animation-delay:.15s}.ag-exit-typing i:nth-child(3){animation-delay:.3s}
.ag-exit .ag-btn{margin:4px 0 0!important}
.ag-exit-no{background:none;border:0;font:600 14px "DM Sans";color:#6b5a55;text-decoration:underline;cursor:pointer;justify-self:center;padding:6px}
@keyframes ag-fade{from{opacity:0}}
@keyframes ag-drop{from{opacity:0;transform:translateY(-40px) rotate(-3deg) scale(.9)}}
@keyframes ag-dot{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}
@media(prefers-reduced-motion:reduce){.ag-exit,.ag-exit-card,.ag-exit-msg,.ag-exit-typing i{animation:none}}
.ag-hood{padding-block:clamp(48px,7vw,104px)}
.ag-hood-lede{max-width:46em}
.ag-kicker{font:700 13px "DM Sans";text-transform:uppercase;letter-spacing:.06em;color:var(--red);margin-bottom:8px!important}
.ag-hood-g{display:grid;gap:18px;margin-top:26px;max-width:760px}

.ag-vs{background:#fff;border:3px solid var(--ink);border-radius:20px;padding:18px}
.ag-vs-q{font:700 18px/1.3 "Familjen Grotesk";margin-bottom:12px!important}
.ag-vs-t{display:grid}
.ag-vs-h,.ag-vs-r{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}
.ag-vs-h span{font:700 17px/1.25 "Familjen Grotesk";padding:0 0 8px;border-radius:0;justify-self:stretch;border-bottom:3px solid currentColor}
.ag-vs-h span:first-child{color:var(--red)}.ag-vs-h span:last-child{color:var(--ink);border-bottom-color:var(--grn)}
@media(max-width:519px){.ag-vs-h span{font-size:15px}}
.ag-vs-h{align-items:end}
.ag-vs-r{border-top:1px dashed #d9cbc4;padding:10px 0;font-size:14.5px;line-height:1.4}
.ag-vs-old,.ag-vs-new{display:flex;gap:10px;align-items:flex-start}
.ag-vs-old i,.ag-vs-new i{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 13px/1 "DM Sans";font-style:normal;color:#fff;margin-top:1px}
.ag-vs-old i{background:var(--red)}.ag-vs-new i{background:var(--grn)}
.ag-vs-old b{display:block;font-weight:600;color:var(--ink)}
.ag-vs-old em{display:block;font-style:normal;color:var(--red);font-weight:700;margin-top:2px}
.ag-vs-new>span{font-weight:600;color:var(--ink)}
.ag-vs-tot{border-top:3px solid var(--ink)!important;margin-top:4px;padding-top:12px!important}
.ag-vs-tot>span{display:grid;gap:2px}
.ag-vs-tot small{font:700 12px "DM Sans";text-transform:uppercase;letter-spacing:.05em;color:#7a6a65}
.ag-vs-tot b{font:900 clamp(24px,3vw,34px)/1 "Big Shoulders Display"}
.ag-vs-tot>span:first-child b{color:var(--red);text-decoration:line-through;text-decoration-thickness:3px}
.ag-vs-tot>span:last-child b{color:var(--grn)}
.ag-vs-tot b em{font:600 14px "DM Sans";font-style:normal;text-decoration:none;display:inline-block}
.ag-log{background:var(--ink);color:var(--cream);border-radius:20px;padding:18px}
.ag-log-k{font:700 12px "DM Sans";text-transform:uppercase;letter-spacing:.05em;color:var(--sun)}
.ag-log ol{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:12px}
.ag-log li{display:grid;grid-template-columns:56px 1fr;gap:10px;font-size:14px;line-height:1.4;border-left:2px solid var(--sun);padding-left:10px}
.ag-log time{font:500 12px "JetBrains Mono",monospace;color:var(--sun);padding-top:2px}
.ag-mates-k{font:700 11.5px "DM Sans"!important;text-transform:uppercase;letter-spacing:.06em;color:#6b5a55;margin-top:6px!important;padding-top:10px;border-top:1px dashed rgba(22,10,8,.25)}
.ag-flow{margin:26px 0 6px;background:#fff;border:3px solid var(--ink);border-radius:20px;padding:16px}
.ag-flow-k{font:700 12px "DM Sans";text-transform:uppercase;letter-spacing:.06em;color:var(--red);margin-bottom:12px}
.ag-flow ol{list-style:none;padding:0;margin:0;display:grid;gap:10px;position:relative}
.ag-flow li{position:relative;background:var(--cream);border-radius:14px;padding:12px 14px 12px;display:grid;gap:6px;align-content:start}
.ag-flow-who{display:flex;align-items:center;gap:8px;font-size:14px}
.ag-you{width:34px;height:34px;border-radius:50%;background:var(--ink);color:var(--sun);display:grid;place-items:center;font:700 11px "DM Sans";flex:none}
.ag-flow li p{font-size:14.5px;line-height:1.4;color:#3b2a25}
.ag-chip{justify-self:start;font:700 11px "DM Sans";padding:4px 10px;border-radius:999px;background:#eee;color:#6b5a55}
.ag-chip-1{background:#E6EDFF;color:var(--cob)}.ag-chip-2{background:#FFF1C7;color:#8a5a00}.ag-chip-3{background:#DFF5EA;color:var(--grn)}.ag-chip-4{background:var(--ink);color:var(--sun)}
@media(min-width:900px){.ag-flow ol{grid-template-columns:repeat(5,minmax(0,1fr))}.ag-flow li:not(:last-child)::after{content:"→";position:absolute;right:-11px;top:50%;transform:translateY(-50%);font:700 16px "DM Sans";color:var(--ink);z-index:1}}
@media(max-width:899px){.ag-flow li:not(:last-child)::after{content:"↓";position:absolute;left:24px;bottom:-14px;font:700 14px "DM Sans";color:var(--ink);z-index:1}}
.ag-hood-top{display:grid;gap:24px;align-items:center}
@media(min-width:1000px){.ag-hood-top{grid-template-columns:1.15fr 1fr}}
.ag-hub{position:relative;margin:0;aspect-ratio:1.25/1;max-width:520px;width:100%;justify-self:center}
.ag-hub svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ag-hub line{stroke:var(--ink);stroke-width:2;vector-effect:non-scaling-stroke;stroke-dasharray:3 7;animation:ag-flowdash 1.4s linear infinite;opacity:.55}
@keyframes ag-flowdash{to{stroke-dashoffset:-20}}
.ag-hub-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--sun);border:3px solid var(--ink);border-radius:50%;width:34%;aspect-ratio:1;display:grid;place-items:center;align-content:center;gap:4px;text-align:center;box-shadow:5px 5px 0 var(--ink)}
.ag-hub-core b{font:700 clamp(12px,1.6vw,16px)/1.1 "Familjen Grotesk";padding:0 6px}
.ag-hub-n{position:absolute;transform:translate(-50%,-50%);background:#fff;border:2px solid var(--ink);border-radius:12px;padding:6px 10px;font:600 clamp(11px,1.3vw,13.5px)/1.25 "DM Sans";text-align:center;width:max-content;max-width:min(40%,180px);box-shadow:3px 3px 0 var(--sun)}
@media(prefers-reduced-motion:reduce){.ag-hub line{animation:none}}
.ag-receipt2{margin:22px 0 0;max-width:560px;background:#fff;border:3px solid var(--ink);border-radius:18px;padding:16px 18px;box-shadow:6px 6px 0 var(--sun)}
.ag-r2-h{display:flex;justify-content:space-between;align-items:center;border-bottom:2px dashed #d9cbc4;padding-bottom:10px}
.ag-r2-h b{font:900 22px/1 "Big Shoulders Display";text-transform:uppercase}
.ag-r2-h span{font:700 11px "DM Sans";text-transform:uppercase;letter-spacing:.06em;background:#eee;color:#6b5a55;padding:4px 9px;border-radius:999px}
.ag-receipt2 ul{list-style:none;padding:0;margin:8px 0 0;display:grid}
.ag-receipt2 li{display:grid;grid-template-columns:1.3fr 1fr 1.2fr;gap:8px;padding:8px 0;border-bottom:1px dashed #e7dbd5;font-size:13.5px;align-items:center}
.ag-receipt2 li span:nth-child(2){color:#7a6a65}
.ag-receipt2 li b{color:var(--grn);font-weight:700}
.ag-r2-rate{margin-top:12px!important;font-size:14px}.ag-r2-rate small{color:#7a6a65;margin-left:4px}
.ag-r2-bar{height:10px;border-radius:999px;background:#eee;margin-top:6px;overflow:hidden}.ag-r2-bar i{display:block;height:100%;width:80%;background:var(--grn);border-radius:999px}
.ag-r2-est{margin-top:10px!important;font-size:12.5px;color:#7a6a65}
@media(max-width:520px){.ag-receipt2 li{grid-template-columns:1fr 1fr}.ag-receipt2 li b{grid-column:1/-1}}
.ag-promise + .ag-promise{margin-top:10px}
.ag-icta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin-top:clamp(28px,4vw,44px)}
.ag-buy{display:inline-flex;align-items:center;justify-content:center;gap:12px;background:var(--cob);color:#fff;font:700 18px/1.2 "DM Sans";padding:17px 24px;border-radius:6px!important;border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);text-decoration:none;letter-spacing:.01em;cursor:pointer;transition:transform .12s ease,box-shadow .12s ease}
.ag-buy:hover{transform:translate(-2px,-2px);box-shadow:8px 8px 0 var(--ink)}
.ag-buy:active{transform:translate(5px,5px);box-shadow:1px 1px 0 var(--ink)}
.ag-buy-arrow{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:4px;background:#fff;color:var(--cob);font-size:18px;font-weight:800;flex:none;border:2px solid var(--ink)}
.ag-buy-sun{background:var(--sun);color:var(--ink)}
.ag-buy-sun .ag-buy-arrow{background:var(--ink);color:var(--sun);border-color:var(--ink)}
.ag-buy-ink{background:var(--ink);color:var(--sun);box-shadow:6px 6px 0 var(--red)}
.ag-buy-ink:hover{box-shadow:8px 8px 0 var(--red)}.ag-buy-ink:active{box-shadow:1px 1px 0 var(--red)}
.ag-buy-sm{font-size:14px;padding:9px 14px;box-shadow:3px 3px 0 var(--ink);border-width:2px}
.ag-buy-sm:hover{box-shadow:4px 4px 0 var(--ink)}
.ag-icta .ag-buy{margin:0!important}
.ag-icta-dark .ag-buy{border-color:var(--cream);box-shadow:6px 6px 0 var(--sun)}
.ag-icta-dark .ag-buy:hover{box-shadow:8px 8px 0 var(--sun)}.ag-icta-dark .ag-buy:active{box-shadow:1px 1px 0 var(--sun)}
.ag-icta span:not(.ag-buy-arrow){font-size:14px;font-weight:600;color:#5a4a45}
.ag-icta-dark span:not(.ag-buy-arrow){color:#f1e4dc}
@media(max-width:699px){.ag-icta{flex-direction:column;align-items:stretch;text-align:center}.ag-icta .ag-buy{width:100%;font-size:18px;padding:18px 20px}.ag-icta span:not(.ag-buy-arrow){font-size:13.5px}}
.ag-promises{margin-top:16px;padding-top:14px;border-top:2px dashed #d9cbc4;display:grid;gap:10px}
.ag-promises p{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.4;margin:0!important}
.ag-seal-sm{flex:none;width:26px;height:26px;border-radius:50%;background:var(--grn);color:#fff;display:grid;place-items:center;font:900 15px/1 "DM Sans";border:2px solid var(--ink);margin-top:1px}
.ag-promises .ag-terms-link{margin-top:2px;justify-self:start}
@media(max-width:899px){.ag-seat-g .ag-pricecard{order:2}}
#join{scroll-margin-top:62px}
@media(max-width:519px){
.ag-seat{padding-block:28px 48px}
.ag-seat .ag-h2{font-size:30px}
.ag-seat .ag-lede{font-size:15px;line-height:1.45}
.ag-order{padding:14px;margin-top:14px;border-radius:18px;box-shadow:6px 6px 0 var(--ink)}
.ag-steps li{padding:7px 10px;font-size:13px}
.ag-form{margin-top:12px;gap:9px}
.ag-row2{grid-template-columns:1fr 1fr;gap:9px}
.ag-form label{gap:4px;font-size:13.5px}
.ag-form input{padding:10px 12px}
.ag-form button{justify-self:stretch}
}
.ag-eyebrow{display:flex;align-items:center;gap:10px;justify-self:start;font:700 13px "DM Sans";text-transform:uppercase;letter-spacing:.1em;color:var(--sun);margin:0}
.ag-eyebrow::before{content:"";width:26px;height:3px;border-radius:2px;background:var(--sun)}
.ag-hero-e{grid-area:e;align-self:end}
.ag-hero-copy .ag-buy{margin-top:26px!important}
.ag-hero-copy .ag-price-line{margin-top:18px!important;font-size:15px;opacity:.95}
@media(max-width:899px){.ag-hero-copy{align-items:stretch!important}.ag-hero-copy .ag-buy{margin-top:6px!important;width:100%;padding:18px 20px}.ag-hero-copy .ag-price-line{text-align:center;margin-top:16px!important;font-size:14px}.ag-hero-copy .ag-lede{margin-top:26px!important}}
@media(min-width:900px){.ag-hero .ag-h1{font-size:clamp(52px,5.4vw,82px)}.ag-hero{padding-block:clamp(24px,3.5vw,56px) 28px}}
@media(min-width:900px) and (max-height:820px){.ag-hero .ag-h1{font-size:clamp(48px,4.6vw,68px)}}
.ag-hero-copy .ag-price-line{font-weight:400!important;font-size:14px!important;opacity:.78}
.ag-icta span:not(.ag-buy-arrow){font-weight:400!important;font-size:13px!important;opacity:.75}
.ag-exit-card .ag-exit-phone{background:transparent;border:0;padding:2px 0 0;min-height:86px;gap:6px}
.ag-exit-card .ag-exit-from{opacity:.55;font-size:11.5px;font-weight:600;gap:6px}
.ag-exit-card .ag-exit-from .ag-av{opacity:.85}
.ag-exit-card .ag-exit-msg{background:rgba(22,10,8,.055);color:#6b5a55;font-size:13.5px;line-height:1.45;padding:9px 13px;border-radius:16px 16px 16px 4px;max-width:92%}
.ag-exit-card .ag-exit-typing{background:rgba(22,10,8,.055);padding:10px 12px}
.ag-exit-card .ag-exit-typing i{background:#b3a6a1}
.ag-for{grid-area:e;align-self:end;margin:0;font:italic 400 clamp(22px,2.2vw,28px)/1.15 "Instrument Serif",Georgia,serif;color:var(--sun);letter-spacing:.005em}
.ag-close .ag-buy{margin-top:clamp(28px,4vw,44px)!important}
@media(max-width:699px){.ag-close .ag-buy{width:100%;padding:18px 20px}}
@media(max-width:519px) and (max-height:700px){.ag-seat{padding-top:18px}.ag-seat .ag-h2{font-size:26px}.ag-seat .ag-lede{font-size:13.5px;margin-top:6px!important}.ag-steps{display:none}.ag-form{margin-top:4px}}
.ag-pc{background:var(--cream);padding-block:clamp(48px,7vw,104px)}
.ag-pc-g{display:grid;gap:16px;margin-top:24px}
@media(min-width:900px){.ag-pc-g{grid-template-columns:1fr 1fr;align-items:stretch}}
.ag-pc-card{border:3px solid var(--ink);border-radius:20px;padding:20px 20px 18px;display:flex;flex-direction:column;gap:12px}
.ag-pc-no{background:#FFE9E6;box-shadow:6px 6px 0 var(--red)}
.ag-pc-yes{background:#E3F6EC;box-shadow:6px 6px 0 var(--grn)}
.ag-pc-card h3{display:flex;align-items:center;gap:10px;font:900 clamp(26px,3vw,34px)/1 "Big Shoulders Display";text-transform:uppercase}
.ag-pc-no h3{color:var(--red)}.ag-pc-yes h3{color:var(--grn)}
.ag-pc-card h3 i,.ag-pc-card li i{flex:none;display:grid;place-items:center;border-radius:50%;color:#fff;font-style:normal;font-weight:800}
.ag-pc-card h3 i{width:36px;height:36px;font:800 20px/1 "DM Sans"}
.ag-pc-no i{background:var(--red)}.ag-pc-yes i{background:var(--grn)}
.ag-pc-card ul{list-style:none;padding:0;margin:0;display:grid;gap:9px;flex:1;align-content:start}
.ag-pc-card li{display:grid;grid-template-columns:24px 1fr auto;gap:10px;align-items:start;font-size:15.5px;line-height:1.35;padding-bottom:9px;border-bottom:1px dashed rgba(22,10,8,.18)}
.ag-pc-card li i{width:24px;height:24px;font-size:13px}
.ag-pc-no li b{color:var(--red);font-weight:800;white-space:nowrap}
.ag-pc-tot{border-top:3px solid var(--ink);padding-top:12px;font-size:16px;font-weight:600}
.ag-pc-tot b{display:block;font:900 clamp(40px,5vw,56px)/1 "Big Shoulders Display"}
.ag-pc-no .ag-pc-tot b{color:var(--red);text-decoration:line-through;text-decoration-thickness:4px}
.ag-pc-yes .ag-pc-tot b{color:var(--grn)}
.ag-pc-keep{margin-top:22px!important;background:var(--sun);border:3px solid var(--ink);border-radius:16px;padding:16px 20px;text-align:center;font:700 clamp(20px,2.4vw,26px)/1.2 "Familjen Grotesk";box-shadow:6px 6px 0 var(--ink)}
.ag-pc-keep b{font:900 clamp(34px,4.6vw,54px)/1 "Big Shoulders Display";color:var(--grn);display:inline-block;margin:0 4px;vertical-align:-4px}
@media(max-width:520px){.ag-pc-card li{grid-template-columns:24px 1fr;}.ag-pc-no li b{grid-column:2}}
.ag-faq{padding-block:clamp(48px,7vw,96px)}
.ag-faq details{border-bottom:2px solid var(--ink);padding:16px 0;max-width:820px}
.ag-faq details:first-of-type{margin-top:20px}
@media(min-width:900px){.ag-faq-g{display:grid;grid-template-columns:1fr 2fr;gap:48px;align-items:start}.ag-faq-g details:first-of-type{margin-top:0;padding-top:4px}}
.ag-faq summary{font:700 19px "Familjen Grotesk";cursor:pointer}
.ag-faq details p{margin-top:10px!important;max-width:40em}
.ag-foot{background:var(--ink);color:var(--cream);padding-block:28px;font-size:14px}
.ag-foot a{color:var(--sun)}

.ag-js .ag-reveal{transition:opacity .6s,transform .6s}
.ag-js .ag-reveal:not(.is-in){opacity:0;transform:translateY(18px)}
@media (prefers-reduced-motion:reduce){.ag *{animation:none!important;transition:none!important}.ag-js .ag-reveal{opacity:1!important;transform:none!important}}
`;
