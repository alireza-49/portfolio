"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

const ReducedMotion = createContext(false);
const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia?.(query);
  media?.addEventListener("change", onChange);
  return () => media?.removeEventListener("change", onChange);
}

const readPreference = () => window.matchMedia?.(query).matches ?? false;
const serverPreference = () => false;

export function useHomeReducedMotion() {
  return useContext(ReducedMotion);
}

/**
 * Shared motion boundary for public pages (`/`, `/blog`, `/track`).
 *
 * Uses `domAnimation` (~15 KB gzipped from the already-installed `motion`
 * package) in `strict` mode so every `m.*` primitive shares one lightweight
 * runtime and automatically honours the visitor's `prefers-reduced-motion`.
 */
export function HomeMotionProvider({ children }: { children: ReactNode }) {
  // Match the server styles during hydration before applying the device preference.
  const reduce = useSyncExternalStore(subscribe, readPreference, serverPreference);
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ReducedMotion.Provider value={reduce}>{children}</ReducedMotion.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}
