"use client";

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles, Terminal, Zap, Shield, Cpu, Activity, Compass, Layers } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { TextRoll } from "./SkiperComponentsBatch3";
import { useLoop } from "./SkiperComponentsBatch4";

type AcademyHeroBannerProps = {
  totalDone: number;
  totalLabs?: number;
  onOpenSimulator: () => void;
  onOpenKineticStack: () => void;
  onToggleHUD: () => void;
  isHUDOpen: boolean;
};

export const AcademyHeroBanner: React.FC<AcademyHeroBannerProps> = ({
  totalDone,
  totalLabs = 168,
  onOpenSimulator,
  onOpenKineticStack,
  onToggleHUD,
  isHUDOpen,
}) => {
  const { key } = useLoop(2500);

  const telemetryAlerts = useMemo(
    () => [
      { tag: "CLUSTER", msg: "AWS EKS v1.31 Multi-AZ Fleet — HEALTH: 100% OK", color: "#10b981" },
      { tag: "GITOPS", msg: "ArgoCD Continuous Sync — 0 Out-of-Sync Deployments", color: "#38bdf8" },
      { tag: "SECURITY", msg: "Trivy + Falco eBPF Runtime — Zero Critical CVEs", color: "#a855f7" },
      { tag: "SRE SLO", msg: "Prometheus 99.99% Availability — Global MTTR: 11.4 min", color: "#f59e0b" },
      { tag: "MESH", msg: "Istio Service Mesh — Strict mTLS v1.3 Mutual TLS Active", color: "#ec4899" },
      { tag: "IAC", msg: "Terraform State Backend — AWS S3 + DynamoDB Distributed Lock", color: "#06b6d4" },
    ],
    []
  );

  const currentAlert = telemetryAlerts[key % telemetryAlerts.length];
  const progressPercent = Math.round((totalDone / totalLabs) * 100);
  const earnedXP = totalDone * 150 + 250;

  return (
    <div className="w-full mb-10 relative overflow-hidden rounded-3xl border border-slate-700/60 bg-[#0a0f1d] shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
      {/* Background ambient aerospace glow */}
      <div className="absolute -top-24 -left-24 size-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 size-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      {/* TOP ROW: LIVE TELEMETRY TICKER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
          </span>
          <span className="text-[11px] font-mono font-bold tracking-wider text-emerald-400 uppercase">
            LIVE FLIGHT SIMULATOR // TELEMETRY STREAM
          </span>
        </div>

        {/* Dynamic cycling alert */}
        <div className="h-6 overflow-hidden flex items-center">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-xs font-mono"
            >
              <span
                className="px-2 py-0.5 rounded text-[10px] font-bold"
                style={{
                  background: `${currentAlert.color}20`,
                  color: currentAlert.color,
                  border: `1px solid ${currentAlert.color}40`,
                }}
              >
                {currentAlert.tag}
              </span>
              <span className="text-slate-300 truncate max-w-[280px] sm:max-w-md">
                {currentAlert.msg}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* HERO MAIN TITLE & PITCH */}
      <div className="pt-8 pb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold mb-4">
            <Sparkles size={13} />
            <span>HB-01 Ver.Ka // Tekkadan SRE Fleet</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white uppercase leading-[1.05]">
            <TextRoll center className="text-white hover:text-emerald-400 transition-colors">
              DEVSECOPS ACADEMY
            </TextRoll>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed font-sans max-w-xl">
            168-Day intensive hands-on engineering roadmap and in-browser terminal flight simulator. 
            Master production-grade Linux, Docker, Kubernetes, Helm, Istio, AWS, Terraform, and GitOps 
            through zero-downtime micro-projects and interactive incident drills.
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSimulator}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/25 active:scale-95 cursor-pointer"
            >
              <Play size={14} fill="currentColor" />
              <span>LAUNCH LAB COCKPIT</span>
            </button>

            <button
              type="button"
              onClick={onOpenKineticStack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-sky-500/20 text-sky-400 border border-sky-500/40 hover:bg-sky-500 hover:text-slate-950 transition shadow-lg shadow-sky-500/15 active:scale-95 cursor-pointer"
            >
              <Zap size={14} />
              <span>⚡ KINETIC MOTION SUITE</span>
            </button>

            <button
              type="button"
              onClick={onToggleHUD}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition border active:scale-95 cursor-pointer ${
                isHUDOpen
                  ? "bg-amber-500 text-slate-950 border-amber-500 font-black shadow-lg shadow-amber-500/20"
                  : "bg-slate-800/80 text-amber-300 border-amber-500/40 hover:bg-slate-700"
              }`}
            >
              <Activity size={14} />
              <span>{isHUDOpen ? "HIDE HUD" : "TELEMETRY HUD"}</span>
            </button>
          </div>
        </div>

        {/* METRICS STAT DOCK */}
        <div className="grid grid-cols-2 gap-3 min-w-[280px] sm:min-w-[340px]">
          {/* Card 1: Completed Labs */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase flex items-center gap-1.5">
              <Terminal size={13} className="text-emerald-400" />
              <span>Labs Mastered</span>
            </span>
            <div className="text-3xl font-black font-mono text-emerald-400 mt-2">
              <NumberFlow value={totalDone} suffix={`/${totalLabs}`} />
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-1">
              {progressPercent}% curriculum covered
            </span>
          </div>

          {/* Card 2: Tracks Available */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase flex items-center gap-1.5">
              <Layers size={13} className="text-sky-400" />
              <span>Core Tracks</span>
            </span>
            <div className="text-3xl font-black font-mono text-sky-400 mt-2">
              <NumberFlow value={14} suffix=" Specializations" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-1">
              Linux → K8s → Cloud → MLOps
            </span>
          </div>

          {/* Card 3: Earned XP */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase flex items-center gap-1.5">
              <Shield size={13} className="text-purple-400" />
              <span>Pilot XP</span>
            </span>
            <div className="text-3xl font-black font-mono text-purple-400 mt-2">
              <NumberFlow value={earnedXP} suffix=" XP" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-1">
              Level 4 SRE Flight Officer
            </span>
          </div>

          {/* Card 4: High Availability SLO */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase flex items-center gap-1.5">
              <Cpu size={13} className="text-amber-400" />
              <span>Reliability</span>
            </span>
            <div className="text-3xl font-black font-mono text-amber-400 mt-2">
              <NumberFlow value={99.99} suffix="%" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-1">
              Calamity-proof uptime
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademyHeroBanner;
