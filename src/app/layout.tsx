import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { site, businessJsonLd } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} — Frozen Fish Delivery in Lagos`,
  description:
    "Tollybis Nigeria Enterprises delivers premium frozen fish and other frozen foods across Lagos with same-day delivery and WhatsApp ordering.",
  openGraph: {
    title: `${site.name} — Frozen Fish Delivery`,
    description: "Premium frozen fish and frozen foods delivered to your doorstep in Lagos.",
    type: "website",
    url: site.url,
    images: [{ url: site.image, width: 1200, height: 630, alt: site.name }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col pb-20">
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Suspense fallback={null}>
            <MobileBottomBar />
          </Suspense>
        </CartProvider>
      </body>
    </html>
  );
}
