interface AccentTitleProps {
  text: string;
  /** Substring of `text` marked as the accent phrase (same font as the rest). Ignored if it is not found. */
  accent?: string;
}

/** Headline with one marked accent phrase, set in the same font as the rest. */
export function AccentTitle({ text, accent }: AccentTitleProps) {
  const start = accent ? text.lastIndexOf(accent) : -1;
  if (!accent || start === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, start)}
      <span className="accent">{accent}</span>
      {text.slice(start + accent.length)}
    </>
  );
}
