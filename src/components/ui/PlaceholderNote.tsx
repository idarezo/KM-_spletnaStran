interface PlaceholderNoteProps {
  /** Če je false, se ne prikaže nič. */
  show?: boolean;
  text?: string;
}

/** Oznaka za vzorčno vsebino, ki ni resnična. */
export function PlaceholderNote({
  show = true,
  text = "Vzorčna vsebina (placeholder)",
}: PlaceholderNoteProps) {
  if (!show) return null;
  return (
    <p>
      <small>[{text}]</small>
    </p>
  );
}
