// Single source of truth for per-route SEO metadata.
// Used by the client (usePageMeta), the server entry and the build scripts.
import { POSTS, postByPath } from './posts';

export interface PageMeta {
  title: string;
  description: string;
  /** Keep the page out of search indexes (and out of the sitemap). */
  noindex?: boolean;
}

export const BASE = 'eighty5labs';
export const SITE_URL = 'https://www.eighty5labs.com';

const STATIC_META: Record<string, PageMeta> = {
  '/': {
    title: `${BASE} | AI Operating System for Local Business`,
    description: 'eighty5labs closes the visibility, lead capture, and conversion gaps for local service businesses using AI. Get found in AI search. Dominate Google Maps. Never miss a call.',
  },
  '/services': {
    title: `AI Services for Local Business — Content, Voice, Reviews & Automation | ${BASE}`,
    description: 'Six AI-powered services that close every revenue gap: Content AI for search visibility, Voice AI for 24/7 call handling, Reputation AI for reviews, plus capture, workflow, and conversion automation.',
  },
  '/pricing': {
    title: `Pricing — Month-to-Month AI Plans for Local Business | ${BASE}`,
    description: 'Flexible month-to-month pricing for eighty5.OS. No long-term contracts. AI search visibility, voice AI, review automation, and marketing automation included. Free Visibility Audit available.',
  },
  '/audit': {
    title: `Free Visibility Audit — Find Your Revenue Gaps in 1 Hour | ${BASE}`,
    description: 'Get a free AI Visibility Audit showing your Map Pack position, review velocity, AI search presence, and conversion gaps vs. competitors. Results in 1 hour.',
  },
  '/industries': {
    title: `Industries We Serve — HVAC, Med Spa, Legal, Real Estate & More | ${BASE}`,
    description: 'eighty5labs serves HVAC, plumbing, dental, med spa, law firms, real estate, mortgage, and other local service businesses with industry-specific AI automation.',
  },
  '/homeservices': {
    title: `AI for HVAC & Home Services — Never Miss a Call Again | ${BASE}`,
    description: 'AI-powered tools built for HVAC, plumbing, electrical, and home service companies. Voice AI answers every call, review automation builds your reputation, and AI search gets you found.',
  },
  '/medical': {
    title: `AI for Med Spas & Medical Practices — Automate Booking & Reviews | ${BASE}`,
    description: 'AI tools for med spas, wellness clinics, and medical practices. Automate appointment booking, review management, and patient follow-up with eighty5.OS.',
  },
  '/legal': {
    title: `AI for Law Firms — Capture After-Hours Leads Automatically | ${BASE}`,
    description: 'Voice AI captures every after-hours inquiry, qualifies by practice area, and books consultations before competing firms open. Built for personal injury, family law, and criminal defense.',
  },
  '/agents': {
    title: `Your AI Team for Real Estate Agents | ${BASE}`,
    description: 'Past-client check-ins, seller updates, instant lead replies and more, done every week in your voice by an AI team that eighty5labs builds, runs and keeps improving.',
    noindex: true,
  },
  '/agents/promise': {
    title: `The Up-and-Running Promise | ${BASE}`,
    description: 'How the eighty5labs AI team promise works.',
    noindex: true,
  },
  '/agents/welcome': {
    title: `Welcome to your team | ${BASE}`,
    description: 'What happens next after you join.',
    noindex: true,
  },
  '/realestate': {
    title: `AI for Real Estate Agents — Speed-to-Lead That Wins Deals | ${BASE}`,
    description: 'AI-powered lead capture and follow-up for real estate agents. Respond to inquiries in seconds, automate showing requests, and never miss a buyer or seller lead.',
  },
  '/mortgage': {
    title: `AI for Mortgage Lenders — Automate Follow-Up & Convert More Leads | ${BASE}`,
    description: 'AI automation for mortgage lenders and loan officers. Automated rate inquiries, follow-up sequences, review management, and 24/7 voice AI that qualifies borrowers.',
  },
  '/about': {
    title: `About eighty5labs — Portland AI Company for Local Business | ${BASE}`,
    description: 'eighty5labs is a Portland, Oregon-based AI company building the operating system for local service businesses. We close the visibility, capture, and conversion gaps with AI.',
  },
  '/blog': {
    title: `Blog — AI Marketing Insights for Local Business | ${BASE}`,
    description: 'Insights on AI search visibility, answer engine optimization, voice AI, review management, and marketing automation for local service businesses.',
  },
  '/work': {
    title: `Our Work — Websites Built for Local Businesses | ${BASE}`,
    description: 'Live websites eighty5labs has designed and built: real estate, mortgage, home services, event venues, and more. Every site custom-designed and wired into AI-powered lead capture.',
  },
  '/glossary': {
    title: `AI Marketing Glossary — Terms & Definitions | ${BASE}`,
    description: 'Comprehensive glossary of AI marketing, AEO, GEO, voice AI, and local SEO terms. Understand the language of AI-powered business growth.',
  },
  '/resources': {
    title: `Resources — Guides, Templates & Tools for Local Business AI | ${BASE}`,
    description: 'Free guides, templates, and tools to help local service businesses leverage AI for search visibility, lead capture, and revenue growth.',
  },
  '/optin': {
    title: `Subscribe — AI Insights for Local Business | ${BASE}`,
    description: 'Get weekly AI marketing insights, strategies, and tools delivered to your inbox. Built for local service business owners.',
  },
  '/privacy': {
    title: `Privacy Policy | ${BASE}`,
    description: 'eighty5labs privacy policy. How we collect, use, and protect your data.',
  },
  '/terms': {
    title: `Terms and Conditions | ${BASE}`,
    description: 'eighty5labs terms and conditions for use of our services and website.',
  },
};

// /blog has no posts until a file exists in content/posts/: keep the empty index out of search.
const BLOG_INDEX: PageMeta = { ...STATIC_META['/blog'], noindex: POSTS.length === 0 };

export const PAGE_META: Record<string, PageMeta> = {
  ...STATIC_META,
  '/blog': BLOG_INDEX,
  ...Object.fromEntries(POSTS.map(p => [p.path, {
    title: `${p.title} | ${BASE}`,
    description: p.description,
  } as PageMeta])),
};

export { postByPath };

export const NOT_FOUND_META: PageMeta = {
  title: `Page not found | ${BASE}`,
  description: 'This page does not exist.',
};

/** Canonical URL for a path. The home page keeps its trailing slash. */
export const canonicalFor = (pathname: string): string =>
  pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;
