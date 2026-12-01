// Everything on /agents that changes between cohorts lives here.
// Edit a number or a date, push, and the whole page updates.

export const OFFER = {
  // true = show the founding price, with the full price crossed out next to it.
  foundingActive: true,

  // One package, one price. No per-listing or add-on fees.
  join: { full: 1995, founding: 1500 },    // the four weeks of group onboarding
  monthly: { full: 1495, founding: 995 },  // everything after week four

  // When the monthly starts, in words. Shown under the price.
  monthlyStarts: 'after your four weeks',

  // Next cohort start, e.g. 'January 12, 2027'. Leave null until it's set.
  nextCohort: null as string | null,

  // GoHighLevel inbound webhook that receives seat requests.
  formWebhook: 'https://services.leadconnectorhq.com/hooks/n21oYUwglqe3bTsxL2RS/webhook-trigger/boO5kjiOSIPPQzQHz2aW',
};

export const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export const price = () => {
  const f = OFFER.foundingActive;
  const join = f ? OFFER.join.founding : OFFER.join.full;
  const monthly = f ? OFFER.monthly.founding : OFFER.monthly.full;
  return { join, monthly, yearly: monthly * 12, founding: f };
};

export const cohortLine = () =>
  OFFER.nextCohort ? `Next cohort starts ${OFFER.nextCohort}.` : 'Next cohort dates are coming soon.';
