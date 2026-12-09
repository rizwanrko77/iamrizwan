/*
 * The startups I work with. Add one here when it signs, and set its status
 * to 'past' when its 90 days end: the clients pop-up and every
 * "spots open" line on the site update from this list.
 */

export type ClientStatus = 'active' | 'past';

export type Client = {
  slug: string;
  name: string;
  logo: string;
  /** One line for the card. */
  tagline: string;
  /** What the company does, for the detail view. */
  about: string;
  features: string[];
  website: string;
  status: ClientStatus;
  /** What I'm doing (or did) for them. */
  work: string;
  /** What their contact says about working with me, in their words (with their OK). */
  quote?: string;
  /**
   * Who visitors can ask about working with me. Leave out until they agree.
   * A person has a role (and usually a LinkedIn); a team inbox has neither.
   */
  contact?: {
    /** A person ("Arshan Ali") or a team ("the PrivoLabs team"). */
    name: string;
    role?: string;
    /** Stored in pieces and joined in the browser, like my own address (see site.ts). */
    emailParts: { user: string; domain: string[] };
    linkedin?: string;
  };
};

export const clients: Client[] = [
  {
    slug: 'schoolites',
    name: 'Schoolites ERP',
    logo: '/images/clients/schoolites-icon.png',
    tagline: 'AI-powered school management software.',
    about:
      'One platform for schools to run admissions, fees, attendance, exams, timetables, student records and parent communication, with AI analytics on top.',
    features: ['Admissions', 'Fees', 'Attendance', 'AI Analytics'],
    website: 'https://schoolites.com',
    status: 'active',
    work: 'Building their sales team: the strategy, hiring and training the reps, and the playbook to run it.',
    // Quote and contact hidden until the case study is published. To show them again, restore:
    // quote:
    //   'Rizwan built us a zero-liability outbound channel and our pre-sales team from scratch, along with the tools. The whole process is repeatable, so we can follow the same steps to scale as we grow.',
    // contact: {
    //   name: 'Arshan Ali',
    //   role: 'CEO',
    //   emailParts: { user: 'arshan', domain: ['schoolites', 'com'] },
    //   linkedin: 'https://www.linkedin.com/in/arshan-ali-0604a91a6/',
    // },
  },
  {
    slug: 'privolabs',
    name: 'PrivoLabs',
    logo: '/images/clients/privolabs-icon.png',
    tagline: 'Custom software, cloud, AI and mobile apps.',
    about:
      'A software development company that designs and ships custom software, cloud platforms, AI/ML systems and mobile apps for ambitious teams.',
    features: ['Custom Software', 'Cloud', 'AI/ML', 'Mobile Apps'],
    website: 'https://privolabs.com',
    status: 'active',
    work: 'Building their sales team: the strategy, hiring and training the reps, and the playbook to run it.',
    contact: {
      name: 'the PrivoLabs team',
      emailParts: { user: 'hello', domain: ['privolabs', 'com'] },
    },
  },
];

export const activeClients = clients.filter((c) => c.status === 'active');

/** The contact's address. Call only in the browser. */
export function getClientEmail(client: Client) {
  if (!client.contact) return null;
  const { user, domain } = client.contact.emailParts;
  return [user, domain.join('.')].join(String.fromCharCode(64));
}

/** Shown on the site as a plain domain, e.g. "schoolites.com". */
export function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

/**
 * How to address a contact: a person by first name ("Arshan"), a team by its
 * name ("the PrivoLabs team").
 */
export function contactShortName(contact: NonNullable<Client["contact"]>) {
  return contact.role ? contact.name.split(" ")[0] : contact.name;
}

/** Prefilled email to a client's contact, asking about working with me. */
export function clientEmail(client: Client & { contact: NonNullable<Client["contact"]> }) {
  const short = contactShortName(client.contact);
  // "Hi Arshan," or "Hi PrivoLabs team,"
  const first = short.replace(/^the /, "");
  return {
    id: client.slug,
    getAddress: () => getClientEmail(client) ?? "",
    subject: `Asking about Rizwan's work with ${client.name}`,
    body: `Hi ${first},\n\nI found you on iamrizwan.com. I'm thinking of working with Rizwan to build our sales team, and I'd love to hear how it's going for ${client.name}.\n\nThanks,\n`,
  };
}
