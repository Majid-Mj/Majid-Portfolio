"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Respect the OS "reduce motion" setting: keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Track the latest frame id so cleanup cancels the live loop, not just the first frame.
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    (window as any).lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as any).lenis;
      lenis.destroy();
    };
  }, []);

  // reducedMotion="user": framer-motion skips transform/layout animations for
  // users who prefer reduced motion (opacity/colour still fade).
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
