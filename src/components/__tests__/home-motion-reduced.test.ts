// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, createElement, StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { HomeMotionProvider } from "@/components/home-motion/motion-provider";
import { ScrollCard } from "@/components/home-motion/scroll-primitives";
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
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("reduced motion", () => {
  it("rests cards and heading words with no entrance offset", async () => {
    // A visitor with "reduce motion" on must never get a shifted or faded card.
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: /prefers-reduced-motion/.test(query),
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    }));

    // jsdom has no IntersectionObserver; this stub never reports a view, which
    // is exactly the case that used to leave a card at its start offset.
    class SilentObserver {
      root = null;
      rootMargin = "0px";
      thresholds: number[] = [];
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    }
    vi.stubGlobal("IntersectionObserver", SilentObserver);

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
              ScrollCard,
              { variant: "tilt-odd" },
              createElement("p", null, "کارت"),
            ),
            createElement(
              "h2",
              null,
              createElement(PrintedHeading, { text: "سرتیتر آزمایشی" }),
            ),
          ),
        ),
      );
    });

    const card = container.querySelector("p")?.parentElement as HTMLElement;
    expect(card).toBeTruthy();
    expect(card.style.cssText).not.toContain("0.86");

    const words = [...container.querySelectorAll(".press-word")] as HTMLElement[];
    expect(words.length).toBeGreaterThan(0);
    for (const word of words) {
      expect(["", "1"]).toContain(word.style.opacity);
    }
  });
});
