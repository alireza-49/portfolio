// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, createElement, StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { HomeMotionProvider } from "@/components/home-motion/motion-provider";
import {
  AnimatedPersianNumber,
  ScrollCard,
  ScrollSection,
  TapInkBurst,
} from "@/components/home-motion/scroll-primitives";
import { PrintedHeading } from "@/components/printed-heading";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const mounted: { root?: Root; container: HTMLElement }[] = [];

afterEach(async () => {
  for (const { root, container } of mounted.splice(0)) {
    await act(async () => {
      root?.unmount();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    container.remove();
  }
  vi.restoreAllMocks();
});

describe("home-motion SSR and touch primitives", () => {
  it("renders ScrollSection, ScrollCard, and PrintedHeading readable in SSR without opacity:0", () => {
    const html = renderToString(
      createElement(
        HomeMotionProvider,
        null,
        createElement(
          ScrollSection,
          { id: "test-section" },
          createElement(
            "h2",
            null,
            createElement(PrintedHeading, { text: "طراحی وب دست‌ساز" }),
          ),
          createElement(
            ScrollCard,
            { variant: "tilt-odd" },
            createElement("p", null, "محتوای قابل خواندن برای سئو"),
          ),
        ),
      ),
    );

    expect(html).toContain("طراحی وب دست‌ساز");
    expect(html).toContain("محتوای قابل خواندن برای سئو");
    expect(html).toContain("sr-only");
    // A missed viewport callback must leave the full-size, printed layout.
    expect(html).not.toMatch(/opacity: *0[.]|transform: *(translate|rotate|scale)/);
    expect(html).not.toMatch(/opacity:\s*0(?:[;"]|$)/);
  });

  it("renders AnimatedPersianNumber in Persian digits on SSR (integers and decimals)", () => {
    const intHtml = renderToString(
      createElement(
        HomeMotionProvider,
        null,
        createElement(AnimatedPersianNumber, { value: 145 }),
      ),
    );
    expect(intHtml).toContain("۱۴۵");

    const decHtml = renderToString(
      createElement(
        HomeMotionProvider,
        null,
        createElement(AnimatedPersianNumber, { value: "2.5" }),
      ),
    );
    expect(decHtml).toContain("۲٫۵");
  });

  it("spawns and cleans up tap ink particles on pointerDown in TapInkBurst", async () => {
    vi.useFakeTimers();
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    mounted.push({ root, container });

    await act(async () => {
      root.render(
        createElement(
          StrictMode,
          null,
          createElement(
            HomeMotionProvider,
            null,
            createElement(
              TapInkBurst,
              null,
              createElement("button", { type: "button" }, "تست لمس"),
            ),
          ),
        ),
      );
    });

    const host = container.firstElementChild as HTMLElement;
    expect(host.querySelectorAll(".tap-ink-dot").length).toBe(0);

    await act(async () => {
      host.dispatchEvent(
        new PointerEvent("pointerdown", {
          bubbles: true,
          clientX: 20,
          clientY: 20,
        }),
      );
    });

    expect(host.querySelectorAll(".tap-ink-dot").length).toBeGreaterThan(0);

    await act(async () => {
      vi.advanceTimersByTime(600);
    });

    expect(host.querySelectorAll(".tap-ink-dot").length).toBe(0);
    vi.useRealTimers();
  });
});
