import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { join } from "node:path";
import { PRESS_PRINT_END } from "@/components/press-reveal";

/**
 * Contract tests for the scroll print.
 *
 * `home-motion.css` and `PressReveal` only work together: the stylesheet decides
 * what each block looks like at a given scroll progress, and the latch decides
 * when to stop animating it. A drift in either number is invisible in code
 * review and only shows up as a block that either un-prints or never finishes,
 * so the values are pinned here instead.
 */

const css = readFileSync(
  join(process.cwd(), "src/app/home-motion.css"),
  "utf8",
);

/** The body of `@keyframes name { … }`, with nested blocks balanced. */
function keyframeBody(source: string, name: string): string {
  const start = source.indexOf(`@keyframes ${name} {`);
  expect(start, `@keyframes ${name} is missing`).toBeGreaterThan(-1);
  let depth = 0;
  let index = source.indexOf("{", start);
  const open = index;
  for (; index < source.length; index += 1) {
    if (source[index] === "{") depth += 1;
    if (source[index] === "}") depth -= 1;
    if (depth === 0) break;
  }
  return source.slice(open + 1, index);
}

/** Every prop name declared inside a keyframes body. */
function properties(body: string): string[] {
  return [...body.matchAll(/^\s*([a-z-]+)\s*:/gm)].map((match) => match[1]);
}

const MOTION_PROPERTIES = new Set([
  "opacity",
  "translate",
  "scale",
  "rotate",
  "transform",
]);

const STAFF = [
  "src/components/why-me-section.tsx",
  "src/components/projects-section.tsx",
  "src/components/estimator-section.tsx",
  "src/components/contact-section.tsx",
  "src/components/site-footer.tsx",
  "src/components/press-chapter.tsx",
  "src/components/printed-heading.tsx",
];

function componentSource(): string {
  return STAFF.map((file) =>
    readFileSync(join(process.cwd(), file), "utf8"),
  ).join("\n");
}

describe("scroll print contract", () => {
  it("keeps the latch in step with the latest beat range", () => {
    const ends = [...css.matchAll(/animation-range:\s*([^;]*);/g)].flatMap(
      (range) => [...range[1].matchAll(/(\d+)%/g)].map((n) => Number(n[1]) / 100),
    );
    expect(ends.length).toBeGreaterThan(0);
    expect(Math.max(...ends)).toBe(PRESS_PRINT_END);
  });

  it("animates only compositor properties", () => {
    const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(
      (match) => match[1],
    );
    expect(names.length).toBeGreaterThan(10);
    for (const name of names) {
      for (const property of properties(keyframeBody(css, name))) {
        expect(
          MOTION_PROPERTIES.has(property),
          `@keyframes ${name} animates ${property}`,
        ).toBe(true);
      }
    }
  });

  it("never names a keyframe it does not declare", () => {
    const declared = new Set(
      [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((match) => match[1]),
    );
    const used = [
      ...css.matchAll(/animation(?:-name)?:\s*([\w-]+)/g),
    ]
      .map((match) => match[1])
      .filter((name) => name !== "none");
    for (const name of used) {
      expect(declared.has(name), `${name} has no @keyframes`).toBe(true);
    }
  });

  it("keeps every press class a component writes defined in the stylesheet", () => {
    const tokens = new Set(
      [...componentSource().matchAll(/\bpress-[a-z][\w-]*/g)].map(
        (match) => match[0],
      ),
    );
    expect(tokens.size).toBeGreaterThan(10);
    for (const token of tokens) {
      expect(css.includes(token), `${token} is not styled`).toBe(true);
    }
  });

  it("arms the fallback engine for engines without scroll timelines", () => {
    const start = css.indexOf("@supports not (animation-timeline: view())");
    expect(start).toBeGreaterThan(-1);
    // The body of that at-rule, with nested blocks balanced.
    const open = css.indexOf("{", start);
    let depth = 0;
    let end = open;
    for (; end < css.length; end += 1) {
      if (css[end] === "{") depth += 1;
      if (css[end] === "}") depth -= 1;
      if (depth === 0) break;
    }
    const fallback = css.slice(open + 1, end);
    expect(fallback).toContain('[data-press="in"]');
    expect(fallback).toContain('[data-press="live"]');
    // The fallback must never introduce a second range contract: the latch is
    // the only place those percentages are allowed to exist.
    expect(fallback).not.toContain("animation-range");
  });

  it("never latches the scene tier", () => {
    const latch = readFileSync(
      join(process.cwd(), "src/components/press-reveal.tsx"),
      "utf8",
    );
    const selector = latch.match(/querySelectorAll<HTMLElement>\(\s*([\s\S]*?)\s*\)/);
    expect(selector).not.toBeNull();
    for (const scene of [".press-chapter", ".press-plate", ".press-rule"]) {
      expect(selector?.[1]).not.toContain(scene);
    }
  });
});
