"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Shared motion boundary for public pages (`/`, `/blog`, `/track`).
 *
 * Uses `domAnimation` (~15 KB gzipped from the already-installed `motion`
 * package) in `strict` mode so every `m.*` primitive shares one lightweight
 * runtime and automatically honours the visitor's `prefers-reduced-motion`.
 */
export function HomeMotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
