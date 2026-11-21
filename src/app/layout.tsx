import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klub mariborskih študentov",
  description: "Klub mariborskih študentov (KMŠ) – spletna stran v pripravi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sl">
      <body>{children}</body>
    </html>
  );
}
