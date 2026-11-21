import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <h1 id="hero-heading">{siteConfig.slogan}</h1>
      <p>{siteConfig.name} – spletna stran v pripravi.</p>
      <p>
        <Link href="/clanstvo">Včlani se</Link>
      </p>
    </section>
  );
}
