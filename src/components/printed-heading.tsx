"use client";

import { Fragment, useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

function KineticWord({
  word,
  index,
  total,
  progress,
  reduce,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const step = total > 1 ? 0.45 / total : 0;
  const start = Math.min(0.55, index * step);
  const end = Math.min(1, start + 0.52);
  const tilt = index % 2 === 0 ? 3.2 : -3.2;

  const y = useTransform(progress, [start, end], [14, 0]);
  const rotate = useTransform(progress, [start, end], [tilt, 0]);
  const scale = useTransform(progress, [start, end], [1.08, 1]);
  const opacity = useTransform(progress, [start, end], [0.5, 1]);

  return (
    <m.span
      aria-hidden
      className="press-word inline-block"
      style={
        reduce
          ? { y: 0, rotate: 0, scale: 1, opacity: 1 }
          : { y, rotate, scale, opacity }
      }
    >
      {word}
    </m.span>
  );
}

/**
 * A heading that prints word by word directly under the visitor's scroll.
 *
 * Keeps an `sr-only` copy of the full sentence for screen readers and SEO,
 * and preserves literal spaces between words so line wrapping matches plain text.
 */
export function PrintedHeading({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduce = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 62%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 24,
    mass: 0.4,
  });

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          <KineticWord
            word={word}
            index={index}
            total={words.length}
            progress={smooth}
            reduce={reduce}
          />
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
