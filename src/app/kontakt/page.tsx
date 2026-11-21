import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "Kontakt" };

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageIntro title="Kontakt" description="Pišite nam ali nas obiščite." />
      <address>
        <p>{siteConfig.city}</p>
        <p>E-pošta: {contact.email}</p>
        <p>Telefon: {contact.phone}</p>
        <p>Naslov: {contact.address}</p>
      </address>
      <PlaceholderNote text="Začasni kontaktni podatki" />
    </>
  );
}
