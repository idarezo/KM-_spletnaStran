interface PageIntroProps {
  title: string;
  description?: string;
}

/** Glavni naslov (h1) notranjih strani. */
export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <header>
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </header>
  );
}
