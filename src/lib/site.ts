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
 * Ways to start an email. mailto: only works when the visitor has a default
 * mail app set up, so Gmail and Outlook web compose links are offered too.
 */
export function getEmailLinks() {
  const email = getEmail();
  return {
    mailApp: `mailto:${email}?subject=${enc(EMAIL_SUBJECT)}&body=${enc(EMAIL_BODY)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(email)}&su=${enc(EMAIL_SUBJECT)}&body=${enc(EMAIL_BODY)}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${enc(email)}&subject=${enc(EMAIL_SUBJECT)}&body=${enc(EMAIL_BODY)}`,
  };
}

export const site = {
  url: "https://iamrizwan.com",
  name: "Mohd Rizwan",
  shortName: "Rizwan",
  role: "Founder, RKO Services Private Limited",
  location: "Dehradun, India",
  linkedin: "https://linkedin.com/in/rizwan-rko",
  cal: "https://cal.com/iamrizwan",
  calLink: "iamrizwan/introduction", // event opened in the booking pop-up
  company: { name: "RKO Services Private Limited", url: "https://rkospl.com" },
  description:
    "I build, train and launch a working sales team for founders in 90 days, then hand over the whole engine. Three startups at a time.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/bio", label: "Bio" },
  { href: "/case-studies", label: "Case studies" },
] as const;
