import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { StartConversationButton } from "@/components/ConversationModal";
import SpotsOpen from "@/components/SpotsOpen";
import BookCallLink from "@/components/BookCallLink";
import FaqList from "@/components/FaqList";
import { ClientQuote, SeeClientsButton } from "@/components/ClientsModal";
import { clients } from "@/lib/clients";
import { site } from "@/lib/site";

/*
 * Kept short on purpose: each section answers one question in a line or two.
 * Anything a founder may want in more depth goes in the FAQ, which is
 * collapsed, so only those who want the detail open it.
 */

const description =
  "Built a good product, but selling it isn't working? I build your sales team in 90 days, then hand it over with the playbook. Three startups at a time.";

export const metadata: Metadata = pageMetadata({
  title: "Services - Rizwan",
  description,
  path: "/services",
});

const months = [
  {
    key: "Month 01",
    title: "Strategy & hiring",
    text: "I set the sales strategy, then find and interview 3–4 reps. You pick who joins.",
  },
  {
    key: "Month 02",
    title: "Training & pilots",
    text: "You teach the reps the product, I train them on the pitch, and they try it on real prospects.",
  },
  {
    key: "Month 03",
    title: "Running & handover",
    text: "The team works its pipeline on its own. Then I hand it over to you or your manager.",
  },
];

/*
 * Grouped the way founders' questions come up: what you get, your part,
 * the reps, then fit and what happens after. Price and stopping early are
 * in the Pricing box, so they aren't repeated here.
 */
const faqs = [
  // What you get
  {
    q: "What do you promise?",
    a: "A working sales team, aligned with your goals, and a playbook to scale it as you grow.",
  },
  {
    q: "Is it reps, AI, or both?",
    a: "Usually reps using AI tools. If your product doesn't need people to sell it, AI alone. We decide after the discovery call.",
  },
  {
    q: "I already have salespeople. What happens to them?",
    a: "Nothing changes for them. I build a new team from scratch, with its own strategy and process. I don't touch or fix your current team.",
  },
  // Your part
  {
    q: "What do you need from me?",
    a: "A goal for the team, a budget for reps and tools, and one person (you or a manager) who approves decisions, teaches the reps your product and takes over the team at the end.",
  },
  {
    q: "What budget do I need, apart from your fee?",
    a: "It depends on your goals and the approach we choose.",
  },
  // The reps
  {
    q: "Who finds the reps, and where are they based?",
    a: "I find and interview them; you make the final call. They can be local or remote, whichever suits your budget.",
  },
  {
    q: "What if a rep quits?",
    a: "We find a replacement.",
  },
  // Fit, and after
  {
    q: "Is my startup ready for this?",
    a: "If you already have customers, yes. If you haven't started selling yet, it's too early.",
  },
  {
    q: "Do you work with founders outside India?",
    a: "Yes. I'm based in Dehradun (India) and work remotely with founders anywhere.",
  },
  {
    q: "How many startups do you work with at once?",
    a: "Three at most. I'm hands-on in every one, and with more I'd stop being useful.",
  },
  {
    q: "Why 90 days?",
    a: "Long enough to hire, test and run the team; short enough that you don't come to depend on me. Nothing renews automatically.",
  },
  {
    q: "What if I need help after the 90 days?",
    a: "We'll talk about it then, based on where the team is and what you need.",
  },
];

// The offer and its price, so search and AI answer engines can describe it
// accurately. Keep in step with the Pricing box below.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sales team build-out in 90 days",
  serviceType: "Sales team building",
  description,
  url: `${site.url}/services`,
  provider: { "@id": site.personId },
  areaServed: "Worldwide",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Early-stage startups with a good product whose selling isn't working",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Full 90 days",
      price: "3000",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Monthly, for three months",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "1000",
        priceCurrency: "USD",
        unitText: "month",
      },
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// The first client quote, shown under "Why me"
const quoted = clients.find((c) => c.status === "active" && c.quote && c.contact);

export default function Services() {
  return (
    <article className="page">
      {/* The reader's problem first; the headline answers it */}
      <p className="kicker">Built a good product, but selling it isn&apos;t working?</p>
      {/* Broken by hand so "in 90 days" stays together on the second line */}
      <h1 className="page-title" style={{ maxWidth: "none" }}>
        I build your sales team <br />
        in 90 days. Then it&apos;s yours.
      </h1>
      <p className="lede">
        You keep building the product. I put the right reps and process in place.
      </p>
      <SpotsOpen />
      <p className="book-call">
        <BookCallLink />
      </p>

      <section className="section" aria-labelledby="plan">
        <h2 id="plan" className="section__title">How the 90 days work</h2>
        <ol className="ledger">
          {months.map((m) => (
            <li key={m.key} className="ledger__row">
              <span className="ledger__key">{m.key}</span>
              <div>
                <h3 className="ledger__title">{m.title}</h3>
                <p className="ledger__text">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="get">
        <h2 id="get" className="section__title">What you get</h2>
        <ul className="bullets">
          <li><strong>A trained team</strong> of usually 3–4 reps using AI tools, all working towards your goals.</li>
          <li><strong>A repeatable process</strong> your team can run without me.</li>
          <li><strong>The playbook</strong> for hiring, training and running the team, written down.</li>
        </ul>
      </section>

      <section className="section" aria-labelledby="why">
        <h2 id="why" className="section__title">Why me</h2>
        <p className="ledger__text">
          I&apos;ve placed 2,500+ people, signed 20+ contracts with banks and NBFCs, and built a team from 0 to 32.
          I&apos;ve also seen what breaks one: unclear roles, no goals and no training. So every team I build has all
          three from day one.
        </p>
        {quoted && <ClientQuote client={quoted} />}
        <div className="why__links">
          <Link href="/bio" className="text-link">Read my story →</Link>
          <SeeClientsButton>See clients →</SeeClientsButton>
          <StartConversationButton className="text-link text-link--accent">Talk to me →</StartConversationButton>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing">
        <h2 id="pricing" className="section__title">Pricing</h2>
        <div className="price">
          <p className="price__amount">
            $3,000 <span className="price__period">for the full 90 days</span>
          </p>
          <p className="price__note">Or $1,000 a month.</p>
          <ul className="price__details">
            <li>You pay the reps and tools directly, so they stay with you.</li>
            <li>Stop anytime with 7 days&apos; notice. The first month is billed in full; after that, billing is pro rata up to your end date.</li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="start">
        <h2 id="start" className="section__title">How we start</h2>
        <ol className="steps">
          <li><span><strong>Free discovery call.</strong> We talk about your product, market and goals.</span></li>
          <li><span><strong>Free strategy.</strong> How I&apos;d build and run your sales team. It&apos;s yours to keep.</span></li>
          <li><span><strong>You decide.</strong> If it makes sense, we start the 90 days.</span></li>
        </ol>
        <div className="actions">
          <StartConversationButton />
        </div>
        <p className="cta-note">Free discovery call · No obligation · Reply within 24 hours</p>
      </section>

      <section className="section" aria-labelledby="faq">
        <FaqList faqs={faqs} />
        <p className="faq__more">
          Still have a question?{" "}
          <StartConversationButton className="text-link text-link--accent">Ask me directly →</StartConversationButton>
        </p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </article>
  );
}
