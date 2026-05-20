import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";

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
  metadataBase: new URL("https://lullaby-duesseldorf.de"),
  title: {
    default: "LULLABY · Yoga Studio Düsseldorf",
    template: "%s · LULLABY",
  },
  description:
    "Boutique Yoga Studio im Herzen von Düsseldorf. Vinyasa, Yin Yoga, Klangarbeit und 1:1 Sessions mit Jasmina Hubijar.",
  keywords: [
    "Yoga Düsseldorf",
    "Yoga Studio Düsseldorf",
    "Vinyasa Düsseldorf",
    "Yin Yoga",
    "Klangschalen",
    "Klangarbeit",
    "Jasmina Hubijar",
    "LULLABY",
    "Yogalehrerin Düsseldorf",
    "Fürstenwall",
  ],
  authors: [{ name: "Jasmina Hubijar" }],
  openGraph: {
    title: "LULLABY · Yoga Studio Düsseldorf",
    description:
      "Boutique Yoga Studio im Herzen von Düsseldorf. Vinyasa, Yin Yoga, Klangarbeit.",
    locale: "de_DE",
    type: "website",
    siteName: "LULLABY",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "LULLABY Yoga Studio Düsseldorf",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LULLABY · Yoga Studio Düsseldorf",
    description:
      "Boutique Yoga Studio im Herzen von Düsseldorf. Vinyasa, Yin Yoga, Klangarbeit.",
    images: ["/images/hero.jpg"],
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
