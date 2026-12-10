import {
  ScrollChapter,
  ScrollRule,
} from "@/components/home-motion/scroll-primitives";

/**
 * The scene tier of a section's printing: top coral rule + drifting chapter word.
 */
export function PressChapter({ word }: { word: string }) {
  return (
    <>
      <ScrollRule variant="top" />
      <ScrollChapter word={word} />
    </>
  );
}
