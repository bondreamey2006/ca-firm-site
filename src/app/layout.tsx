import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { AppShell } from "@/components/SiteChrome";
import { contact, siteConfig } from "@/data/site";
import "../index.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline} in Chinchwad, Pune`;
const defaultDescription =
  "Bondre Neve & Associates is a Chartered Accountancy firm in Chinchwad, Pune led by CA Om Anil Bondre, providing tax, GST representation, statutory audit, compliance, and Virtual CFO services.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: defaultDescription,
  keywords: [
    "Bondre Neve & Associates",
    "Bondre Neve CA",
    "BondreNeve",
    "BondreNeve CA",
    "BondreNeve Associates",
    "bondreneveassociates.com",
    "CA Om Anil Bondre",
    "Chartered Accountants in Chinchwad",
    "Chartered Accountants in Pune",
    "CA firm Sambhajinagar Chinchwad",
    "GST Notices and Representation Pune",
    "Statutory and Tax Audit Pune",
    "Virtual CFO Services Pune",
    "Company Registration Chinchwad Pune",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Chartered Accountants in Chinchwad, Pune`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.png", sizes: "256x256", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B3D6E",
};

const accountingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: [
    "Bondre Neve CA",
    "Bondre Neve and Associates",
    "BondreNeve",
    "BondreNeve CA",
    "BondreNeve Associates",
  ],
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo.png`,
  image: `${siteConfig.url}/images/og-image.png`,
  description: defaultDescription,
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "12/Yash Plaza II, RH/200, Sambhajinagar",
    addressLocality: "Chinchwad, Pune",
    addressRegion: "Maharashtra",
    postalCode: "411019",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Pune" },
    { "@type": "City", name: "Pimpri-Chinchwad" },
    { "@type": "State", name: "Maharashtra" },
    { "@type": "Country", name: "India" },
  ],
  founder: {
    "@type": "Person",
    name: siteConfig.founder,
    jobTitle: "Founder Partner",
    sameAs: siteConfig.linkedin,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  sameAs: [siteConfig.linkedin],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(accountingServiceSchema) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
