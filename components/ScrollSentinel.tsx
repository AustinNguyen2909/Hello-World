"use client";

import { useEffect, useRef } from "react";

// Covers the top 50px of the page. Once it scrolls out of view, <html data-scrolled> switches the header style in globals.css.
export function ScrollSentinel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      document.documentElement.toggleAttribute("data-scrolled", !entry.isIntersecting);
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none absolute top-0 h-[50px] w-px" />;
}
