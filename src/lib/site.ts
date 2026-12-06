import { activeClients } from "./clients";

/*
 * The email address is stored in pieces and only joined in the browser
 * (see useEmail), so it never appears whole in the page HTML or the code.
 * That stops the bots that scan websites for addresses; people see it as normal.
 */
const EMAIL_PARTS = { user: "hello", domain: ["iamrizwan", "com"] };
const EMAIL_SUBJECT = "Reaching out via iamrizwan.com";
const EMAIL_BODY = "Hi Rizwan,\n\n";
const enc = encodeURIComponent;

/** The full address. Call only in the browser (event handlers or useEmail). */
export function getEmail() {
  return [EMAIL_PARTS.user, EMAIL_PARTS.domain.join(".")].join(String.fromCharCode(64));
}

/*
 * Ways to start an email (to me by default). mailto: only works when the visitor has a default
 * mail app set up, so Gmail and Outlook web compose links are offered too.
 */
export function getEmailLinks(email = getEmail(), subject = EMAIL_SUBJECT, body = EMAIL_BODY) {
  return {
    mailApp: `mailto:${email}?subject=${enc(subject)}&body=${enc(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(email)}&su=${enc(subject)}&body=${enc(body)}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${enc(email)}&subject=${enc(subject)}&body=${enc(body)}`,
  };
}

export const site = {
  url: "https://iamrizwan.com",
  personId: "https://iamrizwan.com/#person", // structured-data id other pages point to
  name: "Mohd Rizwan",
  shortName: "Rizwan",
  role: "Founder, RKO Services Private Limited",
  location: "Dehradun, India",
  linkedin: "https://linkedin.com/in/rizwan-rko",
  cal: "https://cal.com/iamrizwan",
  calLink: "iamrizwan/introduction", // event opened in the booking pop-up
  company: { name: "RKO Services Private Limited", url: "https://rkospl.com" },
  description:
    "For founders with a good product whose sales isn't working: I build your sales team in 90 days, then hand it over with the playbook. Three startups at a time.",
};

/*
 * Client spots. `taken` counts the active clients in lib/clients.ts, so
 * adding a client there updates every "spots open" line on the site.
 */
export const spots = { total: 3, taken: activeClients.length };

export const navLinks = [
  { href: "/bio", label: "Bio" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
] as const;
