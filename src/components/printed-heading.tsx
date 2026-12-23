"use client";

import { useHomeReducedMotion } from "@/components/home-motion/motion-provider";

import { Fragment, useRef } from "react";
import { m, useInView } from "motion/react";

const EASE_OUT_PRINT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WORD_REST = { y: 0, rotate: 0, scale: 1, opacity: 1 } as const;

function KineticWord({
  word,
  index,
  inView,
  reduce,
}: {
  word: string;
  index: number;
  inView: boolean;
  reduce: boolean | null;
}) {
  const tilt = index % 2 === 0 ? 3.2 : -3.2;

  return (
    <m.span
      aria-hidden
      className="press-word inline-block"
initial={reduce ? false : { y: 14, rotate: tilt, scale: 1.08, opacity: 0.5 }}
      animate={inView || reduce ? WORD_REST : undefined}
      transition={{
        duration: reduce ? 0 : 0.5,
        delay: reduce ? 0 : Math.min(0.32, index * 0.035),
        ease: EASE_OUT_PRINT,
      }}
    >
      {word}
    </m.span>
  );
}

/**
 * A heading that prints word by word when it enters the viewport.
 *
 * The stagger runs on time (`useInView({ once: true })` + `animate`), so the
 * sentence always finishes even when the visitor stops scrolling. `animate`
 * always resolves to the rest state, so a word can never stay half printed. Words never
 * start invisible (the first frame stays at half opacity), so the SSR markup is
 * readable for SEO and no-JS.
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
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          <KineticWord
            word={word}
            index={index}
            inView={inView}
            reduce={reduce}
          />
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
