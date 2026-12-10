/** Zasuk med -3° in 3°, izračunan iz sluga: isti listek je vedno nagnjen enako. */
export function tiltFor(slug: string): number {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) % 1009;
  const size = 0.8 + (hash % 23) / 10; // 0,8°–3°
  return hash % 2 === 0 ? size : -size;
}
