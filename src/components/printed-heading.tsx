import { Fragment, type CSSProperties } from "react";

/**
 * A heading that prints word by word.
 *
 * The sheet's motion is scrubbed by the scroll (`home-motion.css`), so the
 * stagger cannot live in a timer: each word carries its own `view()` timeline
 * and shifts its `animation-range` by `--wi`, which the stylesheet multiplies.
 * On an engine without scroll timelines the same spans are armed once by
 * `PressReveal` and land a beat apart with `animation-delay`.
 *
 * The words are `aria-hidden` and the sentence is repeated once in an `sr-only`
 * node: a screen reader should hear the heading, not eight fragments of it.
 * Splitting happens on the server, so the markup is identical on every render
 * and the prerendered heading is the finished heading.
 */
export function PrintedHeading({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      <span className='sr-only'>{text}</span>
      {words.map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          <span
            aria-hidden
            className='press-word'
            style={
              {
                "--wi": index,
                // Alternate the settle so a row of words reads as printed, not
                // as one block moving: ±1.1deg, never enough to tilt a line.
                "--press-word-rotate": `${index % 2 === 0 ? 1.1 : -1.1}deg`,
              } as CSSProperties
            }
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
