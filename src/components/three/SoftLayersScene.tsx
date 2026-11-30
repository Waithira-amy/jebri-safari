// src/components/three/SoftLayersScene.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WildlifeSlideData {
  id: string;
  label: string;
  url: string;
  accent: string;
}

const WILDLIFE_SLIDES: WildlifeSlideData[] = [
  {
    id: "acacia-sunset",
    label: "Serengeti Acacia Horizon",
    url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
    accent: "#FF551A",
  },
  {
    id: "savannah-dawn",
    label: "East African Dawn Skyline",
    url: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1200&q=85",
    accent: "#EEFA6E",
  },
  {
    id: "serengeti-lion",
    label: "Serengeti Golden Plains",
    url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=85",
    accent: "#FF551A",
  },
  {
    id: "amboseli-tusker",
    label: "Amboseli Savannah",
    url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=85",
    accent: "#EEFA6E",
  },
  {
    id: "mara-giraffe",
    label: "Mara Sunset Horizon",
    url: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=1200&q=85",
    accent: "#FF551A",
  },
];

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

// Smooth feathered alpha mask so image borders melt softly with zero sharp edges
function createSoftEdgeAlphaTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    ctx.filter = "blur(18px)";
    ctx.fillStyle = "#ffffff";

    const pad = 28;
    const w = 512 - pad * 2;
    const h = 512 - pad * 2;
    const r = 72;

    ctx.beginPath();
    ctx.moveTo(pad + r, pad);
    ctx.lineTo(pad + w - r, pad);
    ctx.quadraticCurveTo(pad + w, pad, pad + w, pad + r);
    ctx.lineTo(pad + w, pad + h - r);
    ctx.quadraticCurveTo(pad + w, pad + h, pad + w - r, pad + h);
    ctx.lineTo(pad + r, pad + h);
    ctx.quadraticCurveTo(pad, pad + h, pad, pad + h - r);
    ctx.lineTo(pad, pad + r);
    ctx.quadraticCurveTo(pad, pad, pad + r, pad);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createFallbackSavannahTexture(label: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 560;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 960, 560);
    grad.addColorStop(0, "#1E1E22");
    grad.addColorStop(0.55, "#3B2D23");
    grad.addColorStop(1, accent);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 960, 560);

    ctx.fillStyle = "#F5F5F3";
    ctx.font = "600 28px sans-serif";
    ctx.fillText(label.toUpperCase(), 42, 500);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function useWildlifeTexture(item: WildlifeSlideData) {
  const [texture, setTexture] = useState<THREE.Texture>(() =>
    createFallbackSavannahTexture(item.label, item.accent)
  );

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    loader.load(
      item.url,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 8;
        loaded.needsUpdate = true;
        setTexture((prev) => {
          prev.dispose();
          return loaded;
        });
      },
      undefined,
      () => {
        // Keep fallback texture if offline
      }
    );

    return () => {
      active = false;
    };
  }, [item.url]);

  return texture;
}

interface SlideMeshProps {
  item: WildlifeSlideData;
  width: number;
  height: number;
  alphaMap: THREE.Texture;
  onAdvance: () => void;
  onHoverChange: (hovered: boolean) => void;
}

function FullBleedWildlifeCard({
  item,
  width,
  height,
  alphaMap,
  onAdvance,
  onHoverChange,
}: SlideMeshProps) {
  const texture = useWildlifeTexture(item);

  const photoGeo = useMemo(() => {
    const radius = 0.42;
    const shape = createRoundedRectShape(width, height, radius);

    const plane = new THREE.ShapeGeometry(shape, 32);
    const pos = plane.attributes.position;
    const uv = plane.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      uv.setXY(i, x / width + 0.5, y / height + 0.5);
    }
    uv.needsUpdate = true;

    return plane;
  }, [width, height]);

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onAdvance();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHoverChange(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHoverChange(false);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh geometry={photoGeo}>
        <meshBasicMaterial
          map={texture}
          alphaMap={alphaMap}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function DownwardSlideshowRig() {
  const rootRef = useRef<THREE.Group>(null);
  const slideRefs = useRef<(THREE.Group | null)[]>([]);
  const scrollOffsetRef = useRef(0);
  const boostVelocityRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  const alphaMap = useMemo(() => createSoftEdgeAlphaTexture(), []);

  useEffect(() => {
    return () => {
      alphaMap.dispose();
    };
  }, [alphaMap]);

  const CARD_WIDTH = 3.65;
  const CARD_HEIGHT = 2.02;
  const VERTICAL_SPACING = 2.32;
  const LOOP_HEIGHT = WILDLIFE_SLIDES.length * VERTICAL_SPACING;
  const Y_TOP = 4.6;

  const handleAdvanceSlide = () => {
    boostVelocityRef.current += 4.8;
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    const baseDownwardSpeed = isHovered ? 0.2 : 0.78;
    boostVelocityRef.current = THREE.MathUtils.lerp(
      boostVelocityRef.current,
      0,
      delta * 4.5
    );
    scrollOffsetRef.current +=
      (baseDownwardSpeed + boostVelocityRef.current) * delta;

    if (rootRef.current) {
      const targetRotY = -0.08 + state.pointer.x * 0.16;
      const targetRotX = 0.04 - state.pointer.y * 0.1;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        delta * 4
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        delta * 4
      );
    }

    WILDLIFE_SLIDES.forEach((_, idx) => {
      const group = slideRefs.current[idx];
      if (!group) return;

      const wrapped =
        (((scrollOffsetRef.current + idx * VERTICAL_SPACING) % LOOP_HEIGHT) +
          LOOP_HEIGHT) %
        LOOP_HEIGHT;
      const y = Y_TOP - wrapped;

      const rawIn = THREE.MathUtils.clamp((3.9 - y) / 1.3, 0, 1);
      const smoothIn = rawIn * rawIn * (3 - 2 * rawIn);

      const rawOut = THREE.MathUtils.clamp((y - -3.8) / 1.3, 0, 1);
      const smoothOut = rawOut * rawOut * (3 - 2 * rawOut);

      const s = Math.max(0.0001, smoothIn * smoothOut);
      group.scale.set(s, s, s);

      const z = Math.cos(y * 0.34) * 0.42;
      const x = -0.58 + Math.sin(t * 0.65 + idx * 1.1) * 0.04;

      group.position.set(x, y, z);

      group.rotation.x = y * 0.12;
      group.rotation.y = -0.06 + Math.sin(t * 0.75 + idx * 0.9) * 0.05;
      group.rotation.z = -0.015 + Math.cos(t * 0.65 + idx * 0.7) * 0.02;
    });
  });

  return (
    <group ref={rootRef}>
      {WILDLIFE_SLIDES.map((item, idx) => (
        <group
          key={item.id}
          ref={(el) => {
            slideRefs.current[idx] = el;
          }}
        >
          <FullBleedWildlifeCard
            item={item}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
            alphaMap={alphaMap}
            onAdvance={handleAdvanceSlide}
            onHoverChange={setIsHovered}
          />
        </group>
      ))}
    </group>
  );
}

export default function SoftLayersScene() {
  return (
    <div className="relative h-[240px] w-full sm:h-[390px] lg:h-[465px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.15], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} />
        <directionalLight position={[-4, -2, 3]} intensity={0.45} />

        <DownwardSlideshowRig />
      </Canvas>
    </div>
  );
}