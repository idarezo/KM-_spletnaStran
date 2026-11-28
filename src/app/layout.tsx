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

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: `${siteConfig.name} (${siteConfig.shortName}) – spletna stran v pripravi.`,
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
