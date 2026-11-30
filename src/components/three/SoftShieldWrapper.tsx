// src/components/three/SoftLayersWrapper.tsx
"use client";

import dynamic from "next/dynamic";

const SoftLayersScene = dynamic(() => import("./SoftLayersScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] w-full items-center justify-center sm:h-[520px] lg:h-[580px]">
      <div className="h-48 w-64 animate-pulse rounded-3xl bg-black/5" />
    </div>
  ),
});

export default function SoftLayersWrapper({
  crazyMode,
}: {
  crazyMode: boolean;
}) {
  return <SoftLayersScene crazyMode={crazyMode} />;
}