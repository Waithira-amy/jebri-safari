// src/components/three/SoftShieldScene.tsx
"use client";

import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";

interface MembraneProps {
  pulseTrigger: number;
}

function SoftProtectionMembrane({ pulseTrigger }: MembraneProps) {
  const outerMeshRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uImpact: { value: 0 },
      uImpactPoint: { value: new THREE.Vector3(0, 0, 1.65) },
      uHover: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    if (pulseTrigger > 0) {
      uniforms.uImpact.value = 1.0;
      uniforms.uImpactPoint.value
        .set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 1.4)
        .normalize()
        .multiplyScalar(1.65);
    }
  }, [pulseTrigger, uniforms]);

  const physicalMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#a5f3fc"),
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.1,
      metalness: 0.05,
      ior: 1.45,
      thickness: 2.1,
      attenuationColor: new THREE.Color("#00f0ff"),
      attenuationDistance: 2.4,
      iridescence: 1.0,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 620],
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.uniforms.uImpact = uniforms.uImpact;
      shader.uniforms.uImpactPoint = uniforms.uImpactPoint;
      shader.uniforms.uHover = uniforms.uHover;

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `
          #include <common>
          uniform float uTime;
          uniform float uImpact;
          uniform vec3 uImpactPoint;
          uniform float uHover;

          float softWave(vec3 p) {
            float base = sin(p.x * 2.1 + uTime * 1.35) * cos(p.y * 2.1 + uTime * 1.1) * sin(p.z * 2.1 + uTime * 0.95);
            float micro = sin(p.x * 4.5 - uTime * 2.0) * sin(p.y * 4.2 + uTime * 1.7) * 0.25;
            float dist = distance(p, uImpactPoint);
            float shock = sin(dist * 7.5 - (1.0 - uImpact) * 14.0) * exp(-dist * 1.65) * uImpact * 0.42;
            return (base + micro) * (0.14 + uHover * 0.05) + shock;
          }
          `
        )
        .replace(
          "#include <beginnormal_vertex>",
          `
          #include <beginnormal_vertex>
          float eps = 0.02;
          vec3 upVec = abs(normal.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 tangent1 = normalize(cross(upVec, normal));
          vec3 tangent2 = cross(normal, tangent1);

          float d0 = softWave(position);
          float d1 = softWave(position + tangent1 * eps);
          float d2 = softWave(position + tangent2 * eps);

          vec3 p0 = position + normal * d0;
          vec3 p1 = (position + tangent1 * eps) + normal * d1;
          vec3 p2 = (position + tangent2 * eps) + normal * d2;

          objectNormal = normalize(cross(p1 - p0, p2 - p0));
          `
        )
        .replace(
          "#include <begin_vertex>",
          `
          #include <begin_vertex>
          transformed += normal * softWave(position);
          `
        );
    };

    return mat;
  }, [uniforms]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    uniforms.uTime.value = t;
    uniforms.uImpact.value = THREE.MathUtils.lerp(
      uniforms.uImpact.value,
      0,
      Math.min(delta * 2.4, 1)
    );

    if (outerMeshRef.current) {
      outerMeshRef.current.rotation.y = t * 0.16;
      outerMeshRef.current.rotation.x = Math.sin(t * 0.25) * 0.15;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.35;
      innerCoreRef.current.rotation.z = t * 0.22;
      const pulseScale =
        0.78 + Math.sin(t * 2.2) * 0.03 + uniforms.uImpact.value * 0.08;
      innerCoreRef.current.scale.setScalar(pulseScale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.28;
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!outerMeshRef.current) return;
    const localPoint = outerMeshRef.current.worldToLocal(e.point.clone());
    uniforms.uImpactPoint.value.copy(localPoint);
    uniforms.uImpact.value = 1.0;
  };

  return (
    <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.65}>
      <group>
        {/* Outer Soft-Protection Translucent Iridescent Membrane */}
        <mesh
          ref={outerMeshRef}
          material={physicalMaterial}
          onPointerDown={handlePointerDown}
          onPointerOver={() => (uniforms.uHover.value = 1)}
          onPointerOut={() => (uniforms.uHover.value = 0)}
        >
          <icosahedronGeometry args={[1.65, 64]} />
        </mesh>

        {/* Inner Encrypted Quantum Core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.72, 2]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#4f46e5"
            emissiveIntensity={2.4}
            wireframe
          />
        </mesh>

        {/* Subtle Orbital Telemetry Halo */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[2.25, 0.008, 16, 120]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

export default function SoftShieldScene({
  pulseTrigger,
}: {
  pulseTrigger: number;
}) {
  return (
    <div className="relative h-[460px] w-full sm:h-[560px] lg:h-[640px] cursor-grab active:cursor-grabbing">
      {/* Ambient Radial Aura */}
      <div className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-cyan-500/20 blur-[110px]" />
      <div className="pointer-events-none absolute right-12 top-16 h-64 w-64 rounded-full bg-indigo-600/20 blur-[110px]" />

      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#38bdf8" />
        <pointLight position={[-4, -3, 3]} intensity={2.2} color="#818cf8" />

        {/* Studio Reflections for Liquid-Glass Iridescence */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="ring"
              intensity={2.6}
              color="#00f0ff"
              scale={10}
              position={[0, 4, 2]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#6366f1"
              scale={[8, 3, 1]}
              position={[-5, 1, 3]}
            />
            <Lightformer
              form="circle"
              intensity={3}
              color="#ffffff"
              scale={3}
              position={[4, 3, 4]}
            />
          </group>
        </Environment>

        <SoftProtectionMembrane pulseTrigger={pulseTrigger} />

        <Sparkles
          count={55}
          scale={5.5}
          size={1.6}
          speed={0.35}
          opacity={0.45}
          color="#67e8f9"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.6}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 font-mono text-[11px] text-cyan-300/80 backdrop-blur-md">
        CLICK MEMBRANE TO TEST IMPACT ABSORPTION
      </div>
    </div>
  );
}