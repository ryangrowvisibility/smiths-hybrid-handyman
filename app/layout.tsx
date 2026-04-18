import type { Metadata } from "next";
import { Piazzolla, Urbanist } from "next/font/google";
import "./globals.css";

const piazzolla = Piazzolla({
  subsets: ["latin"],
  variable: "--font-piazzolla",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const PHOTO = "https://s3-media0.fl.yelpcdn.com/bphoto/nFfXWtGCpkGT5UeadzZhtA/l.jpg";

export const metadata: Metadata = {
  title: "Smith's Hybrid Handyman | Merced, CA — 17 Years · Emergency Repairs · Custom Metalwork",
  description:
    "Trevor Smith has been serving Merced, Delhi, and Turlock for 17+ years. Emergency roof repair, custom barn doors, metal rolling gates, appliance installation, and more. Call any time.",
  openGraph: {
    title: "Smith's Hybrid Handyman | Merced, CA",
    description:
      "17+ years of trusted handyman work in the Central Valley. Emergency calls welcome. Custom carpentry and metalwork.",
    images: [{ url: PHOTO, width: 1200, height: 800, alt: "Smith's Hybrid Handyman work" }],
    type: "website",
    locale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Smith's Hybrid Handyman",
  description:
    "Professional handyman services in Merced, CA. 17+ years of experience in emergency roof repair, custom carpentry, metalwork, and general home repairs.",
  telephone: "(209) 678-4886",
  email: "Trev04ein@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Merced",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Merced" },
    { "@type": "City", name: "Delhi" },
    { "@type": "City", name: "Turlock" },
  ],
  openingHours: ["Mo-Fr 07:00-19:00", "Sa 08:00-12:00"],
  priceRange: "$$",
  sameAs: [
    "https://www.yelp.com/biz/smiths-hybrid-handyman-merced",
    "https://nextdoor.com/pages/smiths-hybrid-handyman-merced-ca/",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "1",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${piazzolla.variable} ${urbanist.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
