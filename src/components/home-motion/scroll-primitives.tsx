"use client";

import { useHomeReducedMotion } from "@/components/home-motion/motion-provider";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import {
  animate,
  m,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "cn";

type SectionScrollValue = {
  smooth: MotionValue<number>;
};

const SectionScrollContext = createContext<SectionScrollValue | null>(null);

const SECTION_SPRING = { stiffness: 140, damping: 24, mass: 0.4 } as const;
const CARD_SPRING = { stiffness: 200, damping: 26, mass: 0.35 } as const;
const TAP_SPRING = { type: "spring", stiffness: 500, damping: 28 } as const;
const REST_TRANSFORM = { x: 0, y: 0, rotate: 0, scale: 1 } as const;
const REST_CARD_STYLE = {
  x: 0,
  y: 0,
  rotate: 0,
  scale: 1,
  opacity: 1,
} as const;
const EASE_OUT_PRINT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

function toPersianDigits(value: number | string): string {
  return String(value)
    .replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])
    .replace(/\./g, "٫");
}

export function useSectionScroll() {
  return useContext(SectionScrollContext);
}

/**
 * Section-level scroll tracker.
 *
 * Runs a single `useScroll` + `useSpring` per section and shares it via
 * context so the ambient layers (chapter word, plates, drift) move together
 * with zero redundant scroll observers. Entrances never read it: they play on
 * time from `useInView`. Uses `overflow-x-clip` (never `overflow: hidden`) so
 * scroll measurements and sticky descendants stay intact.
 */
export function ScrollSection({
  id,
  as = "section",
  className,
  children,
}: {
  id?: string;
  as?: "section" | "footer";
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, SECTION_SPRING);

  const Tag = as === "footer" ? m.footer : m.section;

  return (
    <SectionScrollContext.Provider value={{ smooth }}>
      <Tag
        ref={ref as never}
        id={id}
        className={cn("press-sheet overflow-x-clip", className)}
      >
        {children}
      </Tag>
    </SectionScrollContext.Provider>
  );
}

/**
 * Large background chapter watermark that counter-drifts across the section.
 */
export function ScrollChapter({ word }: { word: string }) {
  const section = useSectionScroll();
  const reduce = useHomeReducedMotion();
  const fallback = useMotionValue(0.5);
  const source = section?.smooth ?? fallback;

  const y = useTransform(source, [0, 0.5, 1], [72, 0, -72]);
  const x = useTransform(source, [0, 1], [-18, 18]);
  const opacity = useTransform(source, [0, 0.5, 1], [0.04, 0.11, 0.04]);

  return (
    <div aria-hidden className="press-chapter">
      <m.span
        className="press-chapter__word"
        style={
          reduce || !section
            ? { ...REST_TRANSFORM, opacity: 0.06 }
            : { y, x, opacity }
        }
      >
        {word}
      </m.span>
    </div>
  );
}

/**
 * Decorative dashed riso plate that rotates and drifts on scroll (mobile + desktop).
 */
export function ScrollPlate({ className }: { className?: string }) {
  const section = useSectionScroll();
  const reduce = useHomeReducedMotion();
  const fallback = useMotionValue(0.5);
  const source = section?.smooth ?? fallback;

  const y = useTransform(source, [0, 1], [-28, 36]);
  const rotate = useTransform(source, [0, 1], [-18, 24]);

  return (
    <m.span
      aria-hidden
      className={cn("press-plate", className)}
      style={reduce || !section ? REST_TRANSFORM : { y, rotate }}
    />
  );
}

/**
 * Coral ink rule or heading registration sweep, printed once on view entry.
 */
export function ScrollRule({ variant = "top" }: { variant?: "top" | "reg" }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });

  if (variant === "reg") {
    return (
      <span ref={ref} aria-hidden className="press-reg">
        <m.span
          className="press-reg__band"
          initial={reduce ? { opacity: 0 } : { x: "100%", opacity: 0 }}
          animate={
            inView && !reduce
              ? {
                  x: ["100%", "-100%"],
                  opacity: [0, 1, 1, 0],
                  transition: { duration: 0.9, ease: EASE_OUT_PRINT },
                }
              : undefined
          }
        />
      </span>
    );
  }

  return (
    <m.span
      ref={ref}
      aria-hidden
      className="press-rule"
      initial={{ scaleX: 0 }}
      animate={inView || reduce ? { scaleX: 1 } : undefined}
      transition={{ duration: 0.6, ease: EASE_OUT_PRINT }}
    />
  );
}


export type ScrollCardVariant =
  | "tilt-odd"
  | "tilt-even"
  | "featured"
  | "sheet"
  | "soft";

/**
 * Card entrance that plays on time once the card enters the viewport, plus an
 * optional touch press.
 *
 * The animation is not tied to scroll position, so it finishes even when the
 * visitor stops scrolling. `animate` always resolves to the rest state (even
 * under reduced motion), so a card can never stay at its start offset.
 *
 * Never starts at `opacity: 0` so SSR HTML, Googlebot, and slow hydration
 * always see readable content with zero CLS.
 */
export function ScrollCard({
  children,
  className,
  variant = "tilt-odd",
  interactive = false,
  delay = 0,
}: {
  children?: ReactNode;
  className?: string;
  variant?: ScrollCardVariant;
  interactive?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.05 });

  const xFrom = variant === "tilt-odd" ? 32 : variant === "tilt-even" ? -32 : 0;
  const yFrom =
    variant === "featured"
      ? 64
      : variant === "sheet"
        ? 56
        : variant === "soft"
          ? 28
          : 52;
  const rotateFrom =
    variant === "tilt-odd"
      ? 3.2
      : variant === "tilt-even"
        ? -3.2
        : variant === "sheet"
          ? -2.2
          : 0;
  const scaleFrom =
    variant === "featured"
      ? 0.89
      : variant === "sheet"
        ? 0.9
        : variant === "soft"
          ? 0.95
          : 0.88;

  return (
    <m.div
      ref={ref}
      className={cn("press-card", className)}
      initial={false}
      animate={
        inView && !reduce
          ? {
              x: [xFrom, 0],
              y: [yFrom, 0],
              rotate: [rotateFrom, 0],
              scale: [scaleFrom, 1],
              opacity: [0.86, 1],
              transition: {
                ...CARD_SPRING,
                delay: Math.min(0.08, delay * 0.06),
              },
            }
          : REST_CARD_STYLE
      }
      whileTap={
        interactive && !reduce
          ? { scale: 0.97, x: 2, y: 2, transition: TAP_SPRING }
          : undefined
      }
      transition={TAP_SPRING}
    >
      {children}
    </m.div>
  );
}

type DriftRange = {
  yRange: [number, number];
  xRange: [number, number];
  rotateRange: [number, number];
  scaleRange: [number, number];
};

/**
 * One drift layer: maps a single motion value onto the four transforms.
 *
 * Both drift paths render this same element with the same class and style, so a
 * drift fed by the section tracker looks exactly like one with its own tracker.
 */
function DriftLayer({
  source,
  className,
  children,
  elementRef,
  yRange,
  xRange,
  rotateRange,
  scaleRange,
}: DriftRange & {
  source: MotionValue<number>;
  className?: string;
  children?: ReactNode;
  elementRef?: Ref<HTMLDivElement>;
}) {
  const reduce = useHomeReducedMotion();
  const y = useTransform(source, [0, 1], yRange);
  const x = useTransform(source, [0, 1], xRange);
  const rotate = useTransform(source, [0, 1], rotateRange);
  const scale = useTransform(source, [0, 1], scaleRange);

  return (
    <m.div
      ref={elementRef}
      className={className}
      style={reduce ? REST_TRANSFORM : { y, x, rotate, scale }}
    >
      {children}
    </m.div>
  );
}

/**
 * A drift with its own tracker, for a `local` drift or one that sits outside a
 * `ScrollSection`. Only this path pays for a `useScroll` + `useSpring`.
 */
function TrackedDrift({
  className,
  children,
  yRange,
  xRange,
  rotateRange,
  scaleRange,
}: DriftRange & { className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, SECTION_SPRING);

  return (
    <DriftLayer
      elementRef={ref}
      source={smooth}
      className={className}
      yRange={yRange}
      xRange={xRange}
      rotateRange={rotateRange}
      scaleRange={scaleRange}
    >
      {children}
    </DriftLayer>
  );
}

/**
 * Continuous scroll-linked drift for blobs, floating inset previews, badges, and tickers.
 *
 * Inside a `ScrollSection` it rides that section's single tracker, so the home
 * page opens no extra scroll listener per drift. `local` forces its own.
 */
export function ScrollDrift({
  children,
  className,
  y: yRange = [-18, 18],
  x: xRange = [0, 0],
  rotate: rotateRange = [0, 0],
  scale: scaleRange = [1, 1],
  local = false,
}: {
  children?: ReactNode;
  className?: string;
  y?: [number, number];
  x?: [number, number];
  rotate?: [number, number];
  scale?: [number, number];
  local?: boolean;
}) {
  const section = useSectionScroll();
  const ranges = { yRange, xRange, rotateRange, scaleRange };

  if (local || !section) {
    return (
      <TrackedDrift className={className} {...ranges}>
        {children}
      </TrackedDrift>
    );
  }

  return (
    <DriftLayer source={section.smooth} className={className} {...ranges}>
      {children}
    </DriftLayer>
  );
}

/**
 * Screenshot window with continuous scroll parallax and a lightweight GPU-only
 * print-head scan sweep + coral registration flash on both mobile and desktop.
 */
export function ScrollShotWindow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <div ref={ref} className={cn("press-shot relative overflow-clip", className)}>
      <m.div
        className="relative size-full"
        style={reduce ? REST_TRANSFORM : { y }}
      >
        {children}
      </m.div>

      {/* Lightweight GPU-only registration flash (no duplicate Image, no mix-blend-mode) */}
      <m.span
        aria-hidden
        className="press-shot-flash pointer-events-none absolute inset-0 z-10 border-[3px] border-coral"
        initial={false}
        animate={
          inView && !reduce
            ? { opacity: [0, 0.85, 0], scale: [1.02, 1, 1] }
            : { opacity: 0 }
        }
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Print-head scan band sweeping across on mobile and desktop */}
      <span aria-hidden className="press-scan">
        <m.span
          className="press-scan__band"
          initial={false}
          animate={
            inView && !reduce
              ? { x: ["110%", "-110%"], opacity: [0, 0.42, 0.42, 0] }
              : { opacity: 0 }
          }
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        />
      </span>
    </div>
  );
}

/**
 * Stamp slam on view entry without hiding initial SSR markup.
 */
export function ScrollStamp({
  children,
  className,
  rotate = -1.5,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <m.span
      ref={ref}
      className={cn("inline-flex", className)}
      initial={false}
      animate={
        inView && !reduce
          ? {
              scale: [1.38, 0.92, 1],
              rotate: [rotate - 8, rotate + 2, rotate],
            }
          : undefined
      }
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {children}
    </m.span>
  );
}

/**
 * Staggered pop-in for pills, badges, and invoice rows without hiding SSR text.
 */
export function ScrollPop({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const Tag = as === "li" ? m.li : as === "span" ? m.span : m.div;

  return (
    <Tag
      ref={ref as never}
      className={className}
      initial={false}
      animate={
        inView && !reduce
          ? {
              y: [12, 0],
              scale: [0.88, 1.03, 1],
            }
          : undefined
      }
      transition={{
        duration: 0.42,
        delay: Math.min(0.2, delay * 0.05),
        ease: [0.34, 1.56, 0.64, 1],
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Vertical gauge fill for the estimator invoice, filled once on view entry.
 */
export function ScrollInvoiceGauge() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <span ref={ref} aria-hidden className="press-gauge">
      <m.span
        className="press-gauge__fill"
        initial={{ scaleY: 0 }}
        animate={inView || reduce ? { scaleY: 1 } : undefined}
        transition={{ duration: 0.7, ease: EASE_OUT_PRINT }}
      />
    </span>
  );
}

export function ScrollHighlightInk({ pulseKey }: { pulseKey: string | number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduce = useHomeReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <m.span
      ref={ref}
      key={pulseKey}
      aria-hidden
      className="press-total__ink"
      initial={false}
      animate={
        inView && !reduce
          ? { scaleX: [0.15, 1.04, 1], opacity: [0.35, 0.75, 0.6] }
          : { scaleX: 1, opacity: 0.6 }
      }
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

type TapDot = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
};

const TAP_COLORS = ["#e76f51", "#e9c46a", "#2a9d8f", "#264653"] as const;

/**
 * Touch-first ink burst on tap (`onPointerDown`).
 *
 * Spawns 6 tiny compositor-only dots at the tap point and cleans them up after
 * 460ms so an idle phone keeps zero running animations.
 */
export function TapInkBurst({
  children,
  className,
  as = "div",
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
  disabled?: boolean;
}) {
  const reduce = useHomeReducedMotion();
  const [dots, setDots] = useState<TapDot[]>([]);
  const nextId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      for (const timer of activeTimers) clearTimeout(timer);
    };
  }, []);

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (disabled || reduce) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.width > 0 ? event.clientX - rect.left : 16;
      const y = rect.height > 0 ? event.clientY - rect.top : 16;
      const batchId = ++nextId.current;

      const spawned: TapDot[] = Array.from({ length: 6 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 6 + (batchId % 3) * 0.35;
        const dist = 18 + (index % 3) * 9;
        return {
          id: batchId * 10 + index,
          x,
          y,
          dx: Math.round(Math.cos(angle) * dist),
          dy: Math.round(Math.sin(angle) * dist),
          color: TAP_COLORS[(batchId + index) % TAP_COLORS.length],
          size: 4 + (index % 3) * 2,
        };
      });

      setDots((prev) => [...prev.slice(-12), ...spawned]);

      const timer = setTimeout(() => {
        const ids = new Set(spawned.map((dot) => dot.id));
        setDots((prev) => prev.filter((dot) => !ids.has(dot.id)));
      }, 460);
      timers.current.push(timer);
    },
    [disabled, reduce],
  );

  const Tag = as === "span" ? "span" : "div";

  return (
    <Tag
      className={cn("relative", className)}
      onPointerDown={handlePointerDown}
    >
      {children}
      {dots.length > 0 ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 overflow-clip rounded-[inherit]"
        >
          {dots.map((dot) => (
            <span
              key={dot.id}
              className="tap-ink-dot"
              style={
                {
                  left: dot.x,
                  top: dot.y,
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: dot.color,
                  "--tap-dx": `${dot.dx}px`,
                  "--tap-dy": `${dot.dy}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      ) : null}
    </Tag>
  );
}

/**
 * Smoothly counts numeric values (integers or one-decimal prices) in Persian
 * digits (`۰-۹`) with a subtle stamp pop.
 */
export function AnimatedPersianNumber({
  value,
  className,
}: {
  value: number | string;
  className?: string;
}) {
  const numeric = Number(value);
  const safeTarget = Number.isFinite(numeric) ? numeric : 0;
  const hasDecimal = !Number.isInteger(safeTarget);
  const reduce = useHomeReducedMotion();
  const spring = useSpring(safeTarget, { stiffness: 180, damping: 24 });
  const popScale = useMotionValue(1);
  const [display, setDisplay] = useState<number>(safeTarget);
  const prevValue = useRef(safeTarget);

  useEffect(() => {
    if (reduce) {
      spring.jump(safeTarget);
      popScale.set(1);
      prevValue.current = safeTarget;
      return;
    }
    spring.set(safeTarget);
    if (prevValue.current !== safeTarget) {
      prevValue.current = safeTarget;
      const controls = animate(popScale, [1, 1.12, 1], {
        duration: 0.28,
        ease: [0.34, 1.56, 0.64, 1],
      });
      return () => controls.stop();
    }
  }, [safeTarget, spring, popScale, reduce]);

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(hasDecimal ? Math.round(latest * 10) / 10 : Math.round(latest));
  });

  const shown = reduce ? safeTarget : display;

  return (
    <m.span
      className={cn("inline-block tabular-nums", className)}
      style={reduce ? undefined : { scale: popScale }}
    >
      {toPersianDigits(shown)}
    </m.span>
  );
}
