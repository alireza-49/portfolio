"use client";

import { useEffect } from "react";

/**
 * Where a block counts as printed, as a fraction of its whole trip through the
 * viewport.
 *
 * Exported because it is a contract between two files: the stylesheet decides
 * when a block is printed (the latest `cover` end among the beat ranges), this
 * file decides when to forget the animation — and a mismatch would either latch
 * a block mid-reveal or leave the latch checking every frame forever.
 * `home-motion.test.ts` fails the build if they disagree.
 */
export const PRESS_PRINT_END = 0.54;

/** Blocks whose scrubbed animation has to stop once it has printed. */
const LATCH_SELECTOR =
  ".press-in, .press-stagger > *, .press-stamp, .press-shot-host, .press-word, .press-card-foot";

/**
 * Every block the fallback engine arms as it enters — the same set the
 * stylesheet's `[data-press="in"]` tier styles.
 */
const ARM_SELECTOR = [
  ".press-in",
  ".press-stagger > *",
  ".press-stamp",
  ".press-shot-host",
  ".press-rule",
  ".press-reg",
  ".press-gauge",
  ".press-rows",
  ".press-total",
  ".press-word",
  ".press-card-foot",
].join(",");

/** Decor that drifts once, while its own section is on screen. */
const LIVE_SELECTOR = ".press-chapter, .press-plate, .press-ticker";

/**
 * Engine A — keeps a printed block printed on engines with scroll timelines.
 *
 * The reveal is a CSS scroll animation, so it is scrubbed by the scroll
 * position: without this latch, a finished section would un-print as soon as the
 * page moved back up. Here each block is marked once its reveal has completed,
 * and one rule in `home-motion.css` drops the animation, handing the block back
 * to its resting state — the values the last keyframe already holds, so nothing
 * visibly changes.
 *
 * The latch point is relative to the block's height (its `cover` progress), so
 * only the blocks currently on screen are measured: an IntersectionObserver
 * keeps the candidate list, and a scroll frame reads a handful of rectangles
 * instead of all forty. The one full pass at mount marks everything already past
 * the line, so a restored scroll position or a jump never leaves a block
 * un-printed behind the reader.
 */
function startLatch() {
  const pending = new Set(
    document.querySelectorAll<HTMLElement>(LATCH_SELECTOR),
  );
  if (!pending.size) return () => {};

  let io: IntersectionObserver | null = null;
  let frame = 0;
  const inView = new Set<Element>();

  const stop = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    io?.disconnect();
    io = null;
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };

  const sweep = () => {
    frame = 0;
    const viewport = window.innerHeight;
    for (const element of inView) {
      const block = element as HTMLElement;
      if (!pending.has(block)) continue;
      const { top, height } = block.getBoundingClientRect();
      const trip = viewport + height;
      if (trip <= 0) continue;
      if ((viewport - top) / trip < PRESS_PRINT_END) continue;
      block.dataset.press = "done";
      pending.delete(block);
      inView.delete(block);
      io?.unobserve(block);
    }
    if (!pending.size) stop();
  };

  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(sweep);
  };

  const viewport = window.innerHeight;
  for (const block of [...pending]) {
    const { top, height } = block.getBoundingClientRect();
    const trip = viewport + height;
    if (trip <= 0) continue;
    if ((viewport - top) / trip < PRESS_PRINT_END) continue;
    block.dataset.press = "done";
    pending.delete(block);
  }

  if (!pending.size) return () => {};

  io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      schedule();
    },
    { threshold: 0 },
  );

  for (const block of pending) io.observe(block);

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });

  return stop;
}

/**
 * Engine B — the same print on engines without scroll timelines.
 *
 * iOS 18 and older, Firefox before 159 and Samsung Internet before 23 have no
 * `animation-timeline`, which until now meant this page had no motion at all on
 * those phones: every reveal sat inside `@supports (animation-timeline: view())`.
 * Here one observer arms a block with `data-press="in"` as it enters and the
 * stylesheet plays the same keyframes once, with the same easing. Nothing runs
 * per frame, each block is unobserved after its entrance, and a visitor who
 * never gets an observer simply sees the finished page.
 */
function startFallback() {
  const targets = document.querySelectorAll<HTMLElement>(ARM_SELECTOR);
  const live = document.querySelectorAll<HTMLElement>(LIVE_SELECTOR);
  if (!targets.length && !live.length) return () => {};

  const entrance = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.press = "in";
        entrance.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );

  for (const target of targets) entrance.observe(target);

  /* The scene tier stops when it leaves: an off-screen drift is battery spent
     on nobody. */
  const scene = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) element.dataset.press = "live";
        else if (element.dataset.press === "live") delete element.dataset.press;
      }
    },
    { threshold: 0 },
  );

  for (const element of live) scene.observe(element);

  return () => {
    entrance.disconnect();
    scene.disconnect();
  };
}

/**
 * Starts the right print engine for this browser.
 *
 * Exactly one runs: the modern path adds no observers and no listeners at all,
 * and the fallback path is inert on every engine that has scroll timelines.
 * Reduced motion starts neither.
 */
export function PressReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scrubbed =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: view()");
    return scrubbed ? startLatch() : startFallback();
  }, []);

  return null;
}
