// components/ui/SectionReveal.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";

export type RevealVariant =
  | "fade-in"        // Pure dissolve in place (no movement)
  | "vertical-up"    // Strong upward slide
  | "horizontal-left" // Slides in from the right edge
  | "horizontal-right"// Slides in from the left edge
  | "zoom-in"        // Scales up from smaller size
  | "vertical-down"  // Drops down from above
  | "tilt-flip";     // Slight 3D perspective tilt + rise

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

export default function SectionReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "fade-in",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenStyles: Record<RevealVariant, string> = {
    "fade-in": "opacity-0",
    "vertical-up": "translate-y-20 opacity-0",
    "horizontal-left": "translate-x-24 opacity-0",
    "horizontal-right": "-translate-x-24 opacity-0",
    "zoom-in": "scale-90 opacity-0",
    "vertical-down": "-translate-y-16 opacity-0",
    "tilt-flip": "translate-y-14 -rotate-1 scale-95 opacity-0",
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transform-gpu transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isVisible
          ? "translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100"
          : hiddenStyles[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}