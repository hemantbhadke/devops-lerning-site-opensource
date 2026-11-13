"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, animate } from "framer-motion";
import { GripHorizontal, RefreshCcw, Plus, ExternalLink, Play, Pause, RotateCcw } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { useInView } from "react-intersection-observer";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "../../lib/utils";

/* ========================================================================= */
/* 1. SKIPER 58: 3D TEXT ROLL NAVIGATION MENU                                */
/* ========================================================================= */

const STAGGER = 0.035;

export const TextRoll: React.FC<{
  children: string;
  className?: string;
  center?: boolean;
}> = ({ children, className, center = false }) => {
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={cn("relative block overflow-hidden cursor-pointer select-none", className)}
      style={{ lineHeight: 0.85 }}
    >
      <div>
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: "-100%" },
              }}
              transition={{ ease: "easeInOut", duration: 0.28, delay }}
              className="inline-block"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          );
        })}
      </div>
      <div className="absolute inset-0">
        {children.split("").map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (children.length - 1) / 2)
            : STAGGER * i;

          return (
            <motion.span
              variants={{
                initial: { y: "100%" },
                hovered: { y: 0 },
              }}
              transition={{ ease: "easeInOut", duration: 0.28, delay }}
              className="inline-block text-emerald-400"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          );
        })}
      </div>
    </motion.span>
  );
};

export const Skiper58: React.FC<{
  items?: Array<{ name: string; href?: string; description?: string }>;
}> = ({
  items = [
    { name: "DevOps Core", href: "#", description: "[0]" },
    { name: "Kubernetes", href: "#", description: "[1]" },
    { name: "Cloud Sec", href: "#", description: "[2]" },
    { name: "IaC & GitOps", href: "#", description: "[3]" },
    { name: "Observability", href: "#", description: "[4]" },
    { name: "Zero Trust", href: "#", description: "[5]" },
  ],
}) => {
  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative overflow-hidden">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/70 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 58 // 3D Kinetic Text Roll Navigation
        </span>
      </div>

      <ul className="flex flex-col items-center justify-center gap-3 mt-10">
        {items.map((item, index) => (
          <li className="relative flex cursor-pointer flex-col items-center" key={index}>
            <div className="relative flex items-center gap-3">
              <span className="text-xs font-mono text-slate-500 opacity-60">{item.description}</span>
              <TextRoll
                center
                className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-200 hover:text-emerald-400 transition-colors"
              >
                {item.name}
              </TextRoll>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xs text-slate-400 font-mono">Hover each line to trigger staggered 3D kinetic character roll</p>
    </div>
  );
};

/* ========================================================================= */
/* 2. SKIPER 40: ANIMATED CURSOR-STYLE HOVER LINKS                           */
/* ========================================================================= */

export const Link000: React.FC<{
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, href = "#", className, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center text-slate-200 hover:text-emerald-400 transition-colors cursor-pointer",
        "before:pointer-events-none before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:bg-emerald-400 before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      {children}
    </a>
  );
};

export const Link001: React.FC<{
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, href = "#", className, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center text-slate-200 hover:text-sky-400 transition-colors cursor-pointer",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.4em] before:h-[2px] before:w-full before:bg-sky-400 before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:before:origin-left hover:before:scale-x-100",
        className
      )}
    >
      {children}
      <svg
        className="ml-[0.35em] size-3.5 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Link002: React.FC<{
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, href = "#", className, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center text-slate-200 hover:text-amber-400 transition-colors cursor-pointer",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.4em] before:h-[2px] before:w-full before:bg-amber-400 before:content-['']",
        "before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:before:origin-right hover:before:scale-x-100",
        className
      )}
    >
      {children}
      <svg
        className="ml-[0.35em] size-3.5 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Link003: React.FC<{
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, href = "#", className, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center text-slate-200 hover:text-purple-400 transition-colors cursor-pointer",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.4em] before:h-[2px] before:w-full before:bg-purple-400 before:content-['']",
        "before:origin-center before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:before:scale-x-100",
        className
      )}
    >
      {children}
      <svg
        className="ml-[0.35em] size-3.5 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Link004: React.FC<{
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, href = "#", className, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center px-3 py-1 text-slate-100 cursor-pointer font-medium",
        "before:pointer-events-none before:absolute before:left-0 before:bottom-0 before:w-full before:bg-emerald-500 before:content-['']",
        "before:origin-center before:h-0 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "before:mix-blend-difference hover:before:h-full rounded",
        className
      )}
    >
      {children}
      <svg
        className="ml-1.5 size-3 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:rotate-45 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Link005: React.FC<{
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, href = "#", className, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center px-3 py-1 text-slate-100 cursor-pointer font-medium",
        "before:pointer-events-none before:absolute before:left-0 before:top-0 before:w-full before:bg-sky-500 before:content-['']",
        "before:origin-left before:h-full before:scale-x-0 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "before:mix-blend-difference hover:before:scale-x-100 rounded",
        className
      )}
    >
      {children}
      <svg
        className="ml-1.5 size-3 -translate-x-1 rotate-45 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

export const Skiper40: React.FC = () => {
  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400/80 border border-sky-500/20 bg-sky-500/5 px-3 py-1 rounded-full">
          Skiper 40 // Kinetic Cursor Micro-Link Transitions
        </span>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 text-xl sm:text-2xl font-mono mt-10">
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">00:</span>
          <Link000 href="#link0">telemetry.metrics.v1()</Link000>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">01:</span>
          <Link001 href="#link1">deploy.canary.traffic()</Link001>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">02:</span>
          <Link002 href="#link2">vault.kms.rotate_keys()</Link002>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">03:</span>
          <Link003 href="#link3">cluster.istio.mtls_mesh()</Link003>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">04:</span>
          <Link004 href="#link4">pipeline.gitops.argo_sync()</Link004>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">05:</span>
          <Link005 href="#link5">incident.p1.rollback()</Link005>
        </div>
      </div>
      <p className="mt-8 text-xs text-slate-400 font-mono">Hover links to inspect each kinetic line transform & difference blends</p>
    </div>
  );
};

/* ========================================================================= */
/* 3. SKIPER 37: ANIMATED NUMBER FLOW (001 - 004)                            */
/* ========================================================================= */

export const AnimatedNumber_001: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [count, setCount] = useState(60);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setCount((c) => (c === 0 ? 60 : c - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [isPaused]);

  useEffect(() => {
    setCount(60);
  }, [resetTrigger]);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-[#070a12] border border-slate-800 rounded-2xl relative text-slate-100 min-h-[380px]">
      <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 mb-4 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
        Timer Countdown // @number-flow
      </span>
      <div className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-emerald-400 my-4">
        <NumberFlow value={count} prefix="0:" />
      </div>
      <div className="flex items-center gap-3 mt-4">
        <motion.button
          aria-label="Pause timer"
          onClick={() => setIsPaused((p) => !p)}
          whileTap={{ scale: 0.92 }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors shadow-lg"
        >
          {isPaused ? <Play size={16} /> : <Pause size={16} />}
        </motion.button>
        <motion.button
          aria-label="Reset timer"
          onClick={() => setResetTrigger((r) => r + 1)}
          whileTap={{ scale: 0.92 }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors border border-slate-700"
        >
          <RotateCcw size={15} />
        </motion.button>
      </div>
    </div>
  );
};

export const AnimatedNumber_002: React.FC = () => {
  const [displaySubs, setDisplaySubs] = useState(0);
  const finalCount = 98450;
  const springSubCount = useSpring(0, {
    mass: 1,
    stiffness: 75,
    damping: 15,
  });

  springSubCount.on("change", (value) => {
    setDisplaySubs(Math.round(value));
  });

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-[#070a12] border border-slate-800 rounded-2xl relative text-slate-100 min-h-[380px]">
      <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400/80 mb-4 border border-sky-500/20 bg-sky-500/5 px-3 py-1 rounded-full">
        Physics Spring Counter // Active Students
      </span>
      <motion.div
        onViewportEnter={() => springSubCount.set(finalCount)}
        onViewportLeave={() => springSubCount.set(0)}
        className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-sky-400 my-4"
      >
        <NumberFlow value={displaySubs} prefix="+" />
      </motion.div>
      <div className="flex items-center gap-2 mt-4">
        <button
          onClick={() => {
            springSubCount.set(0);
            setTimeout(() => springSubCount.set(finalCount), 200);
          }}
          className="px-4 py-1.5 rounded-full bg-slate-800 text-xs font-mono text-slate-300 hover:bg-slate-700 border border-slate-700 transition-colors"
        >
          Re-trigger Physics Spring
        </button>
      </div>
    </div>
  );
};

export const AnimatedNumber_003: React.FC = () => {
  const [displayNumber, setDisplayNumber] = useState(1000000);
  const [isAnimating, setIsAnimating] = useState(false);

  const runAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const steps = 14;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step <= steps) {
        const min = 1000000 + step * (1500000 / steps);
        const max = 3000000;
        setDisplayNumber(Math.floor(min + Math.random() * (max - min)));
      } else {
        setDisplayNumber(2847500);
        setIsAnimating(false);
        clearInterval(interval);
      }
    }, 70);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-[#070a12] border border-slate-800 rounded-2xl relative text-slate-100 min-h-[380px]">
      <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400/80 mb-4 border border-amber-500/20 bg-amber-500/5 px-3 py-1 rounded-full">
        Odometer Roll // Synthetic Telemetry Events
      </span>
      <div className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-amber-400 my-4">
        <NumberFlow value={displayNumber} prefix="$" format={{ notation: "standard" }} />
      </div>
      <button
        onClick={runAnimation}
        disabled={isAnimating}
        className="mt-4 px-4 py-1.5 rounded-full bg-slate-800 text-xs font-mono text-slate-300 hover:bg-slate-700 border border-slate-700 transition-colors disabled:opacity-50"
      >
        {isAnimating ? "Simulating Cluster Load..." : "Roll Cluster Cost Savings"}
      </button>
    </div>
  );
};

export const AnimatedNumber_004: React.FC = () => {
  const [displayValue, setDisplayValue] = useState(0);
  const count = useMotionValue(0);
  const { ref, inView } = useInView({ triggerOnce: false });

  useEffect(() => {
    if (inView) {
      animate(count, 480, {
        duration: 1.2,
        ease: "easeInOut",
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
    } else {
      setDisplayValue(0);
    }
  }, [inView, count]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-8 bg-[#070a12] border border-slate-800 rounded-2xl relative text-slate-100 min-h-[380px]">
      <span className="text-[11px] font-mono uppercase tracking-widest text-purple-400/80 mb-4 border border-purple-500/20 bg-purple-500/5 px-3 py-1 rounded-full">
        In-View Trigger // Infrastructure Throughput
      </span>
      <div className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-purple-400 my-4">
        <NumberFlow value={displayValue} suffix=" Gbps" />
      </div>
      <p className="mt-4 text-xs font-mono text-slate-400">Scrolls in and out of viewport to animate smoothly</p>
    </div>
  );
};

export const Skiper37: React.FC = () => {
  return (
    <div className="w-full flex flex-col gap-6 p-4 sm:p-6 bg-[#0a0f1d] border border-slate-800 rounded-2xl">
      <div className="text-center py-4">
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 37 // High-Performance Number Flow Suite
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatedNumber_001 />
        <AnimatedNumber_002 />
        <AnimatedNumber_003 />
        <AnimatedNumber_004 />
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 4. SKIPER 25: MUSIC TOGGLE BUTTON WITH WEB AUDIO SYNTHESIZER              */
/* ========================================================================= */

export const MusicToggleButton: React.FC = () => {
  const bars = 6;
  const [isPlaying, setIsPlaying] = useState(false);
  const [heights, setHeights] = useState<number[]>(Array(bars).fill(0.15));
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Procedural Web Audio API synthesizer — zero external file dependencies
  const startAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(220, ctx.currentTime); // Warm A3 note

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      oscillatorRef.current = osc;
      gainRef.current = gain;
    } catch {
      // AudioContext blocked or not supported; visual bars still animate
    }
  };

  const stopAudio = () => {
    try {
      if (gainRef.current && audioContextRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.2);
        setTimeout(() => {
          oscillatorRef.current?.stop();
          oscillatorRef.current?.disconnect();
          audioContextRef.current?.close();
          audioContextRef.current = null;
        }, 220);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startAudio();
      const interval = setInterval(() => {
        setHeights(Array.from({ length: bars }, () => Math.random() * 0.8 + 0.2));
      }, 100);
      return () => {
        clearInterval(interval);
        stopAudio();
      };
    } else {
      stopAudio();
      setHeights(Array(bars).fill(0.15));
    }
  }, [isPlaying]);

  return (
    <motion.button
      type="button"
      onClick={() => setIsPlaying((p) => !p)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "cursor-pointer rounded-full px-5 py-3 flex items-center gap-3 transition-colors border shadow-xl select-none",
        isPlaying
          ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
          : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"
      )}
    >
      <span className="text-xs font-mono font-bold tracking-wider">
        {isPlaying ? "ACTIVE SYNTH" : "SOUND: OFF"}
      </span>
      <div className="flex h-5 items-center gap-1.5">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            className={cn("w-1 rounded-full", isPlaying ? "bg-emerald-400" : "bg-slate-600")}
            animate={{
              height: Math.max(4, h * 18),
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 10,
            }}
          />
        ))}
      </div>
    </motion.button>
  );
};

export const Skiper25: React.FC = () => {
  return (
    <div className="w-full min-h-[380px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 25 // Interactive Waveform Audio Toggle
        </span>
      </div>
      <div className="my-10 flex flex-col items-center gap-4">
        <MusicToggleButton />
        <p className="text-xs text-slate-400 font-mono text-center max-w-sm">
          Click button to engage real-time Web Audio API ambient oscillator and dynamic spring equalizers
        </p>
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 5. SKIPER 4: MORPHING THEME TOGGLE BUTTONS (1 - 5) + DRAGGABLE CONTROLS   */
/* ========================================================================= */

export const ThemeToggleButton1: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);
  return (
    <button
      type="button"
      className={cn("rounded-full bg-slate-950 text-slate-100 border border-slate-700 transition-all duration-300 active:scale-95 p-2 size-12 flex items-center justify-center cursor-pointer shadow-lg", className)}
      onClick={() => setIsDark(!isDark)}
      title="Yin-Yang Morph Theme Toggle"
    >
      <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <motion.g animate={{ rotate: isDark ? -180 : 0 }} transition={{ ease: "easeInOut", duration: 0.35 }}>
          <path d="M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5" fill="white" />
          <path d="M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5" fill="#10b981" />
        </motion.g>
        <motion.path
          animate={{ rotate: isDark ? 180 : 0 }}
          transition={{ ease: "easeInOut", duration: 0.35 }}
          d="M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z"
          fill="white"
        />
      </svg>
    </button>
  );
};

export const ThemeToggleButton2: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);
  return (
    <button
      type="button"
      className={cn(
        "rounded-full transition-all duration-300 active:scale-95 size-12 p-2.5 flex items-center justify-center cursor-pointer border shadow-lg",
        isDark ? "bg-slate-950 text-sky-400 border-sky-500/40" : "bg-slate-800 text-amber-400 border-amber-500/40",
        className
      )}
      onClick={() => setIsDark(!isDark)}
      title="Crescent Moon Eclipse Toggle"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" strokeLinecap="round" viewBox="0 0 32 32" className="w-full h-full">
        <clipPath id="skiper-btn-2">
          <motion.path
            animate={{ y: isDark ? 10 : 0, x: isDark ? -12 : 0 }}
            transition={{ ease: "easeInOut", duration: 0.35 }}
            d="M0-5h30a1 1 0 0 0 9 13v24H0Z"
          />
        </clipPath>
        <g clipPath="url(#skiper-btn-2)">
          <motion.circle animate={{ r: isDark ? 10 : 8 }} transition={{ ease: "easeInOut", duration: 0.35 }} cx="16" cy="16" />
          <motion.g
            animate={{
              rotate: isDark ? -100 : 0,
              scale: isDark ? 0.5 : 1,
              opacity: isDark ? 0 : 1,
            }}
            transition={{ ease: "easeInOut", duration: 0.35 }}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M16 5.5v-4" />
            <path d="M16 30.5v-4" />
            <path d="M1.5 16h4" />
            <path d="M26.5 16h4" />
            <path d="m23.4 8.6 2.8-2.8" />
            <path d="m5.7 26.3 2.9-2.9" />
            <path d="m5.8 5.8 2.8 2.8" />
            <path d="m23.4 23.4 2.9 2.9" />
          </motion.g>
        </g>
      </svg>
    </button>
  );
};

export const ThemeToggleButton3: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);
  return (
    <button
      type="button"
      className={cn(
        "rounded-full transition-all duration-300 active:scale-95 size-12 p-2.5 flex items-center justify-center cursor-pointer border shadow-lg",
        isDark ? "bg-slate-950 text-purple-400 border-purple-500/40" : "bg-slate-800 text-amber-300 border-amber-500/40",
        className
      )}
      onClick={() => setIsDark(!isDark)}
      title="Solar Halo Toggle"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" strokeLinecap="round" viewBox="0 0 32 32" className="w-full h-full">
        <clipPath id="skiper-btn-3">
          <motion.path
            animate={{ y: isDark ? 14 : 0, x: isDark ? -11 : 0 }}
            transition={{ ease: "easeInOut", duration: 0.35 }}
            d="M0-11h25a1 1 0 0017 13v30H0Z"
          />
        </clipPath>
        <g clipPath="url(#skiper-btn-3)">
          <motion.circle animate={{ r: isDark ? 10 : 8 }} transition={{ ease: "easeInOut", duration: 0.35 }} cx="16" cy="16" />
          <motion.g
            animate={{ scale: isDark ? 0.5 : 1, opacity: isDark ? 0 : 1 }}
            transition={{ ease: "easeInOut", duration: 0.35 }}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M18.3 3.2c0 1.3-1 2.3-2.3 2.3s-2.3-1-2.3-2.3S14.7.9 16 .9s2.3 1 2.3 2.3zm-4.6 25.6c0-1.3 1-2.3 2.3-2.3s2.3 1 2.3 2.3-1 2.3-2.3 2.3-2.3-1-2.3-2.3zm15.1-10.5c-1.3 0-2.3-1-2.3-2.3s1-2.3 2.3-2.3 2.3 1 2.3 2.3-1 2.3-2.3 2.3zM3.2 13.7c1.3 0 2.3 1 2.3 2.3s-1 2.3-2.3 2.3S.9 17.3.9 16s1-2.3 2.3-2.3zm5.8-7C9 7.9 7.9 9 6.7 9S4.4 8 4.4 6.7s1-2.3 2.3-2.3S9 5.4 9 6.7zm16.3 21c-1.3 0-2.3-1-2.3-2.3s1-2.3 2.3-2.3 2.3 1 2.3 2.3-1 2.3-2.3 2.3zm2.4-21c0 1.3-1 2.3-2.3 2.3S23 7.9 23 6.7s1-2.3 2.3-2.3 2.4 1 2.4 2.3zM6.7 23C8 23 9 24 9 25.3s-1 2.3-2.3 2.3-2.3-1-2.3-2.3 1-2.3 2.3-2.3z" />
          </motion.g>
        </g>
      </svg>
    </button>
  );
};

export const ThemeToggleButton4: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);
  return (
    <button
      type="button"
      className={cn(
        "rounded-full transition-all duration-300 active:scale-95 size-12 p-2.5 flex items-center justify-center cursor-pointer border shadow-lg",
        isDark ? "bg-slate-950 text-emerald-400 border-emerald-500/40" : "bg-slate-800 text-yellow-300 border-yellow-500/40",
        className
      )}
      onClick={() => setIsDark(!isDark)}
      title="Lightbulb Filament Toggle"
    >
      <svg xmlns="http://www.w3.org/2000/svg" strokeWidth="0.7" stroke="currentColor" fill="currentColor" strokeLinecap="round" viewBox="0 0 32 32" className="w-full h-full">
        <path strokeWidth="0" d="M9.4 9.9c1.8-1.8 4.1-2.7 6.6-2.7 5.1 0 9.3 4.2 9.3 9.3 0 2.3-.8 4.4-2.3 6.1-.7.8-2 2.8-2.5 4.4 0 .2-.2.4-.5.4-.2 0-.4-.2-.4-.5v-.1c.5-1.8 2-3.9 2.7-4.8 1.4-1.5 2.1-3.5 2.1-5.6 0-4.7-3.7-8.5-8.4-8.5-2.3 0-4.4.9-5.9 2.5-1.6 1.6-2.5 3.7-2.5 6 0 2.1.7 4 2.1 5.6.8.9 2.2 2.9 2.7 4.9 0 .2-.1.5-.4.5h-.1c-.2 0-.4-.1-.4-.4-.5-1.7-1.8-3.7-2.5-4.5-1.5-1.7-2.3-3.9-2.3-6.1 0-2.3 1-4.7 2.7-6.5z" />
        <path d="M19.8 28.3h-7.6" />
        <path d="M19.8 29.5h-7.6" />
        <path d="M19.8 30.7h-7.6" />
        <motion.path
          animate={{ pathLength: isDark ? 0 : 1, opacity: isDark ? 0 : 1 }}
          transition={{ ease: "easeInOut", duration: 0.35 }}
          pathLength="1"
          fill="none"
          d="M14.6 27.1c0-3.4 0-6.8-.1-10.2-.2-1-1.1-1.7-2-1.7-1.2-.1-2.3 1-2.2 2.3.1 1 .9 1.9 2.1 2h7.2c1.1-.1 2-1 2.1-2 .1-1.2-1-2.3-2.2-2.3-.9 0-1.7.7-2 1.7 0 3.4 0 6.8-.1 10.2"
        />
        <motion.g animate={{ scale: isDark ? 0.5 : 1, opacity: isDark ? 0 : 1 }} transition={{ ease: "easeInOut", duration: 0.35 }}>
          <path pathLength="1" d="M16 6.4V1.3" />
          <path pathLength="1" d="M26.3 15.8h5.1" />
          <path pathLength="1" d="m22.6 9 3.7-3.6" />
          <path pathLength="1" d="M9.4 9 5.7 5.4" />
          <path pathLength="1" d="M5.7 15.8H.6" />
        </motion.g>
      </svg>
    </button>
  );
};

export const ThemeToggleButton5: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);
  return (
    <button
      type="button"
      className={cn(
        "rounded-full transition-all duration-300 active:scale-95 size-12 p-2.5 flex items-center justify-center cursor-pointer border shadow-lg",
        isDark ? "bg-slate-950 text-rose-400 border-rose-500/40" : "bg-slate-800 text-rose-300 border-rose-500/40",
        className
      )}
      onClick={() => setIsDark(!isDark)}
      title="Smooth Shift Orbit Toggle"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 32 32" className="w-full h-full">
        <clipPath id="skiper-btn-5">
          <motion.path
            animate={{ y: isDark ? 5 : 0, x: isDark ? -20 : 0 }}
            transition={{ ease: "easeInOut", duration: 0.35 }}
            d="M0-5h55v37h-55zm32 12a1 1 0 0025 0 1 1 0 00-25 0"
          />
        </clipPath>
        <g clipPath="url(#skiper-btn-5)">
          <circle cx="16" cy="16" r="15" />
        </g>
      </svg>
    </button>
  );
};

export const Skiper4: React.FC = () => {
  const [scale, setScale] = useState(20);
  const [gap, setGap] = useState(16);
  const [flexDirection, setFlexDirection] = useState<"row" | "column">("row");

  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative overflow-hidden">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 04 // 5 Morphing Kinetic Theme Toggles + Physics Controls
        </span>
      </div>

      <motion.div
        className="relative flex items-center justify-center my-12"
        animate={{
          gap: `${gap}px`,
          scale: scale / 20,
        }}
        style={{
          flexDirection,
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.div layout><ThemeToggleButton1 /></motion.div>
        <motion.div layout><ThemeToggleButton2 /></motion.div>
        <motion.div layout><ThemeToggleButton3 /></motion.div>
        <motion.div layout><ThemeToggleButton4 /></motion.div>
        <motion.div layout><ThemeToggleButton5 /></motion.div>
      </motion.div>

      {/* Floating control dock */}
      <div className="flex flex-wrap items-center justify-center gap-6 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-2xl text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="text-slate-400">Scale: {scale}%</span>
          <input
            type="range"
            min={10}
            max={35}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="w-24 accent-emerald-400 cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400">Gap: {gap}px</span>
          <input
            type="range"
            min={4}
            max={36}
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="w-24 accent-emerald-400 cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFlexDirection("row")}
            className={cn("px-2.5 py-1 rounded border", flexDirection === "row" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" : "bg-slate-800 text-slate-400 border-slate-700")}
          >
            Row
          </button>
          <button
            onClick={() => setFlexDirection("column")}
            className={cn("px-2.5 py-1 rounded border", flexDirection === "column" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40" : "bg-slate-800 text-slate-400 border-slate-700")}
          >
            Column
          </button>
          <button
            onClick={() => { setScale(20); setGap(16); setFlexDirection("row"); }}
            className="p-1 rounded text-slate-400 hover:text-slate-200"
            title="Reset options"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 6. SKIPER 102: RADIX TOOLTIP WITH CUSTOM SVG BORDER ARROW                 */
/* ========================================================================= */

const ArrowSvg = (props: React.ComponentProps<"svg">) => (
  <svg
    width="20"
    height="10"
    viewBox="0 0 20 10"
    fill="none"
    className="ml-[1px] mt-[-1px]"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M10.3356 7.39793L15.1924 3.02682C15.9269 2.36577 16.8801 2 17.8683 2H20V0H0V2H1.4651C2.4532 2 3.4064 2.36577 4.1409 3.02682L8.9977 7.39793C9.378 7.7402 9.9553 7.74021 10.3356 7.39793Z"
      fill="#0f172a"
    />
    <path
      d="M11.1363 8.14124C10.3757 8.82575 9.22111 8.82578 8.46041 8.14122L3.60361 3.77011C3.05281 3.27432 2.33791 2.99999 1.59681 2.99999L4.24171 3L9.12941 7.39793C9.50971 7.7402 10.087 7.7402 10.4674 7.39793L15.3544 3L18 2.99999C17.2589 2.99999 16.544 3.27432 15.9931 3.77011L11.1363 8.14124Z"
      fill="#10b981"
    />
  </svg>
);

export const TooltipProvider: React.FC<React.ComponentProps<typeof TooltipPrimitive.Provider>> = ({
  delayDuration = 0,
  ...props
}) => (
  <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />
);

export const CustomTooltip: React.FC<React.ComponentProps<typeof TooltipPrimitive.Root>> = (props) => (
  <TooltipProvider>
    <TooltipPrimitive.Root {...props} />
  </TooltipProvider>
);

export const Skiper102: React.FC = () => {
  return (
    <div className="w-full min-h-[380px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 102 // Radix Tooltip with Custom Border Arrow SVG
        </span>
      </div>

      <div className="my-10">
        <CustomTooltip>
          <TooltipPrimitive.Trigger asChild>
            <button className="px-6 py-3 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-400 font-mono font-bold hover:bg-emerald-500/10 transition-colors shadow-lg active:scale-95">
              Hover Node: [K8s_Ingress_Controller]
            </button>
          </TooltipPrimitive.Trigger>
          <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
              sideOffset={8}
              className="z-50 rounded-lg bg-slate-900 text-slate-100 border border-emerald-500/40 px-3.5 py-2 text-xs font-mono shadow-2xl animate-in fade-in-0 zoom-in-95"
            >
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Status: HEALTHY (Latency &lt; 2ms, mTLS v1.3 Verified)</span>
              </div>
              <TooltipPrimitive.Arrow asChild>
                <span>
                  <ArrowSvg />
                </span>
              </TooltipPrimitive.Arrow>
            </TooltipPrimitive.Content>
          </TooltipPrimitive.Portal>
        </CustomTooltip>
      </div>
      <p className="text-xs text-slate-400 font-mono">Hover button to observe custom SVG arrow alignment & Radix portal positioning</p>
    </div>
  );
};

/* ========================================================================= */
/* 7. SKIPER 03: DYNAMIC MORPHING TOGGLE BUTTON                              */
/* ========================================================================= */

export const Skiper3: React.FC = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="w-full min-h-[400px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 03 // Dynamic Morphing Pill Player
        </span>
      </div>

      <div className="my-10 flex flex-col items-center gap-6">
        <motion.div layout>
          <motion.div
            className="h-16 relative flex items-center justify-between overflow-hidden rounded-full bg-slate-900 border border-emerald-500/30 shadow-2xl p-1.5"
            style={{ borderRadius: 9999 }}
            initial={{ scale: 0.9 }}
            animate={{ width: !toggle ? 68 : 340 }}
            transition={{ type: "spring", bounce: 0.18 }}
          >
            <div className="flex h-full w-[260px] items-center justify-center gap-2 rounded-full">
              {toggle ? (
                <motion.div
                  animate={{ opacity: 1 }}
                  initial={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center justify-center gap-2 font-mono text-xs text-emerald-400"
                >
                  <span className="bg-emerald-500/20 border border-emerald-500/40 h-2.5 w-16 rounded-full" />
                  <span className="bg-emerald-400 size-2.5 rounded-full animate-ping" />
                  <span className="text-slate-300 font-bold">STREAMING ACTIVE</span>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center w-full">
                  <Play size={18} className="text-emerald-400 ml-1" />
                </div>
              )}
            </div>

            {toggle && (
              <div className="flex h-full w-[60px] items-center justify-center rounded-full bg-emerald-500/20">
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Pause size={16} className="text-emerald-400" />
                </motion.div>
              </div>
            )}
          </motion.div>
        </motion.div>

        <button
          onClick={() => setToggle((x) => !x)}
          className="px-6 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors shadow-lg active:scale-95"
        >
          {toggle ? "Collapse Player" : "Expand Dynamic Player"}
        </button>
      </div>
    </div>
  );
};
