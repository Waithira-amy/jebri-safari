// src/components/sections/ThreatSimulator.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, CheckCircle2, ShieldAlert, Waves, Zap } from "lucide-react";

const SCENARIOS = [
  {
    id: "ddos",
    label: "Layer-7 Volumetric Surge",
    incomingRate: "1.48M req/s",
    latencyDelta: "+0.3ms",
    userImpact: "0.00% Dropped Legitimate Sessions",
    waveAmplitude: 42,
    logs: [
      "[00:00.01] Anomaly gradient detected across EU-West & Africa-South edge nodes",
      "[00:00.04] Elastic membrane engaged — dispersing burst entropy across 64 micro-shards",
      "[00:00.11] Legitimate TLS handshakes isolated via behavioral cadence (zero CAPTCHA friction)",
      "[00:00.19] Volumetric spike absorbed. Baseline equilibrium restored.",
    ],
  },
  {
    id: "zeroday",
    label: "Polymorphic API Payload",
    incomingRate: "14,200 vectors/m",
    latencyDelta: "+0.4ms",
    userImpact: "Zero Production Downtime",
    waveAmplitude: 28,
    logs: [
      "[00:00.02] Mutated GraphQL introspection signature flagged in memory enclave",
      "[00:00.05] Sandboxed twin spawned — payload encapsulated inside soft-quarantine membrane",
      "[00:00.09] Synthesized immune rule propagated globally in 4.2ms",
      "[00:00.14] Threat neutralized without restarting container runtime.",
    ],
  },
  {
    id: "credential",
    label: "Distributed Credential Stuffing",
    incomingRate: "92,000 auth/m",
    latencyDelta: "+0.2ms",
    userImpact: "100% Seamless Customer Login",
    waveAmplitude: 19,
    logs: [
      "[00:00.01] Automated residential proxy cluster identified via keystroke micro-timing",
      "[00:00.03] Soft-friction honeypot token issued to synthetic clients",
      "[00:00.08] Verified human sessions routed directly via passive passkey attestation",
      "[00:00.12] Account takeover vector dissolved silently.",
    ],
  },
];

export default function ThreatSimulator({
  onTrigger3DPulse,
}: {
  onTrigger3DPulse: () => void;
}) {
  const [activeId, setActiveId] = useState("ddos");
  const active = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    onTrigger3DPulse();
  };

  return (
    <section id="threat-lab" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs text-cyan-300">
            <Waves className="h-3.5 w-3.5" /> LIVE ABSORPTION TELEMETRY
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Watch Soft Protection in Motion
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Traditional rigid firewalls block legitimate users when stressed. Select an attack vector below to observe elastic threat dissipation.
        </p>
      </div>

      {/* Scenario Selector Pills */}
      <div className="mb-8 flex flex-wrap gap-3">
        {SCENARIOS.map((scenario) => {
          const isSelected = scenario.id === activeId;
          return (
            <button
              key={scenario.id}
              onClick={() => handleSelect(scenario.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                isSelected
                  ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-lg shadow-cyan-500/25"
                  : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {scenario.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Telemetry Metrics + Waveform */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/5 bg-black/40 p-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
                INCOMING LOAD
              </div>
              <div className="mt-2 font-mono text-xl font-semibold text-white">
                {active.incomingRate}
              </div>
            </div>
            <div className="rounded-2xl border border-white/5 bg-black/40 p-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <Zap className="h-3.5 w-3.5 text-cyan-400" />
                EDGE OVERHEAD
              </div>
              <div className="mt-2 font-mono text-xl font-semibold text-cyan-300">
                {active.latencyDelta}
              </div>
            </div>
          </div>

          {/* Animated Elastic Dampening SVG */}
          <div className="my-6 rounded-2xl border border-white/5 bg-[#04060B] p-5">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>MEMBRANE STRESS DISSIPATION</span>
              <span className="text-emerald-400">STABLE</span>
            </div>
            <svg viewBox="0 0 360 80" className="h-20 w-full overflow-visible">
              <defs>
                <linearGradient
                  id="jebrisafariWave"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="50%" stopColor="#00f0ff" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <motion.path
                key={active.id}
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                d={`M 0 40 Q 45 ${40 - active.waveAmplitude}, 90 40 T 180 40 Q 225 ${
                  40 + active.waveAmplitude * 0.35
                }, 270 40 T 360 40`}
                fill="none"
                stroke="url(#jebrisafariWave)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{active.userImpact}</span>
          </div>
        </div>

        {/* Right Live Console Feed */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <Activity className="h-4 w-4 text-cyan-400" />
              JEBRISAFARI_KERNEL // AUTONOMOUS_MITIGATION_STREAM
            </div>
            <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
          </div>

          <div className="my-6 space-y-3.5 font-mono text-xs sm:text-sm">
            {active.logs.map((entry, idx) => (
              <motion.div
                key={`${active.id}-${idx}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.12, duration: 0.35 }}
                className="rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-slate-300"
              >
                <span className="text-cyan-400"> </span>
                {entry}
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Zero-Trust Mesh v4.8</span>
            <span>End-to-End Post-Quantum TLS 1.3</span>
          </div>
        </div>
      </div>
    </section>
  );
}