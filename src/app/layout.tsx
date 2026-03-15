import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "C1 Productions | Sports Content Creator Marketplace",
  description:
    "The marketplace connecting athletes, teams, and brands with the best sports content creators in your area. Browse portfolios, compare pricing, and book instantly.",
  keywords:
    "sports content creator, athlete videographer, sports photographer, content creator marketplace, book sports videographer, game day highlights, training videos, sports reels",
  openGraph: {
    title: "C1 Productions | Book Top Sports Content Creators",
    description:
      "The marketplace connecting athletes, teams, and brands with the best sports content creators in your area. Browse, compare, and book instantly.",
    url: "https://c1productions.com",
    siteName: "C1 Productions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "C1 Productions | Sports Content Creator Marketplace",
    description:
      "Connect with top sports content creators. Browse portfolios, compare pricing, and book instantly.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://c1productions.com",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://c1productions.com/#organization",
  name: "C1 Productions",
  description:
    "The marketplace connecting athletes, teams, and brands with the best sports content creators in your area.",
  url: "https://c1productions.com",
  sameAs: ["https://instagram.com/c1.prod"],
  foundingDate: "2026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-primary">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
