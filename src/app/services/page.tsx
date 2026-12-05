import type { Metadata } from "next";
import { StartConversationButton } from "@/components/ConversationModal";

const description =
  "I build, train and launch a working sales team of 3–4 reps in 90 days, then hand you the strategy and playbook. Three startups at a time.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Services - Rizwan", description, url: "/services" },
};

const months = [
  {
    key: "Month 01",
    title: "Strategy & hiring",
    text: "I set up your sales strategy and pipeline, and find and interview your first 3–4 reps. You make the final hiring call.",
  },
  {
    key: "Month 02",
    title: "Live pilots",
    text: "The team starts pitching real prospects. We find what's not working and fix it.",
  },
  {
    key: "Month 03",
    title: "Sales cycles & handover",
    text: "The team runs active sales cycles. I transfer full ownership to you or your internal manager.",
  },
];

const faqs = [
  {
    q: "How much does it cost?",
    a: "For bootstrapped startups, a founding rate of $1,000 a month for three months, $3,000 in total. For other startups it's around this, depending on your product and stage.",
  },
  {
    q: "Who pays the sales reps?",
    a: "You do. They're on your payroll from day one, so there's no lock-in with me and they stay with you after the 90 days.",
  },
  {
    q: "Do you hire the reps?",
    a: "Yes, I find and interview candidates for a team of 3–4 reps, and you make the final decision on who joins.",
  },
  {
    q: "Why exactly three months?",
    a: "It's long enough to set up the team, test it on real prospects and run full sales cycles, and short enough that you're not dependent on me. The contract is strictly three months.",
  },
  {
    q: "What if I need help after the 90 days?",
    a: "We decide that together at the end. Nothing renews automatically.",
  },
  {
    q: "Why only three startups at a time?",
    a: "Because I'm hands-on in every one. More than three and I'd stop being useful.",
  },
  {
    q: "Do you work with founders outside India?",
    a: "Yes. I'm based in Dehradun, India, work with founders anywhere, and I'm flexible with time zones.",
  },
  {
    q: "Is my product ready for this?",
    a: "If it's ready to launch or already live, yes. If you're still building it, it's probably too early, and I'll tell you so on the call.",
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

export default function Services() {
  return (
    <article className="page">
      <h1 className="page-title">I build a working sales team in 90 days. Then it&apos;s yours.</h1>
      <p className="lede">
        You&apos;ve built the product. Now it needs to sell, and doing it all yourself doesn&apos;t scale. I build,
        train and launch a sales team from scratch, then hand you the entire engine and the playbook behind it, so
        you own a repeatable way to grow.
      </p>
      <p className="lede" style={{ marginTop: "1rem" }}>
        I take on only three startups at a time.
      </p>

      <section className="section prose" aria-labelledby="who">
        <h2 id="who" className="section__title">Who it&apos;s for</h2>
        <p>
          Founders of any business, anywhere in the world, with a product that&apos;s ready to launch or already
          live, who need a sales team and don&apos;t have one yet.
        </p>
      </section>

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

      <section className="section" aria-labelledby="own">
        <h2 id="own" className="section__title">What you own at the end</h2>
        <ul className="bullets">
          <li><strong>A team of 3–4 sales reps</strong>, hired, trained and already working.</li>
          <li><strong>A sales strategy</strong> the team is running, built for your product and market.</li>
          <li><strong>A playbook</strong> for running the engine and expanding it as you grow.</li>
        </ul>
      </section>

      <section className="section" aria-labelledby="start">
        <h2 id="start" className="section__title">How we start</h2>
        <ol className="steps">
          <li><span><strong>You reach out.</strong> Tell me about your product and where sales stand today.</span></li>
          <li><span><strong>Discovery call.</strong> We talk through your product, market and goals.</span></li>
          <li><span><strong>High-level strategy.</strong> I share how I&apos;d approach your sales.</span></li>
          <li><span><strong>You decide.</strong> If it makes sense, we start a 3-month engagement. If not, you keep the strategy.</span></li>
        </ol>
        <div className="actions">
          <StartConversationButton />
        </div>
      </section>

      <section className="section" aria-labelledby="faq">
        <h2 id="faq" className="section__title">Questions</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </article>
  );
}
