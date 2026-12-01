// Everything on /agents that changes between cohorts lives here.
// Edit a number or a date, push, and the whole page updates.

export const OFFER = {
  // true = show the founding price, with the later price crossed out next to it.
  foundingActive: true,

  // Founding members: no setup fee, a lower monthly, locked while they stay. Later members pay both.
  setup: { full: 1500, founding: 0 },
  monthly: { full: 995, founding: 497 },

  // The day the founding price ends, in words. Shown wherever the price is.
  foundingEnds: 'December 31',

  // GoHighLevel payment link for the founding monthly (built by ~/brain/assets/eighty5labs/agent-bots/ghl_team_checkout.py).
  checkout: 'https://links.eighty5labs.com/payment-link/6b0e5b5b906a8b62055db536',

  // ClickFunnels-style add-ons (built by ~/brain/assets/eighty5labs/agent-bots/ghl_addons_checkout.py).
  // Order bump: a checkbox on the order step. The checkout link switches to the one that includes it.
  bump: {
    name: 'Listing Appointment Roleplay pack', price: 49,
    line: 'Five practice sessions for your listing presentation and the objections sellers raise, each scored with notes on what to change.',
    anchor: 'Coaching programs that include roleplay start around $749 a month.',
    checkout: 'https://links.eighty5labs.com/payment-link/6b0e6131906a8b62055db540',
  },
  // One offer right after payment, at the top of the welcome page.
  upsell: {
    name: 'Local search and AI visibility', price: 149,
    line: 'Your Google Business Profile and listings kept clean, plus a monthly check of whether ChatGPT and other AI tools recommend you when buyers and sellers ask for an agent in your city. We draft every fix for you.',
    anchor: 'Local search agencies charge $499 a month for the profile work alone.',
    checkout: 'https://links.eighty5labs.com/payment-link/6b0e6132906a8b62055db541',
  },

  // GoHighLevel inbound webhook: step one of the order form (name, mobile, email) lands here first.
  formWebhook: 'https://services.leadconnectorhq.com/hooks/n21oYUwglqe3bTsxL2RS/webhook-trigger/boO5kjiOSIPPQzQHz2aW',
};

export const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export const price = () => {
  const f = OFFER.foundingActive;
  const setup = f ? OFFER.setup.founding : OFFER.setup.full;
  const monthly = f ? OFFER.monthly.founding : OFFER.monthly.full;
  return { setup, monthly, founding: f };
};
