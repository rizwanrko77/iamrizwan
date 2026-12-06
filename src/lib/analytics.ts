/*
 * Sends a conversion event to Google Analytics (or Tag Manager), whichever
 * the site loaded. Does nothing when neither is set up, e.g. in development.
 *
 * Events sent (each with the page it happened on):
 *   conversation_open   the "Start conversation" pop-up opened
 *   email_choice        an email option picked: to (rizwan | client slug), app
 *   booking_open        the Cal.com booking pop-up opened
 *   contact_form_sent   the contact form was sent
 *   clients_open        the clients pop-up opened (client: if opened on one)
 *   client_view         a client's details opened
 *   client_linkedin     a client contact's LinkedIn opened
 */

type Params = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  const data = { page_path: window.location.pathname, ...params };
  if (typeof w.gtag === 'function') w.gtag('event', event, data);
  else if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...data });
}
