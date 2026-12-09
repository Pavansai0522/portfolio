import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "./globals.css";
import { site, activeSocials } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.headline}`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.headline}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.headline}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#edf0ea",
  width: "device-width",
  initialScale: 1,
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Ericsson" },
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressRegion: "VA", addressCountry: "US" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Lewis University" },
    { "@type": "CollegeOrUniversity", name: "Tirumala Engineering College" },
  ],
  knowsAbout: ["Full-stack development", "Java", "Python", "React", "Angular", "TypeScript", "AI agents", "RAG", "Knowledge graphs", "Data engineering", "Spark", "Kafka", "Airflow", "Photography"],
  sameAs: activeSocials().map((s) => s.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
