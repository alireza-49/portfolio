/**
 * The scene tier of a section's printing.
 *
 * `PressChapter` puts two pieces of paper behind a section instead of animating
 * its copy: the frame rule that draws itself as the sheet enters, and the
 * section's name, printed through the paper on the empty side and drifting
 * against the content. Both ride the section's own `--press-sheet` timeline on
 * engines with scroll timelines (`home-motion.css`); on engines without one,
 * `PressReveal` arms them with `data-press` as the section enters and they drift
 * only while it is on screen. They are never latched — they are the page's
 * depth, not its content.
 *
 * The word is a printed mark, not copy: it is `aria-hidden`, so a screen reader
 * hears the section's real heading once, and it repeats what the visitor is
 * already reading (the heading's own word) rather than inventing a label.
 *
 * A section opts in by carrying `.press-sheet` (the positioned, clipping,
 * isolating sheet the decor needs) and rendering this as its first child.
 */
export function PressChapter({ word }: { word: string }) {
  return (
    <>
      <span aria-hidden className='press-rule' />
      <div aria-hidden className='press-chapter'>
        <span className='press-chapter__word'>{word}</span>
      </div>
    </>
  );
}
