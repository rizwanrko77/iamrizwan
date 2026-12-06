import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { StartConversationButton } from "@/components/ConversationModal";
import SpotsOpen from "@/components/SpotsOpen";
import ClientProof from "@/components/ClientProof";
import BookCallLink from "@/components/BookCallLink";
import FaqList from "@/components/FaqList";
import { ClientQuote, SeeClientsButton } from "@/components/ClientsModal";
import { clients } from "@/lib/clients";

/*
 * Kept short on purpose: each section answers one question in a line or two.
 * Anything a founder may want in more depth goes in the FAQ, which is
 * collapsed, so only those who want the detail open it.
 */

const description =
  "I hire, train and align a sales team for early-stage startups in 90 days, then hand over the team and the playbook. Three startups at a time.";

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
 * money, the reps, then fit and what happens after.
 */
const faqs = [
  // What you get
  {
    q: "What do you promise?",
    a: "A functional sales engine, built to drive revenue: a team hired from scratch, aligned with your company's goals, and a playbook to run it without me. I keep its costs lean so the team is built to be profitable, not loss-making. What it sells also depends on your product and market, so I don't promise a revenue figure.",
  },
  {
    q: "What's in the playbook?",
    a: "Everything it takes to build and run the team: where to find reps, how to interview them, what to offer, how to train them week by week, which tools to use or build, and how to hand over ownership.",
  },
  {
    q: "Is it reps, AI, or both?",
    a: "Usually it's reps who use AI tools to work faster. If your product doesn't need people to sell it, AI can do the job on its own. We decide together after the discovery call.",
  },
  {
    q: "I already have a salesperson or two. Do you train them?",
    a: "No. I build the team from scratch, using my own strategy.",
  },
  // Your part
  {
    q: "What do you need from me?",
    a: "Three things: a goal for the team, a budget for reps and tools, and one person, you or a manager, who is part of everything I do. Day to day, I run it; that person discusses things with me, approves decisions and teaches the reps your product, and I hand the team over to them at the end.",
  },
  {
    q: "What budget do I need, apart from your fee?",
    a: "It depends on your budget. I build lean, so I can work with a small budget or a large one. Most build-ups come in under $10,000, covering the reps and the tools, depending on who we hire and which tools we choose. Keeping it lean helps the team pay for itself sooner. You pay the reps and tools directly: reps are on your payroll and tools are in your name, so everything stays with you after the 90 days.",
  },
  // Money
  {
    q: "Can I stop early?",
    a: "Yes, at any point, with 7 days' notice. The first month is billed in full, since it covers the strategy and hiring. After that, billing stops pro rata, so you only pay for the days I worked. Reps join as interns or on probation during the 90 days, so they only need the notice promised in their offer.",
  },
  // The reps
  {
    q: "Who finds the reps, and where are they based?",
    a: "Wherever suits your business and budget: local to you, or remote from elsewhere. I work both ways. I find and interview the candidates, and you make the final call on who joins.",
  },
  {
    q: "What if a rep quits?",
    a: "I find a replacement.",
  },
  // Fit, and after
  {
    q: "Is my product ready for this?",
    a: "If it's live or ready to launch, yes. If you're still building it, it's probably too early, and I'll tell you so on the call.",
  },
  {
    q: "Do you work with founders outside India?",
    a: "Yes. I'm based in Dehradun, India, and work remotely with founders anywhere. Time zones aren't a problem.",
  },
  {
    q: "Why only three startups at a time?",
    a: "Because I'm hands-on in every one. More than three and I'd stop being useful.",
  },
  {
    q: "Why 90 days?",
    a: "It's long enough to hire the team, test it on real prospects and get it running on its own, and short enough that you don't come to depend on me. Nothing renews automatically.",
  },
  {
    q: "What if I need help after the 90 days?",
    a: "We'll talk about it then, based on where the team is and what you need.",
  },
];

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
      <h1 className="page-title">I build your sales team in 90 days. Then it&apos;s yours.</h1>
      <p className="lede">
        For early-stage startups with a product but a small or unproven sales process.
      </p>
      <p className="lede" style={{ marginTop: "1rem" }}>
        I hire and train your reps, align them on your goals, then hand you the team and the playbook.
      </p>
      <SpotsOpen />
      <ClientProof />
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
          <li><strong>A repeatable process</strong>, so you can follow the same steps to scale as you grow.</li>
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
            <li>You pay the reps and tools directly, and I keep them lean.</li>
            <li>You see my strategy for free before you pay anything.</li>
            <li>Stop anytime with 7 days' notice. After the first month, billing stops pro rata.</li>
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

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </article>
  );
}
