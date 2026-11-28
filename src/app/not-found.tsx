import { Band } from "@/components/ui/Band";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Čuj, te strani ni."
        lead="Povezava ne vodi nikamor. Pojdi nazaj in poglej, kaj dogaja."
      />
      <Band tone="cream">
        <ButtonLink label="Nazaj na domov" href="/" />
      </Band>
    </>
  );
}
