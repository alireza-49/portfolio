"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Link from "next/link";
import {
  ArrowDown,
  Calculator,
  Coffee,
  Palette,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import { Card } from "@/components/ui/card";
import { HeroAtmosphere, useHeroMotion } from "@/components/hero-atmosphere";
import { HeroSpecSheet } from "@/components/hero-spec-sheet";

type HeroPromise = {
  icon: LucideIcon;
  title: string;
  body: string;
  box: string;
  href?: string;
};

const HERO_PROMISES: HeroPromise[] = [
  {
    icon: Calculator,
    title: "اول قیمت، بعد تصمیم",
    body: "برآورد شفاف در چند ثانیه",
    box: "bg-mustard/30 text-indigo-ink border-indigo-ink/40",
  },
  {
    icon: Coffee,
    title: "۳۰ دقیقه مشاوره، رایگان",
    body: "بدون پیش‌پرداخت و بدون تعهد",
    box: "bg-paper-dim text-indigo-ink border-indigo-ink/40",
  },
  {
    icon: Rocket,
    title: "تحویل ۳ تا ۵ روز",
    body: "کدنویسی دست‌ساز، نه قالب آماده",
    box: "bg-coral/20 text-coral border-coral/40",
  },
  {
    icon: Palette,
    title: "تم را قبل از سفارش ببینید",
    body: "استودیو کدولوژی: رنگ، فونت و سبک را زنده امتحان کنید",
    box: "bg-teal-craft/20 text-teal-craft border-teal-craft/40",
    href: "/create",
  },
];

const INK_COLORS = ["#E76F51", "#E9C46A", "#F237A1", "#264653", "#2A9D8F"];

/** The auto-splash plays once per browser session, not on every reload. */
const HERO_SPLASH_KEY = "cc-hero-splash-v1";

type Particle = {
  id: number;
  size: number;
  color: string;
  dx: number;
  dy: number;
  rot: number;
  radius: string;
  duration: number;
  delay: number;
};

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 48 + 32;
    const squish = () =>
      `${Math.floor(Math.random() * 40 + 30)}% ${Math.floor(Math.random() * 40 + 30)}% ${Math.floor(Math.random() * 40 + 30)}% ${Math.floor(Math.random() * 40 + 30)}%`;

    return {
      id: Math.random(),
      size: Math.floor(Math.random() * 9) + 4,
      color: INK_COLORS[Math.floor(Math.random() * INK_COLORS.length)],
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance * 0.65,
      rot: Math.random() * 180 - 90,
      radius: Math.random() > 0.4 ? squish() : "50%",
      duration: Math.random() * 320 + 380,
      delay: Math.random() * 40,
    } satisfies Particle;
  });
}

/** The beat this element joins the press run (`--hero-at` in hero.css). */
function heroAt(ms: number, extra?: Record<string, string>): CSSProperties {
  return { "--hero-at": `${ms}ms`, ...extra } as CSSProperties;
}

/**
 * One headline word: a masked print rise, with `data-ghost` printed behind it
 * as a second ink pass. Words are split only at spaces — Persian stays joined —
 * and the coral phrase is deliberately not one of these (its ink has to leave
 * the box when it splashes).
 */
function HeroWord({
  text,
  at,
  rot = 1.5,
}: {
  text: string;
  at: number;
  rot?: number;
}) {
  return (
    <span
      className='hero-word'
      style={heroAt(at, { "--hero-word-rot": `${rot}deg` })}
    >
      <span aria-hidden className='hero-word__ghost'>
        {text}
      </span>
      <span className='hero-mask'>
        <span className='hero-word__ink'>{text}</span>
      </span>
    </span>
  );
}

export function HeroSection() {
  const [splashed, setSplashed] = useState(false);
  const [tappedOnce, setTappedOnce] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const stageRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hovering = useRef(false);

  useHeroMotion(stageRef);

  const splatter = useCallback(() => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setSplashed(true);
    /* A phone gets 12 crisp unblended flakes: light compositing cost, bold gesture. */
    const coarse = window.matchMedia("(hover: none)").matches;
    setParticles(createParticles(coarse ? 12 : 20));
  }, []);

  const reset = useCallback(() => {
    resetTimer.current = setTimeout(() => {
      setSplashed(false);
      setParticles((current) => (current.length ? [] : current));
    }, 700);
  }, []);

  const enter = useCallback(() => {
    hovering.current = true;
    splatter();
  }, [splatter]);

  const leave = useCallback(() => {
    hovering.current = false;
    reset();
  }, [reset]);

  // Touch screens never fire mouseleave, so a tap has to clean up after itself.
  const tap = useCallback(() => {
    setTappedOnce(true);
    splatter();
    if (window.matchMedia("(hover: none)").matches) reset();
  }, [splatter, reset]);

  /**
   * On a phone the spec sheet lives below the fold, so its print run (gauge,
   * vitals, plan bars, barcode, stamp) would play to an empty screen. It holds
   * its pre-press frame until the sheet is actually in view, then prints —
   * `hero.css` pauses those animations below 48rem and this flips the flag that
   * lets them run. A desktop never pauses them: the sheet is already on screen.
   */
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;

// A wide viewport can rotate into the paused mobile layout after mount.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[entries.length - 1]?.isIntersecting) return;
        sheet.dataset.print = "in";
        io.disconnect();
      },
      { threshold: 0 },
    );
    io.observe(sheet);
    return () => io.disconnect();
  }, []);

  /**
   * The signature moment should happen without being discovered: one ink
   * splash plays by itself after the sheet has seated, then retreats unless the
   * pointer has taken over the phrase. It is timed from the run, not from page
   * load, and it stays put if the visitor has already scrolled past the hero.
   */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(HERO_SPLASH_KEY) === "1";
    } catch {
      // Private mode / blocked storage: just play it once per page view.
    }
    if (seen) return;

    let settle: ReturnType<typeof setTimeout> | null = null;

    const show = setTimeout(() => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const shown =
        Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const windowHeight = Math.min(rect.height, window.innerHeight);
      if (windowHeight <= 0 || shown / windowHeight < 0.6) return;

      splatter();
      try {
        window.sessionStorage.setItem(HERO_SPLASH_KEY, "1");
      } catch {
        // Nothing to remember — the splash still played.
      }
      settle = setTimeout(() => {
        if (!hovering.current) reset();
      }, 2600);
    }, 1200);

    return () => {
      clearTimeout(show);
      if (settle) clearTimeout(settle);
    };
  }, [splatter, reset]);

  return (
    <section
      id='hero-section'
      ref={stageRef}
      className='hero-stage relative w-full overflow-hidden border-b-[2.5px] border-indigo-ink bg-paper px-4 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-20 lg:px-12'
    >
      <HeroAtmosphere />

      <div className='relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-8 sm:gap-12 lg:flex-row'>
        <div className='hero-copy flex w-full flex-col gap-5 text-right sm:gap-6 lg:w-7/12'>
          <h1 className='hero-headline font-display text-[1.75rem] leading-[1.45] font-black text-indigo-ink sm:text-[2.125rem] sm:leading-[1.35] md:text-[2.5rem] md:leading-[1.3] lg:text-[clamp(2.375rem,3.4vw,2.875rem)]'>
            {/* The registration strip: three inks that seat into one line as the
                sheet is pulled. Decorative, so it never reaches a screen reader. */}
            <span aria-hidden className='hero-marks'>
              <span className='hero-mark hero-mark--a' />
              <span className='hero-mark hero-mark--b' />
              <span className='hero-mark hero-mark--c' />
            </span>
            <span className='hero-line'>
              <HeroWord text='طراحی' at={200} rot={1.8} />{" "}
              <HeroWord text='وب' at={270} rot={-1.8} />{" "}
              <span
                className={`hero-ink-stamp ink-splash-wrapper group mx-1.5 inline-block max-sm:mx-0 max-sm:block max-sm:w-fit max-sm:whitespace-nowrap max-sm:text-[clamp(1rem,6.3vw,1.75rem)] px-0 py-0 align-baseline text-coral sm:px-3 sm:py-1 ${
                  splashed ? "splashed" : ""
                }`}
                title='برای پاشش جوهر ریزوگراف کلیک یا هاور کنید!'
                onMouseEnter={enter}
                onMouseLeave={leave}
                onClick={tap}
              >
                <span className='ink-blot-backdrop flex items-center justify-center'>
                  <svg
                    className='h-full w-full overflow-visible text-coral drop-shadow-[-2px_3px_0px_rgba(38,70,83,0.35)]'
                    preserveAspectRatio='none'
                    viewBox='0 0 160 60'
                    aria-hidden
                  >
                    <path
                      d='M12,28 C8,12 28,6 52,10 C75,5 95,2 120,6 C144,9 155,20 152,35 C149,49 135,54 110,52 C82,56 65,58 38,54 C16,51 6,42 12,28 Z'
                      fill='#E76F51'
                      opacity='0.94'
                    />
                    <path
                      d='M8,32 C4,16 26,10 50,14 C73,9 91,6 116,10 C140,13 151,24 148,39 C145,53 131,58 106,56 C78,60 61,62 34,58 C12,55 2,46 8,32 Z'
                      fill='#E9C46A'
                      opacity='0.45'
                      transform='translate(3, 2)'
                    />
                    <circle
                      cx='146'
                      cy='18'
                      r='5'
                      fill='#F237A1'
                      opacity='0.75'
                    />
                    <circle cx='15' cy='46' r='4' fill='#F237A1' opacity='0.7' />
                  </svg>
                </span>

                <span className='pointer-events-none absolute inset-0 overflow-visible'>
                  {particles.map((particle) => (
                    <span
                      key={particle.id}
                      className='ink-particle'
                      style={
                        {
                          width: particle.size,
                          height: particle.size,
                          backgroundColor: particle.color,
                          left: "50%",
                          top: "50%",
                          borderRadius: particle.radius,
                          "--ink-dx": `${particle.dx}px`,
                          "--ink-dy": `${particle.dy}px`,
                          "--ink-rot": `${particle.rot}deg`,
                          animation: `inkParticleBurst ${particle.duration}ms cubic-bezier(0.18, 0.89, 0.32, 1.28) ${particle.delay}ms forwards`,
                        } as CSSProperties
                      }
                    />
                  ))}
                </span>

                <svg
                  className='ink-droplet-svg -inset-6 block h-[calc(100%+3rem)] w-[calc(100%+3rem)] transition-all duration-300'
                  viewBox='0 0 200 90'
                  aria-hidden
                  style={
                    splashed
                      ? { opacity: 1, transform: "scale(1.1) rotate(3deg)" }
                      : { opacity: 0, transform: "scale(0.8)" }
                  }
                >
                  <circle cx='12' cy='16' r='4' fill='#E76F51' opacity='0.85' />
                  <circle cx='24' cy='6' r='3' fill='#E9C46A' opacity='0.9' />
                  <circle cx='188' cy='18' r='4.5' fill='#E76F51' opacity='0.8' />
                  <circle
                    cx='178'
                    cy='72'
                    r='3.5'
                    fill='#F237A1'
                    opacity='0.85'
                  />
                  <circle cx='8' cy='76' r='3' fill='#2A9D8F' opacity='0.75' />
                  <path
                    d='M 194,44 Q 200,42 196,48 Q 192,46 194,44 Z'
                    fill='#E76F51'
                    opacity='0.9'
                  />
                  <path
                    d='M 6,34 Q 0,38 4,42 Q 8,38 6,34 Z'
                    fill='#E76F51'
                    opacity='0.85'
                  />
                </svg>

                <span className='ink-text-target z-10 inline-block px-1 font-black tracking-normal'>
                  سریع، سئو عالی و  قیمت منصفانه
                </span>

                {!tappedOnce && !splashed ? (
                  <span
                    aria-hidden
                    className='hero-tap-hint pointer-events-none absolute -top-3.5 end-0 hidden items-center rounded-full border border-coral/60 bg-paper px-1.5 py-0.5 text-[0.5625rem] leading-none font-black text-coral shadow-craft-sm [@media(hover:none)]:inline-flex'
                  >
                    لمس کنید
                  </span>
                ) : null}

                <span className='absolute inset-x-0 bottom-0 h-[0.1875rem] rounded-full bg-coral transition-opacity duration-200 group-[.splashed]:opacity-0' />
              </span>
            </span>
            <span className='hero-line hero-line--second'>
              <HeroWord text='برای' at={330} rot={1.6} />{" "}
              <HeroWord text='کسب‌وکارهای' at={400} rot={-1.6} />{" "}
              <HeroWord text='کوچک' at={470} rot={1.6} />
            </span>
          </h1>

          <p
            className='hero-rise max-w-2xl text-[1.0625rem] leading-[1.85] font-medium text-indigo-light sm:text-[1.125rem]'
            style={heroAt(430)}
          >
            مستقیم با خودم کار می‌کنید؛{" "}
            <strong className='font-bold text-indigo-ink'>
              بدون واسطه و بدون هزینهٔ پنهان
            </strong>
            . قیمت و زمان تحویل را همین حالا آنلاین می‌بینید، بعد در یک{" "}
            <strong className='font-bold text-indigo-ink'>
              جلسهٔ ۳۰ دقیقه‌ای رایگان
            </strong>{" "}
            ایده را با هم می‌سنجیم.
          </p>

          <p
            className='hero-rise -mt-3 flex items-center gap-2 text-[0.8125rem] font-medium text-indigo-black/60 sm:text-sm'
            style={heroAt(520)}
          >
            <span className='size-1.5 shrink-0 rounded-full bg-teal-craft' />
            بیش از ۴ سال توسعهٔ فرانت‌اند در تیم‌های محصول
          </p>

          <div className='grid grid-cols-2 gap-2.5 pt-1 sm:gap-3'>
            {HERO_PROMISES.map((promise, index) => (
              <Card
                key={promise.title}
                style={heroAt(570 + index * 80, {
                  "--hero-promise-rot": `${index % 2 === 0 ? -1.8 : 1.8}deg`,
                })}
                className={cn(
                  "hero-promise relative flex flex-row items-center gap-3 rounded-sm border-[2px] border-indigo-ink bg-paper-light p-3 shadow-craft-inset transition-transform active:scale-[0.96]",
                  promise.href &&
                    "transition-colors hover:border-teal-craft hover:bg-teal-craft/5",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded border font-bold",
                    promise.box,
                  )}
                >
                  <promise.icon className='size-5' />
                </span>
                <div className='min-w-0 text-xs'>
                  <strong className='block text-indigo-ink'>
                    {promise.title}
                  </strong>
                  <span className='text-indigo-light'>{promise.body}</span>
                </div>
                {promise.href && (
                  <Link
                    href={promise.href}
                    className='absolute inset-0 rounded-sm'
                    aria-label={promise.title}
                  />
                )}
              </Card>
            ))}
          </div>

          <div className='flex flex-wrap items-center gap-4 pt-3'>
            <Link
              href='#contact-section'
              style={heroAt(700)}
              className='hero-stamp craft-btn relative inline-flex h-auto w-full items-center justify-center gap-2 overflow-hidden rounded-sm border-[2.5px] border-indigo-ink bg-coral px-6 py-3.5 text-base font-bold text-white shadow-craft-sm transition-colors hover:bg-coral-dark sm:w-auto'
            >
              <span
                aria-hidden
                className='hero-cta-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-white/30'
              />
              <span>رزرو مشاورهٔ رایگان</span>
              <Coffee className='size-5' />
            </Link>
            <Link
              href='#estimator-section'
              style={heroAt(780)}
              className='hero-stamp craft-btn inline-flex h-auto w-full items-center justify-center gap-2 rounded-sm border-[2.5px] border-indigo-ink bg-mustard px-6 py-3.5 text-base font-bold text-indigo-ink shadow-craft-sm transition-colors hover:bg-mustard-deep sm:w-auto'
            >
              <span>محاسبهٔ قیمت و زمان</span>
              <Calculator className='size-5' />
            </Link>
          </div>

          <div className='flex items-center justify-between gap-3'>
            <p
              className='hero-rise -mt-1 text-[0.8125rem] font-medium text-indigo-light'
              style={heroAt(860)}
            >
              همان روز جواب می‌دهم، بدون پیش‌پرداخت.
            </p>
            <a
              href='#why-me-section'
              aria-label='اسکرول به بخش بعدی'
              className='hero-scroll-cue inline-flex items-center gap-1 rounded-full border-[1.5px] border-indigo-ink/30 bg-paper-dim px-2.5 py-1 text-[0.6875rem] font-black text-indigo-ink lg:hidden'
            >
              <span>بیشتر ببینید</span>
              <ArrowDown className='size-3 text-coral' />
            </a>
          </div>
        </div>

        <div
          ref={sheetRef}
          className='hero-sheet-drift flex w-full items-center justify-center lg:w-5/12'
        >
          <div className='hero-sheet'>
            <HeroSpecSheet />
          </div>
        </div>
      </div>
    </section>
  );
}
