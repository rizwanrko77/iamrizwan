import Link from "next/link";
import { StartConversationButton } from "@/components/ConversationModal";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="page home">
      <p className="label">Rizwan · {site.location}</p>
      <h1 className="display">
        I like being near people building something <em>real.</em>
      </h1>
      <hr className="rule" />
      <div className="home__body">
        <p>These days that means one thing: helping founders who have a product build the sales team to sell it.</p>
        <p>
          In 90 days I set up your sales strategy, hire and train your reps, and run live deals with them. Then I
          hand the whole engine over to you, so it keeps running without me.
        </p>
        <p>I work with three startups at a time.</p>
      </div>
      <div className="actions">
        <StartConversationButton />
        <Link href="/services" className="text-link">
          See how it works →
        </Link>
      </div>
    </div>
  );
}
