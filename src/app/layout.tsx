import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import ExitIntentModal from "@/components/ExitIntentModal";

const BASE_URL = "https://wellnessblueprint.com";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Wellness Blueprint | Trusted Debt Relief & Home Services",
    template: "%s | Wellness Blueprint",
  },
  description: "Compare debt relief programs and home service providers across the US. Free, no-obligation quotes for debt consolidation, credit card relief, solar installation, roofing, HVAC, and plumbing.",
  keywords: ["debt relief", "debt consolidation", "credit card debt relief", "solar installation", "roofing services", "HVAC", "plumbing", "home services", "free quotes"],
  authors: [{ name: "Wellness Blueprint" }],
  creator: "Wellness Blueprint",
  publisher: "Wellness Blueprint",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Wellness Blueprint | Trusted Debt Relief & Home Services",
    description: "Get free quotes and professional guidance for debt consolidation, credit card relief, solar installation, roofing, and more. Trusted by 25,000+ American families.",
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Wellness Blueprint",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Wellness Blueprint - Debt Relief & Home Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wellness Blueprint | Debt Relief & Home Services",
    description: "Get free quotes for debt consolidation, solar installation, roofing, and more. Trusted by 25,000+ families.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: "google-site-verification-code",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Wellness Blueprint",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description: "Wellness Blueprint connects American families with verified professionals for debt relief, debt consolidation, solar installation, roofing, HVAC, and plumbing services.",
  foundingDate: "2015",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1200 Avenue of the Americas",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10036",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "Spanish"],
  },
  sameAs: [],
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Wellness Blueprint",
  url: BASE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/locations?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
        <body className={`${inter.variable} antialiased overflow-x-hidden bg-white`}>
          <Script
            id="organization-schema"
            type="application/ld+json"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          />
          <Script
            id="website-schema"
            type="application/ld+json"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          />
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="80cc21b3-af5c-4a5b-b625-62ed034474bc"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "Wellness Blueprint", "version": "1.0.0"}'
        />
        <Navbar />
        <main className="min-h-screen pt-20 pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <ExitIntentModal />
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
