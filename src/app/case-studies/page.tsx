import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { StartConversationButton } from "@/components/ConversationModal";
import { SeeClientsButton } from "@/components/ClientsModal";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Case studies - Rizwan",
    description: "Stories from the startups I build sales teams with. Coming soon.",
    path: "/case-studies",
  }),
  // Kept out of search results while it's a placeholder. Remove this (and add
  // the page back to sitemap.ts) once the first case study is published.
  robots: { index: false, follow: true },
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
        <SeeClientsButton>See current clients →</SeeClientsButton>
      </div>
    </div>
  );
}
