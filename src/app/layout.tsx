import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "E.L. Construction LLC - Painting & Remodeling in Kansas City, MO | 12+ Years",
  description:
    "E.L. Construction LLC provides professional painting, remodeling, deck staining, drywall repair, and general contracting in Kansas City, MO. BBB A+ rated, EPA Lead-Safe Certified, 12+ years of experience. Call (816) 868-2299.",
  keywords:
    "painting Kansas City, remodeling Kansas City, deck staining, drywall repair, general contractor Kansas City MO, EPA lead certified painter, interior painting, exterior painting",
  openGraph: {
    title: "E.L. Construction LLC - Painting & Remodeling in Kansas City, MO",
    description:
      "Professional painting, remodeling & general contracting. BBB A+ rated, EPA Lead-Safe Certified. 12+ years serving Kansas City. Call (816) 868-2299.",
    url: "https://elconstructionkc.com",
    siteName: "E.L. Construction LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E.L. Construction LLC - Kansas City Painting & Remodeling",
    description:
      "BBB A+ rated painting & remodeling. EPA Lead-Safe Certified. 12+ years in KC. Call (816) 868-2299.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://elconstructionkc.com",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://elconstructionkc.com/#business",
  name: "E.L. Construction LLC",
  description:
    "Professional painting, remodeling, deck staining, drywall repair, and general contracting services in Kansas City, MO. BBB A+ rated with 2 EPA Certified Lead Renovators on staff.",
  url: "https://elconstructionkc.com",
  telephone: "+1-816-868-2299",
  foundingDate: "2013-10",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5559 NW Barry Rd",
    addressLocality: "Kansas City",
    addressRegion: "MO",
    postalCode: "64154",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.2461,
    longitude: -94.6308,
  },
  areaServed: [
    { "@type": "City", name: "Kansas City, MO" },
    { "@type": "AdministrativeArea", name: "Platte County" },
    { "@type": "AdministrativeArea", name: "Clay County" },
    { "@type": "City", name: "Gladstone, MO" },
    { "@type": "City", name: "Parkville, MO" },
    { "@type": "City", name: "North Kansas City, MO" },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "EPA Lead-Safe Certification",
      name: "EPA Certified Lead Renovator",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "25",
    reviewCount: "25",
  },
  priceRange: "$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "18:00",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
