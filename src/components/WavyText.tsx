import type { CSSProperties } from "react";
import "./wavy.css";

/** Text whose letters bob up and down one after another, like a wave. */
export default function WavyText({ text }: { text: string }) {
  let letter = 0;
  return (
    <>
      {/* Screen readers get the plain text, not one letter at a time. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            {/* Keeps a word from breaking across two lines. */}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, c) => (
                <span key={c} className="wavy-letter" style={{ "--i": letter++ } as CSSProperties}>{char}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
