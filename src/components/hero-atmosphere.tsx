"use client";

import { useEffect, type RefObject } from "react";

type HeroMotionRef = RefObject<HTMLElement | null>;

const clampUnit = (value: number) => Math.min(1, Math.max(-1, value));
const clampProgress = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Scroll drift and pointer depth for the hero — one driver, both devices.
 *
 * This used to bail out on coarse pointers, which is why a phone got a static
 * hero: the one thing that made the sheet feel printed only ever ran for a
 * mouse. Now the scroll pass runs everywhere (it is one custom property on one
 * element, coalesced into a single frame) and the pointer pass adds the depth a
 * mouse can feel.
 *
 * The whole layer movement is a CSS transform reading `--hero-*`, so React never
 * re-renders. Nothing here touches layout in a scroll handler: the hero's top and
 * height are cached on load and on resize, so a scroll frame is one cheap
 * property read (`scrollY`) and at most three writes — and it stops entirely
 * once the hero has left the viewport.
 *
 * Reduced motion drops every property back to rest, and the pointer pass only
 * exists on a hover-capable fine pointer.
 */
export function useHeroMotion(ref: HeroMotionRef) {
  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    let top = 0;
    let height = 1;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let scrollP = 0;
    let frame = 0;

    /* Layout is read here and only here — mount, resize, fonts arriving, a
       pointer entering — never in the scroll handler. `rect + scrollY` rather
       than `offsetTop`, so a positioned ancestor cannot skew the numbers. */
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      top = rect.top + window.scrollY;
      height = rect.height || 1;
    };

    const write = (name: string, value: string) => {
      if (stage.style.getPropertyValue(name) !== value) {
        stage.style.setProperty(name, value);
      }
    };

    /* One flush per frame for both inputs, and only the properties that
       actually changed are written. */
    const flush = () => {
      frame = 0;
      write("--hero-sy", scrollP.toFixed(3));
      write("--hero-px", pointerX.toFixed(3));
      write("--hero-py", pointerY.toFixed(3));
      if (scrollP > 0.05) {
        if (stage.dataset.scrolled !== "true") stage.dataset.scrolled = "true";
      } else if (stage.dataset.scrolled) {
        delete stage.dataset.scrolled;
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(flush);
    };

    const stop = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    /* Back to rest now, not next frame — a throttled tab must not keep an
       offset the CSS is still reading. */
    const settle = () => {
      stop();
      pointerX = 0;
      pointerY = 0;
      scrollP = 0;
      stage.style.removeProperty("--hero-px");
      stage.style.removeProperty("--hero-py");
      stage.style.removeProperty("--hero-sy");
      delete stage.dataset.scrolled;
    };

    const onScroll = () => {
      if (!visible || reduced.matches) return;
      scrollP = clampProgress((window.scrollY - top) / height);
      schedule();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!fine.matches || reduced.matches) return;
      pointerX = clampUnit((event.clientX / window.innerWidth) * 2 - 1);
      pointerY = clampUnit(
        ((event.clientY - (top - window.scrollY)) / height) * 2 - 1,
      );
      schedule();
    };

    const onPointerLeave = () => {
      if (!fine.matches) return;
      pointerX = 0;
      pointerY = 0;
      stop();
      stage.style.removeProperty("--hero-px");
      stage.style.removeProperty("--hero-py");
    };

    const onResize = () => {
      measure();
      if (reduced.matches) {
        settle();
        return;
      }
      schedule();
    };

    /* Re-read both preferences on change and either resume or hand the layers
       back to rest. */
    const sync = () => {
      measure();
      if (reduced.matches) {
        settle();
        return;
      }
      schedule();
    };

    /* Only while the hero is on screen: below it there is nothing to move, and
       an off-screen page should not answer a scroll at all. */
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1]?.isIntersecting ?? true;
        if (visible) {
          onScroll();
          return;
        }
        scrollP = 0;
        stop();
        write("--hero-sy", "0.000");
      },
      { threshold: 0 },
    );
    io.observe(stage);

    measure();
    onScroll();

    document.fonts?.ready.then(measure).catch(() => {});

    stage.addEventListener("pointerenter", onResize);
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduced.addEventListener("change", sync);
    fine.addEventListener("change", sync);

    return () => {
      io.disconnect();
      stop();
      stage.removeEventListener("pointerenter", onResize);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
      stage.style.removeProperty("--hero-px");
      stage.style.removeProperty("--hero-py");
      stage.style.removeProperty("--hero-sy");
    };
  }, [ref]);
}

/** One corner of printed crop marks; the path is normalised to a length of 1. */
function CropMark({ corner, path }: { corner: string; path: string }) {
  return (
    <span className={`hero-crop hero-crop--${corner}`}>
      <svg viewBox='0 0 16 16'>
        <path d={path} pathLength={1} />
      </svg>
    </span>
  );
}

/**
 * Decorative half of the hero: registration grid, colour fields, loose ink,
 * crop marks, the press sweep and paper grain. Purely presentational — every
 * layer sits behind the content and is `aria-hidden`.
 *
 * The bed is built from paint, not filters: gradients instead of blur, pre-mixed
 * alpha instead of blend modes, one static grain tile. It looks the same and
 * costs a fraction of what three blurred megapixel layers did on a phone.
 */
export function HeroAtmosphere() {
  return (
    <div aria-hidden className='hero-atmosphere'>
      <span className='hero-grid' />

      <div className='hero-bloom hero-bloom--mustard'>
        <span />
      </div>
      <div className='hero-bloom hero-bloom--coral'>
        <span />
      </div>
      <div className='hero-bloom hero-bloom--teal'>
        <span />
      </div>

      <div className='hero-blot hero-blot--a'>
        <span />
      </div>
      <div className='hero-blot hero-blot--b'>
        <span />
      </div>
      <div className='hero-blot hero-blot--c'>
        <span />
      </div>

      <CropMark corner='tl' path='M1 15V1h14' />
      <CropMark corner='tr' path='M15 15V1H1' />
      <CropMark corner='bl' path='M1 1v14h14' />
      <CropMark corner='br' path='M15 1v14H1' />

      <span className='hero-sweep' />
      <span className='hero-grain' />
    </div>
  );
}
