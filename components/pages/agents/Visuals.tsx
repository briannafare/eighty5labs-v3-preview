import React from 'react';

// Visuals for /agents: icons, the "what your client receives" mockups, the year chart,
// the live feed and the two team diagrams. All example content, labelled on the page.

const P: Record<string, React.ReactNode> = {
  care: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  send: <><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4z" /></>,
  megaphone: <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15 9a4 4 0 0 1 0 6" /><path d="M18 6a8 8 0 0 1 0 12" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>,
  chart: <><path d="M3 3v18h18" /><path d="M7 15v3M12 10v8M17 6v12" /></>,
  home: <><path d="M3 10 12 3l9 7v11H3z" /><path d="M9 21v-7h6v7" /></>,
  message: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></>,
  star: <><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></>,
  clipboard: <><rect x="5" y="4" width="14" height="18" rx="2" /><path d="M9 2h6v4H9z" /><path d="M9 12h6M9 16h4" /></>,
  video: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-4v12l-6-4" /></>,
  sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8M8 17h5" /></>,
  lifebuoy: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" /></>,
  key: <><circle cx="7.5" cy="15.5" r="4.5" /><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2" /></>,
  user: <><circle cx="12" cy="7" r="3.5" /><path d="M5 21c0-3.9 3.1-6 7-6s7 2.1 7 6" /></>,
  book: <><path d="M4 4h11a3 3 0 0 1 3 3v14H7a3 3 0 0 1-3-3z" /><path d="M18 18H7a3 3 0 0 0-3 3" /></>,
};

export const Icon: React.FC<{ name: keyof typeof P | string; size?: number }> = ({ name, size = 22 }) => (
  <svg className="ag-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[name]}</svg>
);

/* ---------- What your client receives: one mockup per job ---------- */

const Mail: React.FC = () => (
  <div className="mk mk-mail">
    <div className="mk-mail-top"><span>To: Dana &amp; Chris</span><span>Tue 9:12</span></div>
    <p className="mk-subj">A house on your street just sold</p>
    <p className="mk-txt">Hi Dana and Chris, the blue craftsman three doors down closed this week. Happy to tell you what it means for yours…</p>
    <span className="mk-chip">Sent as you</span>
  </div>
);

const Report: React.FC = () => {
  const days = [1, 3, 0, 2, 4, 6, 5];
  return (
    <div className="mk mk-report">
      <div className="mk-mail-top"><span>Friday update · Maple St</span><span>Week 3</span></div>
      <div className="mk-bars" aria-hidden="true">
        {days.map((d, i) => <span key={i} style={{ height: `${12 + d * 9}px` }} />)}
      </div>
      <div className="mk-bar-x"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
      <div className="mk-quotes"><span>"Loved the kitchen"</span><span>"Asked about the roof"</span></div>
    </div>
  );
};

const Listing: React.FC = () => (
  <div className="mk mk-listing">
    <div className="mk-flyer">
      <img src="/agents/house-irvington-sm.jpg" alt="" loading="lazy" />
      <span>Just listed</span>
    </div>
    <div className="mk-list-side">
      <p className="mk-txt"><strong>MLS remarks</strong><span>498/500</span></p>
      <p className="mk-txt"><strong>Social posts</strong><span>3 ready</span></p>
      <p className="mk-txt"><strong>List email</strong><span>Ready</span></p>
      <p className="mk-txt"><strong>Shot list</strong><span>22 shots</span></p>
    </div>
  </div>
);

const Texts: React.FC = () => (
  <div className="mk mk-texts">
    <span className="mk-flag">Call first</span>
    <p className="mk-in">Is the house on Alder still available? We're pre-approved.</p>
    <p className="mk-out">Hi Jordan, it is. Saturday at 11 or Sunday at 2 work for a showing?</p>
  </div>
);

const Review: React.FC = () => (
  <div className="mk mk-review">
    <div className="mk-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <Icon key={i} name="star" size={18} />)}</div>
    <p className="mk-txt">Two weeks in the new house. Would you share how it went? It helps the next family find me.</p>
    <p className="mk-txt mk-dim">And if someone you know is thinking about a move, I'd love an introduction.</p>
  </div>
);

const Comps: React.FC = () => (
  <div className="mk mk-comps">
    <table>
      <thead><tr><th>Sold nearby</th><th>$/sq ft</th><th>Days</th></tr></thead>
      <tbody>
        <tr><td>NE 21st</td><td>$412</td><td>9</td></tr>
        <tr><td>NE Knott</td><td>$398</td><td>14</td></tr>
        <tr><td>NE 18th</td><td>$431</td><td>6</td></tr>
      </tbody>
    </table>
    <p className="mk-txt mk-dim">Likely question: "Why not list higher?" Your answer is ready.</p>
  </div>
);

const Deadlines: React.FC = () => {
  const marks: Record<number, string> = { 6: 'Inspection', 11: 'Appraisal', 20: 'Loan', 28: 'Closing' };
  return (
    <div className="mk mk-cal">
      <div className="mk-cal-grid">
        {Array.from({ length: 28 }, (_, i) => i + 1).map(d => (
          <span key={d} className={marks[d] ? 'is-mark' : ''} title={marks[d]}>{d}</span>
        ))}
      </div>
      <p className="mk-txt mk-dim">Appraisal Monday. Reminder sent to the lender and title.</p>
    </div>
  );
};

export const MOCKS = [Mail, Report, Listing, Texts, Review, Comps, Deadlines];
export const JOB_ICONS = ['mail', 'chart', 'home', 'message', 'star', 'clipboard', 'calendar'];

/* ---------- The year chart ---------- */

const HAND = [5, 3, 4, 2, 2, 1, 1, 1, 2, 3, 6, 40];
const TEAM = [33, 34, 33, 33, 34, 33, 33, 34, 33, 33, 34, 35];
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export const YearChart: React.FC = () => {
  const W = 560, H = 220, pad = 28, max = 45;
  const x = (i: number) => pad + i * ((W - pad * 2) / 11);
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const path = (s: number[]) => s.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <figure className="ag-chart">
      <figcaption className="ag-chart-head">
        <span>Share of your past clients who hear from you, by month</span>
        <span className="ag-legend"><i className="is-hand" />By hand <i className="is-team" />With your team</span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustration: by hand, most months reach almost no past clients and December spikes; with the team, about a third every month.">
        {[0, 15, 30, 45].map(v => <g key={v}><line x1={pad} x2={W - pad} y1={y(v)} y2={y(v)} className="ag-grid" /><text x={4} y={y(v) + 4}>{v}%</text></g>)}
        <path d={path(HAND)} className="ag-line is-hand" pathLength={1} />
        <path d={path(TEAM)} className="ag-line is-team" pathLength={1} />
        {MONTHS.map((m, i) => <text key={i} x={x(i)} y={H - 6} textAnchor="middle">{m}</text>)}
      </svg>
      <p className="ag-chart-note">An illustration, not a measurement: by hand, most of the year goes quiet and the holiday cards carry December.</p>
    </figure>
  );
};

/* ---------- The live feed beside the photo ---------- */

const FEED = [
  ['2:14', 'Seller report drafted for Maple St'],
  ['2:16', 'Skipped the Hendersons, as you asked'],
  ['2:21', 'New lead answered in your voice'],
  ['2:27', 'Closing-anniversary note to Dana and Chris'],
  ['2:30', 'Title reminded: appraisal is Monday'],
];

export const Feed: React.FC = () => (
  <ol className="ag-feed">
    {FEED.map(([t, s], i) => (
      <li key={t} style={{ animationDelay: `${300 + i * 450}ms` }}><span>{t}</span>{s}</li>
    ))}
  </ol>
);

/* ---------- Hire it vs run it ---------- */

const ROLES = [['care', 'Client care'], ['send', 'Follow-up'], ['megaphone', 'Marketing'], ['calendar', 'Coordinator']];

export const OrgChart: React.FC<{ hired?: boolean }> = ({ hired }) => (
  <div className={`ag-org ${hired ? 'is-hired' : 'is-run'}`}>
    <div className="ag-org-top"><Icon name="user" size={18} /> You</div>
    <div className="ag-org-lines" aria-hidden="true" />
    <div className="ag-org-row">
      {ROLES.map(([ic, label]) => (
        <div key={label} className="ag-org-node">
          <Icon name={ic} size={18} />
          <span>{label}</span>
          <small>{hired ? 'A hire to recruit, train and pay' : 'Running, checked weekly'}</small>
        </div>
      ))}
    </div>
  </div>
);

export const VCSS = `
.ag-ico{flex:none}
.mk{background:var(--stone);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:18px;font-size:13.5px;line-height:1.45;color:var(--ink);min-height:150px}
.ag-job.is-lead .mk,.ag-job.is-wide .mk{background:#1A201E;border-color:rgba(255,255,255,.08);color:var(--flapt)}
.mk-mail-top{display:flex;justify-content:space-between;font-family:var(--mono);font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px}
.ag-job .mk p{color:inherit;font-size:13.5px;margin:0 0 6px}
.ag-job .mk p.mk-out{color:var(--flapt);margin:0}
.ag-job .mk p.mk-in{margin:0}
.mk-subj{font-weight:600;margin:0 0 4px}
.mk-txt{margin:0 0 6px;color:inherit;font-size:13.5px}
.mk-dim{opacity:.7}
.mk-chip{display:inline-block;font-family:var(--mono);font-size:10.5px;text-transform:uppercase;letter-spacing:.06em;background:var(--signal);color:var(--ink);border-radius:999px;padding:3px 8px;margin-top:4px}
.mk-bars{display:flex;align-items:flex-end;gap:7px;height:70px;margin:6px 0 4px}
.mk-bars span{flex:1;background:var(--ink);border-radius:3px 3px 0 0;opacity:.85}
.mk-bar-x{display:flex;gap:7px;font-family:var(--mono);font-size:10px;color:var(--muted)}
.mk-bar-x span{flex:1;text-align:center}
.mk-quotes{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.mk-quotes span{background:var(--stone2);border-radius:999px;padding:3px 9px;font-size:12px}
.mk-listing{display:grid;grid-template-columns:1.1fr 1fr;gap:14px;align-items:center}
.mk-flyer{position:relative;border-radius:8px;overflow:hidden;aspect-ratio:4/3}
.mk-flyer img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.85) contrast(1.02)}
.mk-flyer span{position:absolute;left:8px;bottom:8px;background:var(--ink);color:var(--stone);font-family:var(--mono);font-size:10px;text-transform:uppercase;letter-spacing:.08em;padding:3px 7px;border-radius:4px}
.mk-list-side .mk-txt{display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid var(--line);padding-bottom:5px;font-size:12.5px}
.mk-list-side .mk-txt strong{font-weight:500}
.mk-texts{display:flex;flex-direction:column;gap:8px;position:relative}
.mk-in,.mk-out{margin:0;max-width:85%;padding:9px 12px;border-radius:16px;font-size:13.5px}
.mk-in{background:var(--stone2);border-bottom-left-radius:4px}
.mk-out{align-self:flex-end;background:var(--ink);color:var(--flapt);border-bottom-right-radius:4px}
.mk-flag{align-self:flex-start;font-family:var(--mono);font-size:10.5px;text-transform:uppercase;letter-spacing:.06em;color:#7A5A00;background:#F5C451;border-radius:999px;padding:3px 8px}
.mk-stars{display:flex;gap:3px;color:#E0A92B;margin-bottom:8px}
.mk-stars svg{fill:#F5C451;stroke:#C98F12}
.mk-comps table{width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:8px}
.mk-comps th{font-family:var(--mono);font-weight:400;font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);text-align:left;padding:0 0 6px}
.mk-comps td{padding:5px 0;border-top:1px solid var(--line)}
.mk-cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:10px}
.mk-cal-grid span{text-align:center;font-family:var(--mono);font-size:11px;padding:5px 0;border-radius:5px;color:inherit;opacity:.65}
.mk-cal-grid span.is-mark{background:var(--signal);color:var(--ink);opacity:1;font-weight:500}
.ag-job-ico{display:inline-flex;width:36px;height:36px;border-radius:10px;align-items:center;justify-content:center;background:var(--stone2);color:var(--ink);margin-bottom:10px}
.ag-job.is-lead .ag-job-ico,.ag-job.is-wide .ag-job-ico{background:rgba(61,220,132,.14);color:var(--signal)}
.ag-chart{margin:36px 0 8px;background:var(--stone2);border:1px solid var(--line);border-radius:16px;padding:20px}
.ag-chart-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-family:var(--mono);font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:10px}
.ag-legend{display:inline-flex;align-items:center;gap:8px}
.ag-legend i{display:inline-block;width:18px;height:3px;border-radius:2px;margin-left:8px}
.ag-legend i.is-hand{background:#9AA29C}.ag-legend i.is-team{background:var(--signal)}
.ag-chart svg{width:100%;height:auto;display:block;overflow:visible}
.ag-chart text{font-family:var(--mono);font-size:10px;fill:var(--muted)}
.ag-grid{stroke:var(--line);stroke-width:1}
.ag-line{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.ag-line.is-hand{stroke:#9AA29C}.ag-line.is-team{stroke:var(--signal)}
.ag-js .ag-reveal .ag-line{stroke-dashoffset:1;transition:stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)}
.ag-js .ag-reveal.is-in .ag-line{stroke-dashoffset:0}
.ag-js .ag-reveal.is-in .ag-line.is-team{transition-delay:.5s}
.ag-chart-note{font-size:13px;color:var(--muted);margin:10px 0 0}
.ag-photo{position:relative;min-height:560px;display:flex;align-items:flex-end;color:var(--flapt);overflow:hidden;background:var(--board)}
.ag-photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.8) brightness(.78)}
.ag-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,15,14,.86) 0%,rgba(11,15,14,.45) 55%,rgba(11,15,14,.2) 100%)}
.ag-photo .ag-wrap{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:1fr minmax(280px,420px);gap:40px;align-items:end;padding-block:72px}
.ag-photo h2{font-family:var(--serif);font-weight:400;font-size:clamp(36px,4.4vw,58px);line-height:1.02;margin:0 0 14px}
.ag-photo p{color:#D6D9D2;max-width:44ch;margin:0}
.ag-feed{list-style:none;margin:0;padding:16px;background:rgba(11,15,14,.62);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.12);border-radius:16px}
.ag-feed li{display:flex;gap:12px;padding:9px 2px;border-bottom:1px solid rgba(255,255,255,.08);font-size:14.5px}
.ag-feed li:last-child{border-bottom:0}
.ag-feed li span{font-family:var(--mono);font-size:12px;color:var(--signal);min-width:34px;padding-top:2px}
.ag-js .ag-reveal .ag-feed li{opacity:0;transform:translateY(8px)}
.ag-js .ag-reveal.is-in .ag-feed li{animation:ag-rise .5s cubic-bezier(.2,.7,.2,1) both}
@keyframes ag-rise{to{opacity:1;transform:none}}
.ag-photo-credit{position:absolute;right:12px;bottom:8px;z-index:1;font-size:10.5px;color:rgba(255,255,255,.55)}
.ag-photo-credit a{color:inherit}
.ag-org{border-radius:16px;padding:22px 18px;border:1px solid var(--line);background:var(--stone)}
.ag-org.is-run{background:var(--ink);color:var(--flapt);border-color:var(--ink)}
.ag-org-top{width:max-content;margin:0 auto;display:flex;gap:8px;align-items:center;padding:8px 14px;border-radius:999px;border:1px solid currentColor;font-weight:500}
.ag-org-lines{height:22px;width:76%;margin:0 auto;border:1px solid currentColor;border-bottom:0;border-top:0;opacity:.35;position:relative}
.ag-org-lines::before{content:'';position:absolute;left:50%;top:-1px;height:12px;border-left:1px solid currentColor}
.ag-org-lines::after{content:'';position:absolute;left:0;right:0;top:11px;border-top:1px solid currentColor}
.ag-org-row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ag-org-node{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:12px 6px;border-radius:12px;border:1px dashed var(--line);font-size:14px}
.ag-org.is-run .ag-org-node{border:1px solid rgba(61,220,132,.35);background:rgba(61,220,132,.07)}
.ag-org.is-run .ag-org-node svg{color:var(--signal)}
.ag-org-node small{font-size:11.5px;opacity:.7;line-height:1.3}
.ag-switch{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);white-space:nowrap}
.ag-switch b{width:36px;height:20px;border-radius:999px;background:var(--stone2);border:1px solid var(--line);position:relative;transition:background .4s}
.ag-switch b::after{content:'';position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .4s cubic-bezier(.2,.7,.2,1)}
.ag-switch.is-on{color:var(--ink)}
.ag-switch.is-on b{background:var(--signal);border-color:var(--signal)}
.ag-switch.is-on b::after{transform:translateX(16px)}
.ag-js .ag-reveal:not(.is-in) .ag-switch.is-on b{background:var(--stone2);border-color:var(--line)}
.ag-js .ag-reveal:not(.is-in) .ag-switch.is-on b::after{transform:none}
.ag-founders{display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:center}
.ag-faces{display:flex}
.ag-faces img{width:112px;height:112px;border-radius:50%;object-fit:cover;object-position:top center;border:4px solid var(--stone)}
.ag-faces img+img{margin-left:-22px}
.ag-hero-trust{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:14.5px;color:var(--ink2)}
.ag-hero-trust img{width:34px;height:34px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid var(--stone)}
.ag-hero-trust img+img{margin-left:-12px}
.ag-week-ico{display:inline-flex;color:var(--ink);margin-bottom:6px}
.ag-after li .ag-ico{position:absolute;left:0;top:20px;color:var(--signal)}
.ag-js .ag-reveal{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}
.ag-js .ag-reveal.is-in{opacity:1;transform:none}
@media (max-width:900px){
  .ag-photo .ag-wrap{grid-template-columns:1fr;gap:28px}
  .ag-photo{min-height:0}
  .ag-org-row{grid-template-columns:1fr 1fr}
  .ag-founders{grid-template-columns:1fr}
}
@media (max-width:620px){.mk-listing{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){
  .ag-js .ag-reveal,.ag-js .ag-reveal .ag-feed li{opacity:1;transform:none;transition:none;animation:none}
  .ag-js .ag-reveal .ag-line{stroke-dashoffset:0;transition:none}
}
`;
