import type { Metadata } from "next";
import { StartConversationButton } from "@/components/ConversationModal";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Stories from the startups I build sales teams with. Coming soon.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudies() {
  return (
    <div className="page">
      <h1 className="page-title">Coming soon.</h1>
      <p className="lede">
        I&apos;m working with my first founding startups now. Their stories will be here once there&apos;s something
        real to show.
      </p>
      <div className="actions">
        <StartConversationButton />
      </div>
    </div>
  );
}
