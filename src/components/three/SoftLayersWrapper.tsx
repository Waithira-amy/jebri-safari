// src/components/three/SoftLayersWrapper.tsx
"use client";

import dynamic from "next/dynamic";

const SoftLayersScene = dynamic(() => import("./SoftLayersScene"), {
  ssr: false,
  loading: () => (
    <div className="h-[240px] w-full animate-pulse rounded-3xl bg-black/[0.04] sm:h-[390px] lg:h-[465px]" />
  ),
});

export default function SoftLayersWrapper() {
  return <SoftLayersScene />;
}