import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/data/site";
import "./globals.css";

// Clash Grotesk (Fontshare): Regular za besedilo, Bold za naslove.
const clashGrotesk = localFont({
  src: [
    { path: "../fonts/ClashGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ClashGrotesk-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-grotesk",
  display: "swap",
});

const description =
  "Klub mariborskih študentov (KMŠ): dogodki, delavnice, koncerti, projekti in članstvo za študente in dijake v Mariboru.";

// Naslov objavljene strani (Vercel ga nastavi sam); potreben za absolutne povezave do slike za deljenje.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "sl_SI",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sl" className={clashGrotesk.variable}>
      <body>
        <a href="#vsebina" className="skip-link">
          Preskoči na vsebino
        </a>
        <Header />
        <main id="vsebina">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
