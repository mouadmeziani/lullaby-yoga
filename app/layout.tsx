import HydrationFlag from "@/app/components/HydrationFlag";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import { siteMetadata as site } from "@/content/metadata";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.titleDefault,
    template: site.titleTemplate,
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: "Jasmina Hubijar" }],
  openGraph: {
    title: site.titleDefault,
    description: site.description,
    locale: site.locale,
    type: "website",
    siteName: site.siteName,
    images: [
      {
        url: site.ogImage.src,
        width: 1200,
        height: 630,
        alt: site.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.titleDefault,
    description: site.description,
    images: [site.ogImage.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-cream text-charcoal antialiased">
        <HydrationFlag />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-charcoal focus:text-cream focus:px-4 focus:py-2 focus:rounded-full focus:text-sm"
        >
          Zum Inhalt springen
        </a>
        <Navbar />
        <div id="main">{children}</div>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
