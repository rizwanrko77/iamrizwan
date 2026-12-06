/*
 * Cal.com pop-up booking.
 * Loads Cal's embed script once (on first use or when warmed up), then opens
 * the "introduction" event in a pop-up over the site. If the script can't load,
 * it falls back to opening the Cal.com page in a new tab.
 */

import { site } from './site';
import { track } from './analytics';

const CAL_ORIGIN = 'https://app.cal.com';
const EMBED_SRC = 'https://app.cal.com/embed/embed.js';
const NAMESPACE = 'introduction';

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns: Record<string, (...args: unknown[]) => void>;
  q: unknown[];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

let initialised = false;

/* Cal.com's standard loader, rewritten from their embed snippet */
function installLoader() {
  if (window.Cal) return;
  const push = (api: { q: unknown[] }, args: unknown) => api.q.push(args);

  const cal = function (...args: unknown[]) {
    const self = window.Cal!;
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q || [];
      const script = document.createElement('script');
      script.src = EMBED_SRC;
      script.async = true;
      document.head.appendChild(script);
      self.loaded = true;
    }
    if (args[0] === 'init') {
      const namespace = args[1];
      if (typeof namespace === 'string') {
        const api = Object.assign((...a: unknown[]) => push(api, a), { q: [] as unknown[] });
        self.ns[namespace] = self.ns[namespace] || api;
        push(self.ns[namespace] as unknown as { q: unknown[] }, args);
        push(self, ['initNamespace', namespace]);
      } else {
        push(self, args);
      }
      return;
    }
    push(self, args);
  } as CalApi;

  cal.q = [];
  cal.ns = {};
  window.Cal = cal;
}

/** Load Cal.com in the background so the pop-up opens instantly later. */
export function initCal() {
  if (initialised || typeof window === 'undefined') return;
  initialised = true;
  installLoader();
  window.Cal!('init', NAMESPACE, { origin: CAL_ORIGIN });
  window.Cal!.ns[NAMESPACE]('ui', {
    theme: 'light',
    hideEventTypeDetails: false,
    layout: 'month_view',
    cssVarsPerTheme: { light: { 'cal-brand': '#141413' } },
  });
}

/** Answers from the contact form, used to prefill Cal.com's booking questions. */
export type BookingPrefill = {
  name?: string;
  email?: string;
  website?: string;
  about?: string;
  customers?: string;
  salesTeam?: string;
  notes?: string;
  team?: string[];
};

/*
 * Cal.com booking question identifiers for the "introduction" event.
 * If a question is renamed in Cal.com (Event > Advanced > edit question),
 * update its identifier here.
 */
const CAL_FIELDS: Record<Exclude<keyof BookingPrefill, 'team'>, string> = {
  name: 'name',
  email: 'email',
  website: 'Product-Business-website',
  about: 'About-your-product-business',
  customers: 'Do-you-have-real-customers',
  salesTeam: 'Do-you-have-exiting-sales-team',
  notes: 'notes',
};

function prefillConfig(prefill: BookingPrefill = {}) {
  const config: Record<string, string | string[]> = {};
  for (const [key, calName] of Object.entries(CAL_FIELDS)) {
    const value = prefill[key as keyof typeof CAL_FIELDS]?.trim();
    if (value) config[calName] = value;
  }
  if (prefill.team?.length) config.guests = prefill.team;
  return config;
}

/** Open the booking pop-up, optionally prefilled with the contact form answers. */
export function openBooking(prefill?: BookingPrefill) {
  track('booking_open');
  try {
    initCal();
    window.Cal!.ns[NAMESPACE]('modal', {
      calLink: site.calLink,
      config: { layout: 'month_view', theme: 'light', ...prefillConfig(prefill) },
    });
  } catch {
    window.open(`${site.cal}/${NAMESPACE}`, '_blank', 'noopener,noreferrer');
  }
}
