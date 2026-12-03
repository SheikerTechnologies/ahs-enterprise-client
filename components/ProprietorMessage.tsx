const body =
  "space-y-5 text-[0.98rem] leading-relaxed text-ink-muted md:text-[1.05rem]";

export function ProprietorMessageContent({
  paragraphs,
  closing,
}: {
  paragraphs: string[];
  closing: string;
  // Kept in the props so the Bengali data stays reachable from settings, but it
  // is deliberately not rendered: it is the letter of an older version.
  // TODO(owner): provide a Bengali version of the new letter.
  bengaliHeading?: string;
  bengaliParagraphs?: string[];
}) {
  return (
    <div>
      <div className={body}>
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        {closing && (
          <p className="border-l-2 border-buoy pl-5 font-medium text-ink">
            {closing}
          </p>
        )}
      </div>
    </div>
  );
}
