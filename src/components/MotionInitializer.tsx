"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    Motion?: {
      init: (root?: HTMLElement | Document) => void;
      animate: (el: HTMLElement) => void;
      refresh: () => void;
    };
  }
}

export default function MotionInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    // Whenever the pathname changes, re-initialize our custom GSAP motion engine
    // to bind scroll triggers to new elements in the DOM.
    if (typeof window !== "undefined" && window.Motion) {
      // Small timeout to allow the DOM to fully render/commit before initializing ScrollTrigger
      const timer = setTimeout(() => {
        if (window.Motion) {
          window.Motion.init();
          window.Motion.refresh();
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return null;
}
