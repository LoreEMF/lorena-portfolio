"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function RevealController() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0 },
    );
    const elements = document.querySelectorAll("[data-reveal]");
    elements.forEach((element) => {
      // Never hide content already in view on direct loads or history restores.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal-ready");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("reveal-ready"));
    };
  }, [pathname]);
  return null;
}
