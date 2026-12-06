import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { StartConversationButton } from "@/components/ConversationModal";
import { site } from "@/lib/site";

const description =
  "I've built companies alone, placed 2,500+ people, scaled a startup to 32 and shut it down myself. This is the whole story.";

export const metadata: Metadata = pageMetadata({
  title: "Bio - Rizwan",
  description,
  path: "/bio",
  type: "profile",
});

// Marks this page as Rizwan's profile, pointing to the Person defined in the layout
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${site.url}/bio`,
  name: "Bio - Rizwan",
  description,
  mainEntity: { "@id": site.personId },
};

export default function Bio() {
  return (
    <article className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />
      <header className="bio-header">
        <div>
          <p className="bio-sub" style={{ margin: "0 0 0.5rem", fontStyle: "normal" }}>I&apos;m</p>
          <h1 className="bio-tagline" aria-label="Father, cognizant, wonderer, and a founder.">
            Fathe<span className="hl">r</span>, cogn<span className="hl">iz</span>ant,{" "}
            <span className="hl">w</span>onderer, &amp; <span className="hl">a</span> fou<span className="hl">n</span>der.
          </h1>
          <p className="bio-sub">…and this is my story.</p>
        </div>
      </header>

      <section className="section prose">
        <h2 className="section__title">Who I am</h2>
        <p>My name is Mohd Rizwan.</p>
        <p>
          My father passed away when I was two and a half. My mother and my elder brother raised me. My mother passed
          away on January 1st, 2019. I had a loving mother, and I have a caring brother.
        </p>
        <p>
          I studied BSc Computer Science and left before finishing. The teaching wasn&apos;t real: cheating was quietly
          allowed, and I wasn&apos;t learning anything I could actually use. I got up from my seat one day and
          didn&apos;t go back.
        </p>
      </section>

      <section className="section prose">
        <h2 className="section__title">The Networker</h2>
        <p>
          I started The Networker in early 2018, before COVID, as a sole proprietor. It was a recruitment business,
          and it was just me: working from my room, on my phone, reaching out to companies, and placing candidates.
          It survived COVID, and after that, it actually took off. At my best I was making around 2.5 lakhs a month,
          alone, no team, no office. Clients stayed because I delivered faster and more directly than the vendors
          they were used to.
        </p>
        <p>I placed over 2,500 candidates through The Networker. That number is conservative, not rounded up.</p>
      </section>

      <section className="section prose">
        <h2 className="section__title">RKO Services Private Limited</h2>
        <p>
          In 2023, off the back of The Networker, I took a leap of faith and registered{" "}
          <a href={site.company.url} target="_blank" rel="noopener noreferrer">RKO Services Private Limited</a>, moved
          my contracts into a proper company, and set it up as the foundation for all my upcoming projects.
        </p>
      </section>

      <section className="section prose">
        <h2 className="section__title">Humgrow</h2>
        <p>
          I wanted to build something bigger: Humgrow, a super app for jobs and earnings. The idea was to let
          India&apos;s top companies post jobs, use it as an ATS and HRM, and let candidates apply for jobs or
          freelance work, all in one place, building an ecosystem that helps companies and candidates find each other
          at absolutely no cost.
        </p>
        <p>
          I built the job portal, the ATS, the HRM, and the freelance marketplace at the same time, instead of one at
          a time. I hired a team before the product was ready, and signed clients before the team could deliver. We
          signed 20+ contracts with leading banks and NBFCs in a span of about 1 year: the terms were simple, we
          deliver and they pay, and we didn&apos;t deliver enough. I also rented an office before I needed one, and
          spent close to a third of everything I had on rent.
        </p>
        <p>
          At our peak we had 32 people, half interns and half full-time, mostly in recruitment and management. I gave
          people full freedom and no goals, expecting them to treat it like their own company. Most of them were
          confused about their role. I was not managing the team or business as a good leader should, I didn&apos;t
          train people, plan the finances, or execute well enough. I hired too fast and too many, and kept ignoring
          the warning signs which I shouldn&apos;t have.
        </p>
        <p>
          By July 2025, I had no money left, not even enough to renew the domain. I told the team exactly what was
          happening and let them go. Then I shut Humgrow down myself.
        </p>
        <p>
          I kept RKOSPL alive, with{" "}
          <a href="https://malpaniassociates.com" target="_blank" rel="noopener noreferrer">Naman Malpani</a>  helping
          me hold it together. My first company wasn&apos;t going to end as a complete failure.
        </p>
      </section>

      <section className="section prose">
        <h2 className="section__title">What I&apos;m working on</h2>
        <p>Alongside the sales work, I build things. Two experiments are in progress:</p>
        <ul className="bullets">
          <li>
            <strong>Tharom</strong>
            <span className="project-tag"></span>
            <br />
            AI for organisations that have their own knowledge, keeping experts in the loop as people learn from it.
          </li>
          <li>
            <strong>Xapproach</strong>
            <span className="project-tag"></span>
            <br />
            Online lessons where learners pay per minute watched, built for the Indian market.
          </li>
        </ul>
      </section>

      <section className="section prose">
        <h2 className="section__title">About me in a nutshell</h2>
        <p>
          Everything above is why I can be useful to a founder today. I&apos;ve sold alone from my room, signed
          enterprise contracts, hired too fast, and shut a company down myself. I know what it takes to build a team
          that sells, and what it looks like when one doesn&apos;t.
        </p>
        <blockquote className="pull-quote">
          &ldquo;I know what a small mistake looks like before it becomes the one that ends the company; I&apos;ve
          lived on both sides of that line and learned lessons the hard way.&rdquo;
        </blockquote>
      </section>

      <div className="closing prose">
        <p>Thank you for reading my journey. If you&apos;re building something and need it to sell, let&apos;s talk.</p>
        <div className="actions" style={{ marginTop: "1.25rem" }}>
          <StartConversationButton />
        </div>
      </div>
    </article>
  );
}
