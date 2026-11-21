import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: `${siteConfig.name} (${siteConfig.shortName}) – spletna stran v pripravi.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sl">
      <body>
        <Header />
        <main id="vsebina">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
