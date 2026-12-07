"use client";

import { useEffect } from "react";

// Scroll reveal selector
const REVEAL_SELECTOR = '[class*="is-revealed]:"]:not(.is-revealed)';

export default function ScrollReveal() {
  useEffect(() => {
    // Touch active state support
    const enableTouchActive = () => {};
    document.addEventListener("touchstart", enableTouchActive, { passive: true });

    // Fallback without IntersectionObserver
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        el.classList.add("is-revealed");
      });
      return () => {
        document.removeEventListener("touchstart", enableTouchActive);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.08,
      }
    );

    const observeElements = () => {
      const elements = document.querySelectorAll(REVEAL_SELECTOR);
      elements.forEach((el) => observer.observe(el));
    };

    let rafId = 0;
    let mutationObserver: MutationObserver | undefined;

    rafId = window.requestAnimationFrame(() => {
      observeElements();
      mutationObserver = new MutationObserver(() => {
        observeElements();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("touchstart", enableTouchActive);
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  return null;
}
