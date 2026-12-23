"use client";

import { type ReactNode, useEffect, useRef } from "react";

// Holds the "stagger" animation of its children until it is 80px into the screen, then plays it once (see .reveal in globals.css).
export function Reveal({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-shown", "");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -80px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal stagger ${className}`}>{children}</div>;
}
