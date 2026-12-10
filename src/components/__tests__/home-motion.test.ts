import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Contract tests for the Hybrid Home Motion architecture:
 *   - Hero stays CSS-first (`hero.css`) for instant LCP and zero JS gate.
 *   - Below-the-fold scroll & touch choreography uses `motion/react`
 *     (`LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`).
 *   - SSR HTML never hides content at `opacity: 0` (SEO + no-JS safety).
 *   - CSS keyframes animate only compositor-safe properties.
 */

const read = (relPath: string) =>
  readFileSync(join(process.cwd(), relPath), "utf8");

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

function properties(body: string): string[] {
  return [...body.matchAll(/^\s*([a-z-]+|--hero-score)\s*:/gm)].map(
    (match) => match[1],
  );
}

const COMPOSITOR_PROPERTIES = new Set([
  "opacity",
  "translate",
  "scale",
  "rotate",
  "transform",
  "stroke-dashoffset",
  "--hero-score",
]);

describe("hybrid home motion contract", () => {
  it("keeps hero.css and home-motion.css keyframes compositor-only", () => {
    for (const file of ["src/app/hero.css", "src/app/home-motion.css"]) {
      const css = read(file);
      const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(
        (match) => match[1],
      );
      expect(names.length, `${file} should declare keyframes`).toBeGreaterThan(0);
      for (const name of names) {
        for (const property of properties(keyframeBody(css, name))) {
          expect(
            COMPOSITOR_PROPERTIES.has(property),
            `${file} @keyframes ${name} animates non-compositor property ${property}`,
          ).toBe(true);
        }
      }
    }
  });

  it("keeps hero mobile spec-sheet pause and signature draw wired", () => {
    const heroCss = read("src/app/hero.css");
    expect(heroCss).toContain("scripting: enabled");
    expect(heroCss).toContain(".hero-signature-path");
    expect(heroCss).toContain(".hero-scroll-cue");
  });

  it("configures LazyMotion with reducedMotion='user' and wraps both / and PublicPageShell", () => {
    const provider = read("src/components/home-motion/motion-provider.tsx");
    expect(provider).toContain("LazyMotion");
    expect(provider).toContain("domAnimation");
    expect(provider).toContain('reducedMotion="user"');

    const homePage = read("src/app/page.tsx");
    expect(homePage).toContain("HomeMotionProvider");
    expect(homePage).not.toContain("PressReveal");

    const publicShell = read("src/components/public-page-shell.tsx");
    expect(publicShell).toContain("HomeMotionProvider");
  });

  it("never uses overflow: hidden on ScrollSection or opacity: 0 initial traps in scroll primitives", () => {
    const primitives = read("src/components/home-motion/scroll-primitives.tsx");
    expect(primitives).toContain("overflow-x-clip");
    expect(primitives).toContain("REST_CARD_STYLE");
    expect(primitives).not.toMatch(/overflow-hidden/);
    expect(primitives).not.toMatch(/initial=\{\{[^}]*opacity:\s*0/);

    const heading = read("src/components/printed-heading.tsx");
    expect(heading).not.toMatch(/opacity:\s*0/);
    expect(heading).toContain("y: 0, rotate: 0, scale: 1, opacity: 1");
  });

  it("suppresses infinite pulse/ping and sticky hover on touch devices in globals.css", () => {
    const globals = read("src/app/globals.css");
    expect(globals).toContain("@media (hover: none)");
    expect(globals).toContain(".animate-ping");
    expect(globals).toContain("@media (hover: hover)");
  });
});
