import { getEventBySlug } from "@/lib/content";
import { eventToIcs } from "@/lib/ics";

/** Prenos dogodka za koledar (.ics). */
export async function GET(_request: Request, { params }: RouteContext<"/dogodki/[slug]/koledar">) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  const ics = event ? eventToIcs(event) : null;
  if (!ics) return new Response("Not found", { status: 404 });

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.ics"`,
    },
  });
}
