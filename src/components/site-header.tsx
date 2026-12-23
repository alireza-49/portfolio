"use client";

import { useHomeReducedMotion } from "@/components/home-motion/motion-provider";
import { useEffect, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "motion/react";
import { Coffee, Menu } from "lucide-react";
import Link from "next/link";
import { BrandMarkButton } from "@/components/brand-mark";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type NavLink = {
  href: string;
  label: string;
};

const NAV_LINKS: NavLink[] = [
  { href: "/blog", label: "وبلاگ" },
  { href: "/#projects-container", label: "پروژه‌ها" },
  { href: "/track", label: "پیگیری پروژه" },
  { href: "/#estimator-section", label: "برآورد هزینه" },
];

const CREATE_LINK: NavLink = { href: "/create", label: "ساخت آنلاین" };

/**
 * The sheet's chapters, in reading order. The header stamps the one the reader
 * is inside — the page finally says where you are, in the same voice as the
 * printing on it.
 */
const CHAPTERS = [
  { id: "hero-section", word: "شروع" },
  { id: "why-me-section", word: "چرا" },
  { id: "projects-container", word: "کارها" },
  { id: "estimator-section", word: "برآورد" },
  { id: "contact-section", word: "تماس" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [chapter, setChapter] = useState<string | null>(null);
  const reduce = useHomeReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  /**
   * One observer, one state change per crossing: the stamp follows the section
   * that has reached the middle of the viewport. Nothing here runs per frame,
   * and a page without these sections (every other route) never even builds one.
   */
  useEffect(() => {
    const zones = CHAPTERS.map((entry) => entry.id).filter(
      (id) => document.getElementById(id) !== null,
    );
    if (!zones.length) return;

    const words = new Map<string, string>(
      CHAPTERS.map((entry) => [entry.id, entry.word]),
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const word = words.get(entry.target.id);
          if (word) setChapter(word);
        }
      },
      // A thin band across the middle of the viewport: whichever section owns
      // it is the one the reader is inside.
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of zones) {
      const zone = document.getElementById(id);
      if (zone) io.observe(zone);
    }

    return () => io.disconnect();
  }, []);

  /* A nearly opaque sheet instead of `backdrop-blur`: a full-width blur is
     sampled again on every scroll frame, and on a phone that was one of the
     most expensive pixels on the page for a difference nobody can see. */
  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b-[2.5px] border-indigo-ink bg-paper/95'>
      <div className='mx-auto flex h-15 max-w-7xl flex-nowrap items-center justify-between gap-4 px-4 sm:px-8'>
        <div className='flex shrink-0 items-center gap-3'>
          <div className='relative flex items-center'>
            <BrandMarkButton
              aria-label='وب دیزاین فیل'
              priority
              className='size-13 rounded-sm border-[1.5px] border-indigo-ink bg-mustard/30 p-1 text-indigo-ink shadow-craft-inset hover:bg-mustard/30 hover:text-indigo-ink'
            />
            <span className='absolute -top-1 -right-1 flex h-2.5 w-2.5'>
              <span className='live-ink live-ink-halo absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-craft opacity-75' />
              <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-craft' />
            </span>
          </div>
          <div className='flex flex-col'>
            <Link
              href='/'
              className='inline-flex items-center py-1.5 font-display text-base leading-tight font-black tracking-tight text-indigo-ink transition-colors hover:text-coral sm:text-lg'
            >
              وب دیزاین فیل
            </Link>
            <span className='mt-0.5 text-[0.6875rem] leading-none font-medium text-indigo-light'>
              توسعه فرانت‌اند دست‌ساز
            </span>
          </div>
        </div>

        <nav className='hidden shrink items-center gap-3 text-[0.8125rem] font-bold whitespace-nowrap text-indigo-ink lg:flex'>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='rounded px-2 py-1 text-indigo-ink/80 transition-all hover:bg-mustard/20 hover:text-coral'
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className='flex shrink-0 items-center gap-2.5 whitespace-nowrap'>
          <Link
            href={CREATE_LINK.href}
            className='craft-btn hidden items-center justify-center rounded-sm border-[2.5px] border-indigo-ink bg-mustard/60 px-3.5 py-1.5 text-xs font-black whitespace-nowrap text-indigo-ink shadow-craft-sm transition-colors hover:bg-mustard hover:text-coral sm:inline-flex sm:text-[0.8125rem]'
          >
            {CREATE_LINK.label}
          </Link>
          <Link
            href='#contact-section'
            className='craft-btn hidden h-auto items-center justify-center gap-1 rounded-sm border-[2.5px] border-indigo-ink bg-coral px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-white shadow-craft-sm transition-colors hover:bg-coral-dark sm:inline-flex sm:text-[0.8125rem]'
          >
            <Coffee className='size-4' />
            <span>مشاوره و سفارش</span>
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label='منوی ناوبری'
              className='craft-btn flex size-11 items-center justify-center rounded-sm border-[2.5px] border-indigo-ink bg-paper-light text-indigo-ink transition-transform active:scale-95 lg:hidden'
            >
              <Menu className='size-4' />
            </SheetTrigger>
            <SheetContent side='left' className='border-indigo-ink bg-paper'>
              {/* Room for the sheet's absolutely placed close button on the
                  inline-start edge, so it never sits on the title. */}
              <SheetHeader className='border-b-[2px] border-indigo-ink ps-12'>
                <SheetTitle className='text-right text-base font-black text-indigo-ink'>
                  منوی ناوبری
                </SheetTitle>
                <SheetDescription className='text-right text-xs text-indigo-light'>
                  دسترسی سریع به بخش‌های وب دیزاین فیل
                </SheetDescription>
              </SheetHeader>
              <nav className='px-4'>
                <ul className='flex flex-col divide-y divide-dashed divide-indigo-ink/20'>
                  {NAV_LINKS.map((link, index) => (
                    <m.li
                      key={link.href}
                      initial={reduce ? false : { x: -18, opacity: 0.4 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        delay: index * 0.045,
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className='block py-3 text-sm font-bold text-indigo-ink transition-colors active:text-coral hover:text-coral'
                      >
                        {link.label}
                      </Link>
                    </m.li>
                  ))}
                  <m.li
                    initial={reduce ? false : { x: -18, opacity: 0.4 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: NAV_LINKS.length * 0.045,
                      duration: 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={CREATE_LINK.href}
                      onClick={() => setOpen(false)}
                      className='block py-3 text-sm font-black text-coral transition-colors hover:text-coral-dark'
                    >
                      {CREATE_LINK.label}
                    </Link>
                  </m.li>
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <m.span
        aria-hidden
        className='site-header__ink'
        style={reduce ? { scaleX: 0 } : { scaleX }}
      />
      <div className='pointer-events-none absolute inset-x-0 -bottom-[1.35rem] flex justify-start px-4 sm:px-8'>
        <AnimatePresence mode='popLayout'>
          {chapter ? (
            <m.span
              key={chapter}
              aria-hidden
              className='site-chapter'
              initial={reduce ? false : { scale: 1.35, rotate: -8, y: -6 }}
              animate={{ scale: 1, rotate: -1.5, y: 0 }}
              exit={reduce ? undefined : { scale: 0.8, opacity: 0, y: 4 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
            >
              {chapter}
            </m.span>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
