import React, { useEffect, useRef, useState } from 'react';
import { Icon, MOCKS, JOB_ICONS, YearChart, Feed, OrgChart, VCSS } from './agents/Visuals';
import { OFFER, money, price, cohortLine } from './agents/offer';

// /agents — the sales page for real estate agents.
// Self-contained: its own type, colour and layout (no site nav/footer), so it can
// lead the next version of the eighty5labs look. Prices and dates: ./agents/offer.ts

// Hero board: the team at work, by role. Example numbers, labelled on the card.
// A row with `move` is the agent's turn (second colour, no bar).
type Row = { label: string; done?: number; of?: number; note?: string; move?: boolean };
const TEAM: { role: string; rows: Row[] }[] = [
  { role: 'Client care', rows: [
    { label: 'Past clients contacted this quarter', done: 212, of: 214, note: '2 held: you said skip them until after the holidays' },
    { label: '14 past clients wrote back', move: true },
  ] },
  { role: 'Follow-up', rows: [
    { label: 'New leads answered', done: 17, of: 17 },
    { label: 'Open-house visitors followed up', done: 29, of: 31, note: '2 asked not to be contacted' },
    { label: 'Maria asked about selling in spring', move: true },
  ] },
  { role: 'Marketing', rows: [
    { label: 'Seller reports sent Friday', done: 6, of: 6 },
    { label: 'Review and referral asks after closing', done: 3, of: 3 },
  ] },
  { role: 'Coordinator', rows: [
    { label: 'Listing appointments prepped', done: 4, of: 4 },
    { label: 'Contract deadlines caught', done: 41, of: 41 },
  ] },
];

const SKIPPED = [
  'You call every past client with a real reason to call.',
  'You send every seller a report on Friday, even in a week with no showings.',
  'You follow up with every open-house visitor before Monday.',
  'You ask every happy client for a review while the keys are still new.',
  'You walk into every listing appointment knowing the street better than the seller does.',
];

const JOBS = [
  { t: 'Every past client', b: "Your whole book hears from you several times a year, each time with a real reason: the anniversary of their closing, a sale on their street, a new listing that might suit a friend of theirs. Your client gets a note from you that wasn't sent to four hundred people." },
  { t: 'Every seller', b: "Each Friday, every active listing gets a report on its showings, what buyers said, what sold nearby and what happens next week. Your sellers never have to wonder what you're doing." },
  { t: 'Every listing', b: 'MLS remarks written to your character limit, flyer copy, social posts, an email to your list, a shot list for the photographer and a prep sheet for the sellers. When the status changes, the price-change post or the sold post is ready.' },
  { t: 'Every lead and visitor', b: 'New inquiries get a reply in your voice the same day, ranked so you know who to call first. Every open-house sign-in gets a follow-up that evening.' },
  { t: 'Every closing', b: 'A review request and a referral ask, timed for the week your client is happiest. Then they move into your past-client care, so the relationship keeps going after the closing table.' },
  { t: 'Every appointment', b: 'Before a listing appointment, you get the comps you picked written up in plain English, along with the questions the seller is likely to ask and how you might answer them. Before a day of showings, you get notes on every home and how it fits your buyer.' },
  { t: 'Every deadline', b: 'Each date in each contract goes on your calendar, and reminders go to the lender, title and your client before anything is due. This is the part a transaction coordinator charges per file for.' },
];

const LADDER = [
  { job: 'Contract deadlines', on: true },
  { job: 'Seller reports', on: true },
  { job: 'Lead and open-house follow-up', on: false },
  { job: 'Review and referral asks', on: false },
  { job: 'Notes to past clients', on: false },
];

const WEEKS = [
  { k: 'Before week one', t: 'Intake', b: 'A short intake about your CRM, your email and calendar, your AI plan and how you like to work.' },
  { k: 'Week one', t: 'Your book', b: 'Connect your accounts, teach it your voice and build your past-client book. You approve your first past-client notes before the session ends.' },
  { k: 'Week two', t: 'Leads', b: 'Lead replies, who to call first, missed-call texts and buyer notes.' },
  { k: 'Week three', t: 'Listings', b: 'Launch materials, Friday seller reports, price-change posts and listing appointment prep.' },
  { k: 'Week four', t: 'Closings and content', b: 'Contract dates, open-house follow-up, review and referral asks, and your market content. You finish with your first Friday report.' },
];

const FAQ = [
  { q: 'Will it send things without asking me?', a: 'Not until you let it. Every job starts by asking, you decide when a job runs on its own, and you can take that back at any time.' },
  { q: 'Will it sound like me?', a: "It learns from emails you've already sent and from every edit you make. Anything that goes to a client goes out under your name." },
  { q: 'Are these real people?', a: "No. It's software we build around your business and set up with you. We watch over it, fix what breaks and improve it every week." },
  { q: 'Do I need to be technical?', a: 'No. If you can sign in to your CRM and your email, you can do this. We go through it together, step by step.' },
  { q: 'Which CRM and email does it work with?', a: 'Gmail, Outlook and Google Calendar connect directly. For a CRM without a direct connection, such as KW Command, we connect it together in week one.' },
  { q: "What happens to my clients' information?", a: 'It stays in your own accounts and your own AI plan. We never sell it or use it for anyone else.' },
  { q: "I already use AI tools, or I've built my own bots.", a: "Bring what you have. We'll look at it together in week one and fit it in." },
  { q: 'What else will I pay for?', a: 'Your AI plan, paid directly to the provider. Nothing else.' },
  { q: "We're a team.", a: "Each agent on the team gets their own seat at a team price, which we'll quote when you request seats." },
];

const Flap: React.FC<{ text: string; delay: number }> = ({ text, delay }) => (
  <span className="ag-flap" aria-hidden="true">
    {text.split('').map((c, i) => (
      <span key={i} className="ag-flap-c" style={{ animationDelay: `${delay + i * 55}ms` }}>{c}</span>
    ))}
  </span>
);

// GoHighLevel only saves a phone given as +<country><number>. US numbers typed as 10 digits get +1.
const e164 = (raw: string) => {
  const d = raw.replace(/\D/g, '');
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith('1')) return `+${d}`;
  return d ? `+${d}` : '';
};

const SeatForm: React.FC = () => {
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch(OFFER.formWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: f.first.trim(), last_name: f.last.trim(), phone: e164(f.phone), email: f.email.trim(),
          source: 'agents-page',
          // /agents?test=1 marks a test: the contact is tagged "test" and the team is not texted.
          ...(new URLSearchParams(window.location.search).has('test') ? { test: 'yes' } : {}),
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setState('sent');
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return <p className="ag-form-done" role="status">Thanks{f.first ? `, ${f.first}` : ''}. You're on the list, and we'll be in touch within one business day.</p>;
  }

  return (
    <form className="ag-form" onSubmit={submit}>
      <div className="ag-form-row">
        <label>First name<input required autoComplete="given-name" value={f.first} onChange={set('first')} /></label>
        <label>Last name<input required autoComplete="family-name" value={f.last} onChange={set('last')} /></label>
      </div>
      <div className="ag-form-row">
        <label>Mobile<input required type="tel" autoComplete="tel" inputMode="tel" value={f.phone} onChange={set('phone')} /></label>
        <label>Email<input required type="email" autoComplete="email" value={f.email} onChange={set('email')} /></label>
      </div>
      <button className="ag-btn ag-btn-signal" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Request my seat'}
      </button>
      {state === 'error'
        ? <p className="ag-form-note" role="alert">That didn't go through. Please try again in a moment.</p>
        : <p className="ag-form-note">We'll be in touch within one business day.</p>}
    </form>
  );
};

export const AgentsPage: React.FC = () => {
  const p = price();
  const root = useRef<HTMLDivElement>(null);
  // Sections fade in as they scroll into view. Without JS (or with reduced motion) everything just shows.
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
  const full = { join: OFFER.join.full, monthly: OFFER.monthly.full };

  return (
    <div className="ag" ref={root}>
      <link rel="stylesheet" precedence="default"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" />
      <style>{CSS + VCSS}</style>

      <header className="ag-top">
        <a className="ag-mark" href="/">eighty5labs</a>
        <a className="ag-top-cta" href="#seat">Request a seat</a>
      </header>

      {/* HERO */}
      <section className="ag-hero">
        <div className="ag-wrap ag-hero-grid">
          <div>
            <p className="ag-eyebrow">For real estate agents and small teams</p>
            <h1 className="ag-h1">The team you'd hire to grow.</h1>
            <p className="ag-lede">
              Every past client, seller, lead and closing gets worked every week, in your voice. It's AI that eighty5labs
              sets up with you and watches over, and nothing goes out until you approve it.
            </p>
            <div className="ag-cta-row">
              <a className="ag-btn ag-btn-ink" href="#seat">Request a seat in the next cohort</a>
              <a className="ag-btn ag-btn-ghost" href="#work">See the team and the price</a>
            </div>
            <p className="ag-hero-trust">
              <img src="/agents/bri.jpg" alt="Bri Lindley" width={34} height={34} />
              <img src="/agents/david.jpg" alt="David Chandler" width={34} height={34} />
              <span>Bri and David run every cohort, live.</span>
            </p>
            <p className="ag-small">{cohortLine()} Four weeks, online, with a small group of agents.</p>
          </div>

          <figure className="ag-board" aria-label="Example: your team's week, by role">
            <div className="ag-board-head">
              <span>Your team this week · AI, run by eighty5labs</span><span className="ag-board-tag">Example</span>
            </div>
            {TEAM.map((t, ti) => (
              <div key={t.role} className="ag-role">
                <p className="ag-role-name">{t.role}</p>
                <ul>
                  {t.rows.map((r, ri) => {
                    const i = ti * 3 + ri;
                    return r.move ? (
                      <li key={r.label} className="ag-board-row is-move">
                        <span className="ag-board-label">{r.label}</span>
                        <span className="ag-move">Your move</span>
                      </li>
                    ) : (
                      <li key={r.label} className="ag-board-row">
                        <span className="ag-board-label">{r.label}{r.note && <small>{r.note}</small>}</span>
                        <span className="ag-board-count">
                          <Flap text={`${r.done}/${r.of}`} delay={300 + i * 120} />
                          <span className="ag-sr">{r.done} of {r.of}</span>
                        </span>
                        <span className="ag-bar"><span style={{ width: `${((r.done ?? 0) / (r.of ?? 1)) * 100}%`, animationDelay: `${400 + i * 120}ms` }} /></span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <figcaption>Example numbers. It works the same way for a book of 40 past clients or 400.</figcaption>
          </figure>
        </div>
      </section>

      {/* THE GAP */}
      <section className="ag-sec">
        <div className="ag-wrap ag-narrow">
          <h2 className="ag-h2">You already know what a great business does.</h2>
          <ol className="ag-skip">
            {SKIPPED.map(s => <li key={s}>{s}</li>)}
          </ol>
          <div className="ag-reveal"><YearChart /></div>
          <p className="ag-body">
            Nobody does all of that alone. The agents who manage it have a team: someone on marketing, someone on client care,
            someone on follow-up and a coordinator on every file. Most agents put off hiring that team for years, and in the
            meantime the work just doesn't happen.
          </p>
          <p className="ag-punch">This is that team, without the hiring.</p>
        </div>
      </section>

      {/* WHAT GETS DONE */}
      <section className="ag-sec ag-sec-alt" id="work">
        <div className="ag-wrap">
          <h2 className="ag-h2">What gets done, every week.</h2>
          <p className="ag-body ag-intro">
            Seven jobs, each one something you would otherwise hire for. All of it goes out as you, so your clients see an
            agent who is on top of everything.
          </p>
          <div className="ag-jobs">
            {JOBS.map((j, i) => (
              <article key={j.t} className={`ag-job ag-reveal ${i === 0 ? 'is-lead' : i === JOBS.length - 1 ? 'is-wide' : ''}`}>
                {React.createElement(MOCKS[i])}
                <span className="ag-job-ico"><Icon name={JOB_ICONS[i]} size={20} /></span>
                <h3>{j.t}</h3>
                <p>{j.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHILE YOU'RE WITH CLIENTS */}
      <section className="ag-photo">
        <img src="/agents/house-irvington.jpg" alt="A craftsman house in Portland's Irvington neighborhood" loading="lazy" />
        <div className="ag-wrap ag-reveal">
          <div>
            <p className="ag-eyebrow" style={{ color: 'var(--signal)' }}>Saturday, 2:14 pm</p>
            <h2>You're opening a door for a buyer.</h2>
            <p>While you're with clients, the rest of the business keeps moving. This is what your team did in the next sixteen minutes. Example only.</p>
          </div>
          <Feed />
        </div>
        <span className="ag-photo-credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Harrigan_House_-_Irvington_HD_-_Portland_Oregon.jpg" rel="noopener" target="_blank">Ipoellet</a>, CC BY-SA 4.0</span>
      </section>

      {/* MEMORY */}
      <section className="ag-sec ag-dark">
        <div className="ag-wrap ag-split">
          <div>
            <h2 className="ag-h2">It remembers what a mass email never could.</h2>
            <p className="ag-body">
              Tell it once that a past client passed away, and every note to that household changes. Tell it two clients
              divorced, and they never get the same card again. Tell it you say "showing" rather than "tour," and you won't see
              the word tour again. It keeps every correction you make, so it sounds more like you each week and doesn't forget
              what you told it.
            </p>
          </div>
          <ul className="ag-notes" aria-label="Examples of saved corrections">
            <li><span>Saved</span>This household: notes go to one name now.</li>
            <li><span>Saved</span>Two separate cards for these two clients.</li>
            <li><span>Saved</span>"Showing," never "tour."</li>
            <li><span>Saved</span>Never contact this address.</li>
          </ul>
        </div>
      </section>

      {/* TRUST LADDER */}
      <section className="ag-sec">
        <div className="ag-wrap ag-split">
          <div>
            <h2 className="ag-h2">It starts by asking. Then it earns the keys.</h2>
            <p className="ag-body">
              On day one it asks before anything goes out. You see each message and either approve it or change it. Once a job
              has proved itself, we show you the record and offer to let it run on its own.
            </p>
            <p className="ag-quote">“Seller reports: 6 of 6 this week, no edits from you in five weeks.”</p>
            <p className="ag-body">
              Say yes, and that job runs itself from then on. Reply “ask me first” at any time, and it goes back to asking.
              Dates and reports earn that trust first. Notes to your past clients come last, because those carry your name and
              your relationships.
            </p>
          </div>
          <ol className="ag-ladder ag-reveal" aria-label="Example: which jobs run on their own">
            {LADDER.map(l => (
              <li key={l.job} className={l.on ? 'is-on' : ''}>
                <span>{l.job}</span>
                <span className={`ag-switch ${l.on ? 'is-on' : ''}`}><b aria-hidden="true" />{l.on ? 'Runs on its own' : 'Asks you first'}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMPARE */}
      <section className="ag-sec ag-sec-alt">
        <div className="ag-wrap">
          <h2 className="ag-h2">What it would take to hire this team.</h2>
          <div className="ag-compare">
            <div className="ag-reveal">
              <h3>Hiring the team</h3>
              <OrgChart hired />
              <ul>
                <li>Recruiting for several roles</li>
                <li>Training each person on how you work</li>
                <li>Payroll every month, busy or not</li>
                <li>Covering vacations, sick days and turnover</li>
                <li>Becoming their manager</li>
              </ul>
            </div>
            <div className="is-us ag-reveal">
              <h3>With eighty5labs</h3>
              <OrgChart />
              <ul>
                <li>Set up in four weeks alongside other agents</li>
                <li>Trained on your book, your voice and your rules</li>
                <li>One monthly price</li>
                <li>Working nights, weekends and holidays</li>
                <li>Managed by us, checked and improved every week</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR WEEKS */}
      <section className="ag-sec">
        <div className="ag-wrap">
          <h2 className="ag-h2">Four weeks, together, online.</h2>
          <p className="ag-body ag-intro">
            You set it up with us in a small group, live and online. Doing it yourself with us on the call is how you come out
            knowing exactly how it runs and how to change it.
          </p>
          <ol className="ag-weeks">
            {WEEKS.map(w => (
              <li key={w.k} className="ag-reveal">
                <span className="ag-week-ico"><Icon name={['clipboard', 'book', 'send', 'home', 'calendar'][WEEKS.indexOf(w)]} /></span>
                <span className="ag-num">{w.k}</span>
                <h3>{w.t}</h3>
                <p>{w.b}</p>
              </li>
            ))}
          </ol>
          <p className="ag-small">Can't make a session? Each one is recorded, and there are office-hours slots for anyone stuck on a login.</p>
        </div>
      </section>

      {/* AFTER */}
      <section className="ag-sec ag-sec-alt">
        <div className="ag-wrap ag-narrow">
          <h2 className="ag-h2">After week four, it keeps getting better.</h2>
          <ul className="ag-after">
            <li className="ag-reveal"><Icon name="video" />Two live group calls a month. One adds the newest job we've built, and the other fixes whatever came up.</li>
            <li className="ag-reveal"><Icon name="sparkle" />Every new job we build is included.</li>
            <li className="ag-reveal"><Icon name="file" />A one-page report every Friday showing what got done, what it learned and what's waiting on you.</li>
            <li className="ag-reveal"><Icon name="lifebuoy" />When it gets stuck, it tells us, and one of us answers.</li>
          </ul>
        </div>
      </section>

      {/* WHO */}
      <section className="ag-sec">
        <div className="ag-wrap ag-founders ag-reveal">
          <div className="ag-faces">
            <img src="/agents/bri.jpg" alt="Bri Lindley" width={112} height={112} loading="lazy" />
            <img src="/agents/david.jpg" alt="David Chandler" width={112} height={112} loading="lazy" />
          </div>
          <div>
            <h2 className="ag-h2" style={{ marginBottom: 14 }}>Who's behind it.</h2>
            <p className="ag-body" style={{ margin: 0 }}>
              We're Bri Lindley and David Chandler. We run our own businesses on systems like this one, and we run every
              cohort call ourselves, so you're never handed off to a help desk.
            </p>
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section className="ag-sec" id="price">
        <div className="ag-wrap ag-narrow">
          <h2 className="ag-h2">The whole package.</h2>
          <div className="ag-price">
            {p.founding && <p className="ag-tag">Founding cohort price</p>}
            <div className="ag-price-nums">
              <div>
                <span className="ag-price-big">{money(p.join)}</span>
                {p.founding && <s>{money(full.join)}</s>}
                <span className="ag-price-unit">to join: the four weeks and everything set up</span>
              </div>
              <div>
                <span className="ag-price-big">{money(p.monthly)}</span>
                {p.founding && <s>{money(full.monthly)}</s>}
                <span className="ag-price-unit">a month, {OFFER.monthlyStarts}</span>
              </div>
            </div>
            <p className="ag-included"><strong>Plus your own AI plan,</strong> which you pay the provider for directly. You own that account, so your
              clients' information and everything it has learned stay with you. We help you choose a plan in week one.</p>
            <a className="ag-btn ag-btn-ink" href="#seat">Request a seat</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ag-sec ag-sec-alt">
        <div className="ag-wrap ag-narrow">
          <h2 className="ag-h2">Questions agents ask</h2>
          <div className="ag-faq">
            {FAQ.map(x => (
              <details key={x.q}>
                <summary>{x.q}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SEAT */}
      <section className="ag-sec ag-dark" id="seat">
        <div className="ag-wrap ag-narrow">
          <h2 className="ag-h2">Request a seat in the next cohort.</h2>
          <p className="ag-body">
            Tell us who you are and we'll send you the details{OFFER.nextCohort ? ` for the cohort starting ${OFFER.nextCohort}` : ' and the next start date'}.
          </p>
          <SeatForm />
        </div>
      </section>

      <footer className="ag-foot">
        <div className="ag-wrap">
          <span>eighty5labs · Portland, Oregon</span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </footer>
    </div>
  );
};

const CSS = `
.ag{--stone:#E8EAE5;--stone2:#DDE1DA;--ink:#101412;--ink2:#373E3A;--muted:#68706B;--board:#0B0F0E;--flap:#171D1B;
  --flapt:#EEEFE7;--signal:#3DDC84;--signalink:#0D5A31;--line:rgba(16,20,18,.13);
  --serif:'Instrument Serif',Georgia,serif;--sans:'Geist',system-ui,sans-serif;--mono:'Geist Mono',ui-monospace,monospace;
  background:var(--stone);color:var(--ink);font-family:var(--sans);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased}
.ag *{box-sizing:border-box}
.ag{position:relative}
.ag::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:50;opacity:.045;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.ag-compare .ag-org{border:0;background:transparent;padding:4px 0 20px;color:inherit}
.ag a{color:inherit}
.ag-wrap{max-width:1180px;margin:0 auto;padding-inline:clamp(20px,4vw,40px)}
.ag-narrow>*{max-width:820px}
.ag-top{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;
  padding:14px clamp(20px,4vw,40px);background:rgba(232,234,229,.86);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.ag-mark{font-weight:600;letter-spacing:-.02em;text-decoration:none;font-size:18px}
.ag-top-cta{font-family:var(--mono);font-size:13px;text-transform:uppercase;letter-spacing:.06em;text-decoration:none;
  border-bottom:1px solid currentColor;padding-bottom:2px}
.ag-hero{padding:clamp(40px,7vw,96px) 0 clamp(64px,8vw,110px)}
.ag-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(32px,5vw,72px);align-items:center}
.ag-eyebrow,.ag-num,.ag-tag{font-family:var(--mono);font-size:12.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.ag-h1{font-family:var(--serif);font-weight:400;font-size:clamp(52px,7.4vw,104px);line-height:.95;letter-spacing:-.025em;margin:18px 0 24px}
.ag-lede{font-size:clamp(18px,1.6vw,21px);color:var(--ink2);max-width:34ch;margin:0 0 32px}
.ag-cta-row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:18px}
.ag-btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:999px;
  font-weight:500;font-size:16px;text-decoration:none;border:1px solid var(--ink);cursor:pointer;font-family:var(--sans);
  transition:transform .2s ease,background .2s ease}
.ag-btn:hover{transform:translateY(-1px)}
.ag-btn:focus-visible,.ag input:focus-visible,.ag summary:focus-visible,.ag-top a:focus-visible{outline:3px solid var(--signal);outline-offset:3px}
.ag-btn-ink{background:var(--ink);color:var(--stone)!important}
.ag-btn-ghost{background:transparent}
.ag-btn-signal{background:var(--signal);color:var(--ink)!important;border-color:var(--signal)}
.ag-btn[disabled]{opacity:.6;cursor:wait}
.ag-small{font-size:14.5px;color:var(--muted);margin:0}
.ag-board{margin:0;background:var(--board);color:var(--flapt);border-radius:18px;padding:22px 22px 16px;
  box-shadow:0 30px 60px -30px rgba(0,0,0,.45)}
.ag-board ul{list-style:none;margin:0;padding:0}
.ag-board-tag{flex:none;border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:2px 8px;color:#B9BFB9}
.ag-board-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;font-family:var(--mono);font-size:11.5px;text-transform:uppercase;
  letter-spacing:.1em;color:#8B938E;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.08)}
.ag-role{padding-top:12px}
.ag-role-name{margin:0 0 2px;font-family:var(--mono);font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--signal)}
.ag-board-row{display:grid;grid-template-columns:1fr auto;gap:5px 14px;align-items:center;padding:8px 0;
  border-bottom:1px solid rgba(255,255,255,.06)}
.ag-board-label small{display:block;font-size:12px;color:#7F8781;margin-top:2px}
.ag-board-row.is-move{background:rgba(245,196,81,.08);border:1px solid rgba(245,196,81,.25);border-radius:8px;padding:8px 10px;margin:6px 0 2px}
.ag-board-row.is-move .ag-board-label{color:var(--flapt)}
.ag-move{font-family:var(--mono);font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#F5C451;white-space:nowrap}
.ag-board-label{font-size:14px;color:#C9CDC6}
.ag-board-count{font-family:var(--mono);font-size:15px}
.ag-flap{display:inline-flex;gap:2px}
.ag-flap-c{display:inline-block;min-width:.72em;text-align:center;background:var(--flap);border-radius:3px;padding:2px 1px;
  animation:ag-flip .5s cubic-bezier(.2,.7,.2,1) both;transform-origin:50% 50%}
@keyframes ag-flip{0%{transform:rotateX(90deg);opacity:0}60%{transform:rotateX(-12deg);opacity:1}100%{transform:rotateX(0)}}
.ag-bar{grid-column:1/-1;height:3px;background:rgba(255,255,255,.07);border-radius:3px;overflow:hidden}
.ag-bar span{display:block;height:100%;background:var(--signal);transform-origin:left;animation:ag-grow 1.1s cubic-bezier(.2,.7,.2,1) both}
@keyframes ag-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.ag-board figcaption{font-size:12.5px;color:#7F8781;padding-top:12px}
.ag-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.ag-sec{padding:clamp(72px,10vw,136px) 0;border-top:1px solid var(--line)}
.ag-sec-alt{background:var(--stone2)}
.ag-dark{background:var(--board);color:var(--flapt);border-top:0}
.ag-dark .ag-body{color:#C9CDC6}
.ag-h2{font-family:var(--serif);font-weight:400;font-size:clamp(38px,4.6vw,62px);line-height:1.02;letter-spacing:-.02em;margin:0 0 28px}
.ag-body{color:var(--ink2);margin:0 0 20px;max-width:62ch}
.ag-intro{margin-bottom:44px}
.ag-punch{font-family:var(--serif);font-size:clamp(28px,3vw,40px);line-height:1.1;margin:28px 0 0}
.ag-skip{list-style:none;padding:0;margin:0 0 36px;counter-reset:s}
.ag-skip li{font-family:var(--serif);font-size:clamp(22px,2.2vw,30px);line-height:1.2;padding:16px 0 16px 48px;
  border-bottom:1px solid var(--line);position:relative;counter-increment:s}
.ag-skip li::before{content:'0' counter(s);position:absolute;left:0;top:22px;font-family:var(--mono);font-size:12px;color:var(--muted)}
.ag-jobs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ag-job{background:var(--stone);border:1px solid var(--line);border-radius:16px;padding:26px}
.ag-job.is-lead,.ag-job.is-wide{grid-column:span 2}
.ag-job.is-lead{background:var(--ink);color:var(--flapt);border-color:var(--ink)}
.ag-job.is-lead p{color:#C9CDC6}
.ag-job.is-lead .ag-num{color:var(--signal)}
.ag-job h3{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.05;margin:10px 0 12px}
.ag-job p{margin:0;color:var(--ink2);font-size:16px}
.ag-split{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(32px,6vw,90px);align-items:center}
.ag-notes{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.ag-notes li{font-family:var(--mono);font-size:14px;background:var(--flap);border:1px solid rgba(255,255,255,.07);border-radius:10px;
  padding:14px 16px;display:flex;gap:14px;align-items:baseline}
.ag-notes span{color:var(--signal);font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.ag-quote{font-family:var(--mono);font-size:15px;background:var(--stone2);border-left:3px solid var(--signal);padding:14px 18px;margin:0 0 20px;border-radius:0 10px 10px 0}
.ag-ladder{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.ag-ladder li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 20px;border-bottom:1px solid var(--line);font-size:16px}
.ag-ladder li:last-child{border-bottom:0}
.ag-pill{font-family:var(--mono);font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;padding:6px 10px;border-radius:999px;
  border:1px solid var(--line);color:var(--muted);white-space:nowrap}
.ag-ladder li.is-on .ag-pill{background:var(--signal);border-color:var(--signal);color:var(--ink)}
.ag-compare{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ag-compare>div{border:1px solid var(--line);border-radius:16px;padding:28px;background:var(--stone)}
.ag-compare .is-us{background:var(--ink);color:var(--flapt);border-color:var(--ink)}
.ag-compare h3{font-family:var(--serif);font-weight:400;font-size:30px;margin:0 0 14px}
.ag-compare ul{margin:0;padding-left:18px}
.ag-compare li{padding:6px 0}
.ag-compare .is-us li::marker{color:var(--signal)}
.ag-weeks{list-style:none;padding:0;margin:0 0 24px;display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
.ag-weeks li{border-top:3px solid var(--ink);padding-top:16px}
.ag-weeks li:first-child{border-top-color:var(--muted)}
.ag-weeks h3{font-family:var(--serif);font-weight:400;font-size:26px;margin:8px 0 8px;line-height:1.05}
.ag-weeks p{margin:0;font-size:15px;color:var(--ink2)}
.ag-after{list-style:none;padding:0;margin:0}
.ag-after li{font-size:clamp(18px,1.6vw,21px);padding:18px 0 18px 38px;border-bottom:1px solid var(--line);position:relative}
.ag-price{background:var(--ink);color:var(--flapt);border-radius:22px;padding:clamp(26px,4vw,44px)}
.ag-price .ag-tag{color:var(--signal);margin:0 0 18px}
.ag-price-nums{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:26px;padding-bottom:26px;border-bottom:1px solid rgba(255,255,255,.1)}
.ag-price-big{font-family:var(--serif);font-size:clamp(52px,6vw,76px);line-height:1;display:inline-block;margin-right:12px}
.ag-price s{font-family:var(--mono);color:#7F8781;font-size:16px}
.ag-price-unit{display:block;color:#C9CDC6;font-size:15px;margin-top:8px}
.ag-included{color:#C9CDC6;font-size:15.5px;margin:0 0 14px}
.ag-included strong{color:var(--flapt);font-weight:500}
.ag-price .ag-btn-ink{background:var(--signal);color:var(--ink)!important;border-color:var(--signal);margin-top:10px}
.ag-faq details{border-bottom:1px solid var(--line);padding:4px 0}
.ag-faq summary{cursor:pointer;list-style:none;font-size:19px;font-weight:500;padding:18px 40px 18px 0;position:relative}
.ag-faq summary::-webkit-details-marker{display:none}
.ag-faq summary::after{content:'+';position:absolute;right:4px;top:14px;font-family:var(--mono);font-size:22px;color:var(--muted)}
.ag-faq details[open] summary::after{content:'–'}
.ag-faq p{margin:0 0 20px;color:var(--ink2);max-width:62ch}
.ag-form{display:grid;gap:14px;margin-top:28px}
.ag-form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ag-form label{display:grid;gap:6px;font-family:var(--mono);font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#9AA29C}
.ag-form input{font:inherit;font-family:var(--sans);font-size:17px;text-transform:none;letter-spacing:0;color:var(--flapt);
  background:var(--flap);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:14px 14px;min-height:52px}
.ag-form .ag-btn{justify-self:start;margin-top:6px}
.ag-form-note{font-size:14px;color:#9AA29C;margin:0}
.ag-form-done{font-family:var(--serif);font-size:30px;margin-top:24px}
.ag-foot{padding:28px 0;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
.ag-foot .ag-wrap{display:flex;gap:20px;flex-wrap:wrap}
@media (max-width:900px){
  .ag-hero-grid,.ag-split{grid-template-columns:1fr}
  .ag-jobs{grid-template-columns:1fr 1fr}
  .ag-job.is-wide{grid-column:auto}
  .ag-weeks{grid-template-columns:1fr;gap:0}
  .ag-weeks li{padding:16px 0 20px}
}
@media (max-width:620px){
  .ag{font-size:16px}
  .ag-jobs,.ag-compare,.ag-form-row,.ag-price-nums{grid-template-columns:1fr}
  .ag-job.is-lead,.ag-job.is-wide{grid-column:auto}
  .ag-board{padding:18px 16px 12px}
  .ag-cta-row .ag-btn{width:100%}
  .ag-skip li{padding-left:40px}
}
@media (prefers-reduced-motion:reduce){.ag-flap-c,.ag-bar span{animation:none}.ag-btn{transition:none}}
`;
