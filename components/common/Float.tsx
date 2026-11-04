"use client";

import { useCallback, type ReactNode } from "react";

// Floating animation wrapper
export default function Float({ children, className = "" }: { children: ReactNode; className?: string }) {
  const bob = useCallback((el: HTMLSpanElement | null) => {
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }],
      { duration: 4000, iterations: Infinity, easing: "ease-in-out" },
    );
  }, []);

  return (
    <span ref={bob} className={`inline-flex shrink-0 ${className}`}>
      {children}
    </span>
  );
}
