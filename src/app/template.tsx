// app/template.tsx
"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const ROUTE_TRANSITIONS: Record<
  string,
  { hidden: string; visible: string; duration: string }
> = {
  "/": {
    hidden: "scale-[1.02] opacity-0",
    visible: "scale-100 opacity-100",
    duration: "duration-700",
  },
  "/packages": {
    hidden: "translate-x-8 opacity-0",
    visible: "translate-x-0 opacity-100",
    duration: "duration-500",
  },
  "/about": {
    hidden: "-translate-x-8 opacity-0",
    visible: "translate-x-0 opacity-100",
    duration: "duration-500",
  },
  "/contact": {
    hidden: "translate-y-8 scale-[0.98] opacity-0",
    visible: "translate-y-0 scale-100 opacity-100",
    duration: "duration-500",
  },
};

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false);
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const activeTransition = ROUTE_TRANSITIONS[pathname] ?? {
    hidden: "translate-y-5 blur-[2px] opacity-0",
    visible: "translate-y-0 blur-0 opacity-100",
    duration: "duration-500",
  };

  return (
    <div
      className={`transform-gpu transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
        activeTransition.duration
      } ${mounted ? activeTransition.visible : activeTransition.hidden}`}
    >
      {children}
    </div>
  );
}