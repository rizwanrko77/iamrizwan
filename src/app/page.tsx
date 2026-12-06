import Link from "next/link";
import { StartConversationButton } from "@/components/ConversationModal";
import SpotsOpen from "@/components/SpotsOpen";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="page home">
      <p className="label">Rizwan · {site.location}</p>
      <h1 className="display">
        <span className="home__line">I like being near people</span>{" "}
        <span className="home__line">
          building something <em>real.</em>
        </span>
      </h1>
      <hr className="rule" />
      <p className="home__intro">I build sales teams for early-stage startups in 90 days, then hand them over.</p>
      <div className="actions">
        <StartConversationButton>
          Start conversation
          <span className="button__arrow" aria-hidden="true">
            →
          </span>
        </StartConversationButton>
        <Link href="/services" className="text-link">
          How I help startups →
        </Link>
      </div>
      <SpotsOpen className="home__spots" />
    </div>
  );
}
