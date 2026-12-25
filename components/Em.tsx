"use client";

import { Fragment } from "react";

/**
 * Em — italic emphasis word, split into per-letter animated spans.
 * Mirrors the original letter-split headline animation (GSAP on voyc.ai).
 * Letters are grouped into word wrappers (inline-block + nowrap) so lines
 * can only break between words — voyc.ai's splitter never breaks mid-word.
 * An optional upright tail (e.g. the trailing period) is kept un-animated.
 */
export default function Em({ children, tail }: { children: string; tail?: string }) {
  // Arabic script must never be letter-split (breaks joining); animate whole words.
  if (/[\u0600-\u06FF]/.test(children)) {
    return (
      <em>
        {children.split(" ").map((word, wi) => (
          <Fragment key={wi}>
            {wi > 0 ? " " : null}
            <span className="word"><span style={{ "--i": wi } as React.CSSProperties}>{word}</span></span>
          </Fragment>
        ))}
        {tail ? <span className="tail">{tail}</span> : null}
      </em>
    );
  }
  const words = children.split(" ");
  let i = 0; // continuous letter index across the whole phrase (drives delay)
  return (
    <em>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? " " : null}
          <span className="word">
            {[...word].map((c) => (
              <span key={i} style={{ "--i": i++ } as React.CSSProperties}>
                {c}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
      {tail ? <span className="tail">{tail}</span> : null}
    </em>
  );
}
