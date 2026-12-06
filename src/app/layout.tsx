import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import Sidebar from "@/components/Sidebar";
import FloatingCta from "@/components/FloatingCta";
import ScrollToTop from "@/components/ScrollToTop";
import { ConversationProvider } from "@/components/ConversationModal";
import { ClientsProvider } from "@/components/ClientsModal";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Home page and fallback for any page without its own metadata
  ...pageMetadata({
    title: "Mohd Rizwan - I build sales teams for startups",
    description:
      "I'm Mohd Rizwan, a founder from Dehradun, India. I like being near people building something real, and I build sales teams for startups whose selling isn't working.",
    path: "/",
  }),
  applicationName: "Rizwan",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Mohd Rizwan",
    "Rizwan",
    "sales team",
    "build a sales team",
    "founders",
    "startup sales",
    "sales playbook",
    "B2B sales",
    "go-to-market",
    "RKO Services Private Limited",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "64x64" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F3",
  colorScheme: "light",
};

// Who Rizwan is, for search engines and AI answer engines. Other pages
// (Services, Bio) point to this by its @id instead of repeating it.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": site.personId,
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  image: `${site.url}/images/rizwan.jpg`,
  jobTitle: "Founder",
  description: site.description,
  worksFor: { "@type": "Organization", name: site.company.name, url: site.company.url },
  homeLocation: {
    "@type": "Place",
    address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressCountry: "IN" },
  },
  knowsAbout: [
    "Building sales teams",
    "Startup sales",
    "B2B sales",
    "Sales hiring and training",
    "Sales playbooks",
    "Recruitment",
  ],
  sameAs: [site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
        <a href="#content" className="skip-link">Skip to content</a>
        <ConversationProvider>
          <ClientsProvider>
            <div className="shell">
              <Sidebar />
              <main id="content" className="content">
                {children}
              </main>
            </div>
            <FloatingCta />
            <ScrollToTop />
          </ClientsProvider>
        </ConversationProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
        {process.env.NEXT_PUBLIC_GTM_ID && <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />}
      </body>
    </html>
  );
}
