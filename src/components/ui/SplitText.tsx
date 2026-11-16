import type { CSSProperties } from "react";

/**
 * Splits text into masked words for the `words` Reveal variant.
 * Words listed in `accentWords` (compared without punctuation, case-insensitive)
 * are set in gold italic. The full sentence stays as normal text for screen readers.
 */
export default function SplitText({
  text,
  accentWords = [],
  startIndex = 0,
}: {
  text: string;
  accentWords?: readonly string[];
  startIndex?: number;
}) {
  const normalize = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}#.+-]/gu, "").replace(/[.]+$/, "");
  const accents = new Set(accentWords.map(normalize));
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <>
      {words.map((word, i) => {
        const isAccent = accents.has(normalize(word));
        return (
          <span key={`${word}-${i}`}>
            <span className="split-word">
              <span className="split-word-inner" style={{ "--i": startIndex + i } as CSSProperties}>
                {isAccent ? <span className="text-gold font-medium italic">{word}</span> : word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </>
  );
}
