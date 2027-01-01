import type { Metadata } from "next";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { Footer } from "@/components/footer";
import { FloatingContact } from "@/components/floating-contact";
import { Header } from "@/components/header";
import { MobileActions } from "@/components/mobile-actions";
import { siteConfig } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/g360-icon.png", sizes: "1024x1024", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${siteConfig.url}/#organization`,
    name: "Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
    url: siteConfig.url,
    logo: `${siteConfig.url}/gazette-logo.png`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹3,500 - ₹7,500",
    openingHours: "Mo-Sa 09:00-19:00",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Chamber No. 619, Gate No. 7, Patiala House Court",
        addressLocality: "New Delhi",
        postalCode: "110001",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "#5-9-13/26, Shop No. 26, Ground Floor, Taramandal Complex, Khairtabad, Saifabad",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500004",
        addressCountry: "IN",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  return (
    <html lang="en-IN">
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
        <FloatingContact />
        <MobileActions />
        <AnalyticsTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
