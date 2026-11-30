// src/components/three/SoftLayersScene.tsx
"use client";

import React from "react";

export interface SoftLayersSceneProps {
  crazyMode?: boolean;
}

export default function SoftLayersScene({ crazyMode = false }: SoftLayersSceneProps) {
  return (
    <div data-crazy-mode={crazyMode ? "true" : "false"}>
      {/* your existing scene content */}
    </div>
  );
}