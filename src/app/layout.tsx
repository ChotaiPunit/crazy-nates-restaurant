import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.crazynates.de"),
  title: {
    default: "Crazy Nate's West Coast Mexican | Tacos & Burritos in Nürnberg",
    template: "%s | Crazy Nate's West Coast Mexican",
  },
  description:
    "Authentic West Coast Mexican food in Nürnberg, Germany. Tacos, burritos, margaritas, trivia nights and stand-up comedy. 2 locations: Johannis & Wöhrd.",
  keywords: [
    "Mexican Restaurant Nürnberg",
    "Tacos Nürnberg",
    "Burritos Nürnberg",
    "Mexican Food Germany",
    "Taco Tuesday Nürnberg",
    "Stand Up Comedy Nürnberg",
    "Crazy Nates",
    "West Coast Mexican",
    "Margaritas Nürnberg",
  ],
  authors: [{ name: "Crazy Nate's West Coast Mexican" }],
  creator: "Crazy Nate's West Coast Mexican",
  publisher: "Crazy Nate's West Coast Mexican",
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
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: ["en_US"],
    title: "Crazy Nate's West Coast Mexican | Nürnberg",
    description:
      "Authentic West Coast Mexican food in Nürnberg. Tacos, burritos, margaritas, trivia nights and stand-up comedy.",
    siteName: "Crazy Nate's West Coast Mexican",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Crazy Nate's West Coast Mexican Restaurant in Nürnberg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crazy Nate's West Coast Mexican | Nürnberg",
    description:
      "Authentic West Coast Mexican food in Nürnberg. Tacos, burritos, margaritas, trivia nights and stand-up comedy.",
    images: ["/hero-bg.png"],
  },
  alternates: {
    canonical: "https://www.crazynates.de",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Restaurant",
                name: "Crazy Nate's West Coast Mexican",
                description:
                  "Authentic West Coast Mexican food in Nürnberg, Germany. Tacos, burritos, margaritas, trivia nights and stand-up comedy.",
                servesCuisine: "Mexican",
                priceRange: "€€",
                telephone: "+49 911 253 711 58",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Kirchenweg 38",
                  addressLocality: "Nürnberg",
                  postalCode: "90419",
                  addressCountry: "DE",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 49.4605,
                  longitude: 11.0573,
                },
                url: "https://www.crazynates.de",
                image: "https://www.crazynates.de/hero-bg.png",
                openingHoursSpecification: [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
                    opens: "12:00",
                    closes: "23:00",
                  },
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Friday", "Saturday"],
                    opens: "12:00",
                    closes: "00:00",
                  },
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Sunday"],
                    opens: "12:00",
                    closes: "22:00",
                  },
                ],
                hasMap: "https://maps.google.com/?q=Kirchenweg+38,+90419+Nürnberg",
                sameAs: [
                  "https://www.instagram.com/crazynates",
                  "https://www.facebook.com/crazynates",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Restaurant",
                name: "Crazy Nate's West Coast Mexican – Wöhrd",
                servesCuisine: "Mexican",
                telephone: "+49 911 384 382 66",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Untere Zwingerstraße 9",
                  addressLocality: "Nürnberg",
                  postalCode: "90489",
                  addressCountry: "DE",
                },
                url: "https://www.crazynates.de",
              },
            ]),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#1E1E1E] text-[#FAFAFA]`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
