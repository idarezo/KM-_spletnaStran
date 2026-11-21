import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";

export default function NotFound() {
  return (
    <>
      <PageIntro title="Strani ni mogoče najti" />
      <p>
        <Link href="/">Nazaj na domov</Link>
      </p>
    </>
  );
}
