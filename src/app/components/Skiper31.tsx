"use client";

import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import ReactLenis from "lenis/react";
import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Sparkles, Sun, Moon, Layers, Terminal, Play, Pause, RotateCcw, Sliders } from "lucide-react";

// Icon definition for tech stack rendering
export type StackTool = {
  id: string;
  name: string;
  iconSrc?: string;
  color: string;
  svg?: React.ReactNode;
};

// Built-in crisp vector icons for Developer Stack & DevSecOps Stack
const TOOL_SVGS: Record<string, { color: string; label: string; svg: React.ReactNode }> = {
  discord: {
    color: "#5865f2",
    label: "Discord",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  figma: {
    color: "#f24e1e",
    label: "Figma",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 12a3 3 0 1 0 3 3V9a3 3 0 1 0-3-3v6zm-3 6a3 3 0 0 0 3-3v-3H9a3 3 0 0 0 0 6zm0-12h3V3H9a3 3 0 1 0 0 6zm3 0h3a3 3 0 1 0 0-6h-3v6z" />
      </svg>
    ),
  },
  framer: {
    color: "#0055ff",
    label: "Framer",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
      </svg>
    ),
  },
  github: {
    color: "#f1f5f9",
    label: "GitHub",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  mongodb: {
    color: "#00ed64",
    label: "MongoDB",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12.001 0a24.8 24.8 0 0 0-4.14 5.378c-2.484 4.38-2.484 8.784 0 13.164a25.32 25.32 0 0 0 4.14 5.458 24.8 24.8 0 0 0 4.14-5.378c2.484-4.38 2.484-8.784 0-13.164A25.32 25.32 0 0 0 12.001 0zm-.018 2.128c.683 1.07 1.338 2.186 1.956 3.342 2.128 3.978 2.128 7.746 0 11.724a27.23 27.23 0 0 1-1.956 3.355V2.128z" />
      </svg>
    ),
  },
  notion: {
    color: "#f1f5f9",
    label: "Notion",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.69c-.466-.373-.98-.606-2.053-.513L2.685 2.343c-.42.046-.513.327-.326.513l2.1 1.352zm.84 4.01v13.616c0 .793.42 1.072 1.352.98l13.915-.84c.933-.046 1.073-.606 1.073-1.352V6.912c0-.7-.373-1.072-1.12-1.026l-14.1 1.026c-.746.046-1.12.466-1.12 1.306zm12.378 1.492c.047.373 0 .746-.373.793l-.84.14v8.86l1.353.466c.373.14.466.42.373.793-.093.373-.513.373-.933.373l-3.36-.047c-.373 0-.56-.187-.467-.606.094-.373.327-.513.793-.56l.84-.093V11.2l-4.154 7.788c-.28.42-.653.606-1.073.606h-.14c-.466-.046-.7-.326-.746-.793V10.78l-.98-.187c-.373-.093-.466-.373-.42-.746.047-.373.373-.466.886-.513l3.268-.187c.42 0 .56.187.513.606-.093.42-.326.513-.746.56l-.84.093v7.323l4.387-7.974c.28-.467.653-.654 1.12-.654h.14c.42.047.606.327.653.654z" />
      </svg>
    ),
  },
  pieces: {
    color: "#ff5c00",
    label: "Pieces",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M7 12l3 3 7-7" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  postman: {
    color: "#ff6c37",
    label: "Postman",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M13.69 11.26a4.2 4.2 0 1 0-4.2 4.2 4.2 4.2 0 0 0 4.2-4.2zm-4.2 2.37a2.37 2.37 0 1 1 2.37-2.37 2.37 2.37 0 0 1-2.37 2.37zm12.39-2.37A9.88 9.88 0 1 1 12 1.38a9.88 9.88 0 0 1 9.88 9.88z" />
      </svg>
    ),
  },
  vscode: {
    color: "#007acc",
    label: "VS Code",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.276A1 1 0 0 0 .32 8.715L4.4 12 .32 15.285a1 1 0 0 0 .007 1.439l1.322 1.217a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.94-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zM18.5 16.5l-8.02-4.5 8.02-4.5v9z" />
      </svg>
    ),
  },
  kubernetes: {
    color: "#326ce5",
    label: "Kubernetes",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M11.99 1.5l-8.66 5 0 10 8.66 5 8.66-5 0-10-8.66-5zm0 2.31l6.66 3.85v7.68l-6.66 3.85-6.66-3.85V7.66l6.66-3.85z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  docker: {
    color: "#2496ed",
    label: "Docker",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185zm-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185zm0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186zm-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186zm-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186zm5.893 2.714h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185zm-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.186v1.888c0 .102.083.185.185.185zm-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.12a.186.186 0 00-.184.186v1.888c0 .102.083.185.185.185zm-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.186v1.888c0 .102.082.185.185.185zM23.978 12.38a9.42 9.42 0 00-4.043-4.912c-.222-.137-.482-.047-.594.183l-.707 1.455a.434.434 0 00.088.514 6.786 6.786 0 011.666 3.125.437.437 0 01-.357.51c-1.32.228-7.857.25-10.42.25-4.485 0-7.39-2.072-8.67-4.303a.43.43 0 00-.592-.158l-1.31.758a.435.435 0 00-.18.536C1.042 18.89 5.86 21 11.237 21c7.755 0 12.435-4.59 12.741-8.62z" />
      </svg>
    ),
  },
  terraform: {
    color: "#844fba",
    label: "Terraform",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M1.44 0v7.575l6.564 3.79V3.79zm7.56 4.368v7.574l6.563 3.79V8.158zm7.56 0v7.574l6.012 3.472a1.077 1.077 0 0 0 1.008-.046 1.08 1.08 0 0 0 .54-.937V4.368L16.56 0zm-7.56 8.742v7.574L1.44 16.894V9.32zm7.56 0v7.574l-6.564-3.79V9.32z" />
      </svg>
    ),
  },
  ansible: {
    color: "#ee0000",
    label: "Ansible",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M12 4l5.5 14h-2.5l-1.5-4h-3l-1.5 4H6.5L12 4zm-.75 7.5h1.5l-.75-2.2-0.75 2.2z" fill="currentColor" />
      </svg>
    ),
  },
  aws: {
    color: "#ff9900",
    label: "AWS",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M6.82 13.7c-2.3 0-3.8-1.5-3.8-3.7 0-2.4 1.7-3.8 4.2-3.8 1.2 0 2.2.3 2.9.8v-.6c0-1.4-.9-2.2-2.5-2.2-1.1 0-2.1.3-3 .9l-.7-1.3C5.1 3.1 6.5 2.7 8 2.7c2.7 0 4.4 1.4 4.4 4v6.8h-1.8v-1.1c-.8.8-2 1.3-3.78 1.3zm.4-1.6c1.6 0 2.8-.8 3.3-1.8V8.7c-.5-.4-1.3-.7-2.3-.7-1.6 0-2.5.8-2.5 2.1.05 1.2.9 2 2.3 2zm14.15-5.9l-2.4 7.6h-2l-1.7-5.5-1.7 5.5h-2l-2.4-7.6h2l1.4 5.3 1.7-5.3h1.9l1.7 5.3 1.4-5.3h2.1zm-8.8 11.2c-4.9 2.5-10.4 1.3-10.4 1.3-.3 0-.6-.3-.3-.7 1.8-2.1 4.5-1.9 4.5-1.9.4 0 .7.3.5.7-.3.7-.7 1.2-1.3 1.6 2.3.4 5.4-.3 7.8-1.5.3-.2.7 0 .8.3.1.1.1.2 0 .3v-.1zm3.8.3c-.3-.4-1.7-.5-2.6-.2-.3.1-.3-.2-.1-.4 1.3-1.1 3.5-.8 3.8-.4.3.4-.1 2.5-1.3 3.6-.2.2-.4.1-.3-.2.3-.8.6-2.1.5-2.4z" />
      </svg>
    ),
  },
  linux: {
    color: "#fcc624",
    label: "Linux",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12.002 0c-3.155 0-5.713 2.558-5.713 5.713 0 1.25.405 2.408 1.091 3.348-.12.357-.26.837-.384 1.464-.268 1.353-.332 2.569-.332 3.475 0 2.766 1.75 5 4.5 5 1.5 0 2.8-.6 3.7-1.5.9.9 2.2 1.5 3.7 1.5 2.75 0 4.5-2.234 4.5-5 0-.906-.064-2.122-.332-3.475-.124-.627-.264-1.107-.384-1.464.686-.94 1.091-2.098 1.091-3.348C23.715 2.558 21.157 0 18.002 0h-6zm0 2c2.052 0 3.713 1.661 3.713 3.713 0 .753-.225 1.455-.615 2.043-.637-.17-1.385-.256-2.198-.256-.813 0-1.561.086-2.198.256-.39-.588-.615-1.29-.615-2.043C9.089 3.661 10.75 2 12.002 2z" />
      </svg>
    ),
  },
};

// Normalized icon resolver: resolves either path string, tool name, or fallback
const resolveToolIcon = (char: string) => {
  const clean = char.toLowerCase().replace(/^\/mac\//, "").replace(/\.png$/, "").replace(/[^a-z0-9]/g, "");
  if (TOOL_SVGS[clean]) {
    return TOOL_SVGS[clean];
  }
  // Try matching known substrings
  for (const key of Object.keys(TOOL_SVGS)) {
    if (clean.includes(key)) {
      return TOOL_SVGS[key];
    }
  }
  // Default generic tool badge
  return {
    color: "#38bdf8",
    label: clean || "Tool",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  };
};

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: any;
  theme?: "dark" | "light";
};

const CharacterV1 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
  theme = "dark",
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );

  return (
    <motion.span
      className={cn(
        "inline-block font-black tracking-tight",
        theme === "dark" ? "text-emerald-400 drop-shadow-[0_0_16px_rgba(16,185,129,0.35)]" : "text-orange-500",
        isSpace && "w-4"
      )}
      style={{
        x,
        rotateX,
      }}
    >
      {char}
    </motion.span>
  );
};

const CharacterV2 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
  theme = "dark",
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);
  const y = useTransform(
    scrollYProgress,
    [0, 0.5],
    [Math.abs(distanceFromCenter) * 50, 0],
  );

  const tool = resolveToolIcon(char);

  return (
    <motion.div
      className={cn(
        "inline-flex items-center justify-center p-3 rounded-2xl mx-1.5 transition-shadow",
        theme === "dark"
          ? "bg-[#0d1322] border border-slate-700/60 shadow-xl shadow-black/40 hover:border-emerald-500/60"
          : "bg-white border border-slate-200 shadow-md hover:shadow-xl",
        isSpace && "w-6"
      )}
      style={{
        x,
        scale,
        y,
        width: 64,
        height: 64,
        transformOrigin: "center",
      }}
      title={tool.label}
    >
      <div style={{ color: tool.color, width: 36, height: 36 }}>
        {tool.svg}
      </div>
    </motion.div>
  );
};

const CharacterV3 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
  theme = "dark",
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 90, 0],
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.5],
    [-Math.abs(distanceFromCenter) * 20, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);

  const tool = resolveToolIcon(char);

  return (
    <motion.div
      className={cn(
        "inline-flex items-center justify-center p-3 rounded-2xl mx-1.5 transition-shadow",
        theme === "dark"
          ? "bg-[#0d1322] border border-slate-700/60 shadow-2xl shadow-emerald-500/10 hover:border-sky-400/60"
          : "bg-white border border-slate-200 shadow-lg hover:shadow-2xl",
        isSpace && "w-6"
      )}
      style={{
        x,
        rotate,
        y,
        scale,
        width: 70,
        height: 70,
        transformOrigin: "center",
      }}
      title={tool.label}
    >
      <div style={{ color: tool.color, width: 40, height: 40 }}>
        {tool.svg}
      </div>
    </motion.div>
  );
};

export type Skiper31Props = {
  headline?: string;
  subhead?: string;
  theme?: "dark" | "light";
  preset?: "devops" | "developer";
  onBackToApp?: () => void;
};

const Skiper31 = ({
  headline = "DEVSECOPS ARSENAL // VER.KA",
  subhead = "integrate with your modern tech stack",
  theme: initialTheme = "dark",
  preset: initialPreset = "devops",
  onBackToApp,
}: Skiper31Props) => {
  const [theme, setTheme] = useState<"dark" | "light">(initialTheme);
  const [preset, setPreset] = useState<"devops" | "developer">(initialPreset);
  const [mode, setMode] = useState<"interactive" | "scroll">("interactive");
  const [sliderVal, setSliderVal] = useState(50);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const manualProgress = useMotionValue(0.5);

  useEffect(() => {
    manualProgress.set(sliderVal / 100);
  }, [sliderVal, manualProgress]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    let forward = true;
    const interval = setInterval(() => {
      setSliderVal((v) => {
        if (v >= 98) forward = false;
        if (v <= 2) forward = true;
        return forward ? v + 1 : v - 1;
      });
    }, 28);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const targetRef = useRef<HTMLDivElement | null>(null);
  const targetRef2 = useRef<HTMLDivElement | null>(null);
  const targetRef3 = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const { scrollYProgress: scrollYProgress2 } = useScroll({ target: targetRef2 });
  const { scrollYProgress: scrollYProgress3 } = useScroll({ target: targetRef3 });

  const activeProgress = mode === "interactive" ? manualProgress : scrollYProgress;
  const activeProgress2 = mode === "interactive" ? manualProgress : scrollYProgress2;
  const activeProgress3 = mode === "interactive" ? manualProgress : scrollYProgress3;

  const characters = headline.split("");
  const centerIndex = Math.floor(characters.length / 2);

  // Mac Developer icons
  const macIcons = [
    "/mac/Discord.png",
    "/mac/figma.png",
    "/mac/Framer.png",
    "/mac/Github.png",
    "/mac/mongodb.png",
    "/mac/notion.png",
    "/mac/Pieces.png",
    "/mac/Postman.png",
    "/mac/vsCode.png",
  ];

  // DevSecOps Cloud Engineering icons
  const devopsIcons = [
    "linux",
    "git",
    "docker",
    "kubernetes",
    "terraform",
    "ansible",
    "aws",
    "github",
    "vscode",
  ];

  const activeIcons = preset === "devops" ? devopsIcons : macIcons;
  const iconCenterIndex = Math.floor(activeIcons.length / 2);

  const isDark = theme === "dark";

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      <main className={cn("w-full transition-colors duration-300 relative", isDark ? "bg-[#070a12] text-[#f1f5f9]" : "bg-white text-black")}>
        
        {/* TOP FLOATING CONTROLS */}
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 p-2 rounded-2xl backdrop-blur-xl border border-slate-500/20 bg-black/40 shadow-2xl">
          {onBackToApp && (
            <button
              type="button"
              onClick={onBackToApp}
              className="px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500 hover:text-black transition"
            >
              ← Back to Academy
            </button>
          )}

          {/* Preset Selector */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 font-mono text-xs">
            <button
              type="button"
              onClick={() => setPreset("devops")}
              className={cn(
                "px-2.5 py-1 rounded-lg transition",
                preset === "devops" ? "bg-emerald-500 text-black font-bold shadow-md" : "text-slate-400 hover:text-white"
              )}
            >
              DevSecOps Stack
            </button>
            <button
              type="button"
              onClick={() => setPreset("developer")}
              className={cn(
                "px-2.5 py-1 rounded-lg transition",
                preset === "developer" ? "bg-sky-500 text-black font-bold shadow-md" : "text-slate-400 hover:text-white"
              )}
            >
              Developer Apps
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition"
            title="Toggle theme mode"
          >
            {isDark ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-slate-700" />}
          </button>
        </div>

        {/* HERO SCROLL CUE */}
        <div className="pt-20 pb-4 flex flex-col items-center justify-center gap-3 text-center px-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <Sparkles size={13} />
            <span>KINETIC CONVERGENCE ENGINE // SKIPER-31</span>
          </div>

          {/* INTERACTIVE MOTION SCRUBBER BAR */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl font-mono text-xs">
            <button
              type="button"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold cursor-pointer transition", isAutoPlaying ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "bg-slate-800 text-emerald-400 border border-emerald-500/30 hover:bg-slate-700")}
            >
              {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
              <span>{isAutoPlaying ? "Pause Auto" : "Auto Oscillate"}</span>
            </button>

            <div className="flex items-center gap-2 px-3 py-1 bg-black/40 rounded-xl border border-white/5">
              <Sliders size={13} className="text-slate-400" />
              <span className="text-slate-400 text-[11px]">Scrub: {sliderVal}%</span>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderVal}
                onChange={(e) => {
                  setIsAutoPlaying(false);
                  setSliderVal(Number(e.target.value));
                }}
                className="w-28 sm:w-36 accent-emerald-400 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => { setSliderVal(50); setIsAutoPlaying(false); }}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white border border-slate-700 cursor-pointer"
              title="Reset convergence to 50%"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* SECTION 1: KINETIC TYPOGRAPHY PERSPECTIVE CONVERGENCE */}
        <div
          ref={targetRef}
          className={cn(
            "relative box-border flex items-center justify-center gap-[2vw] overflow-hidden p-[2vw]",
            mode === "interactive" ? "min-h-[400px] py-16" : "h-[210vh]",
            isDark ? "bg-[#070a12]" : "bg-[#f5f4f3]"
          )}
        >
          <div
            className={cn(
              "w-full max-w-5xl text-center text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tighter select-none",
              isDark ? "text-white" : "text-black"
            )}
            style={{
              perspective: "600px",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            {characters.map((char, index) => (
              <CharacterV1
                key={index}
                char={char}
                index={index}
                centerIndex={centerIndex}
                scrollYProgress={activeProgress}
                theme={theme}
              />
            ))}
          </div>
        </div>

        {/* SECTION 2: TOOL ICONS PARABOLIC ACCUMULATION (V2) */}
        <div
          ref={targetRef2}
          className={cn(
            "relative box-border flex flex-col items-center justify-center gap-8 overflow-hidden p-[2vw]",
            mode === "interactive" ? "min-h-[400px] py-16 border-t border-slate-800/60" : "h-[210vh] -mt-[100vh]",
            isDark ? "bg-[#0b0f19]" : "bg-[#f5f4f3]"
          )}
        >
          <p
            className={cn(
              "flex items-center justify-center gap-3 text-xl sm:text-2xl font-bold tracking-tight select-none",
              isDark ? "text-slate-200" : "text-black"
            )}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Bracket className={cn("h-10 sm:h-12", isDark ? "text-emerald-400" : "text-black")} />
            <span className="font-semibold uppercase tracking-wider text-xs sm:text-base">
              {subhead}
            </span>
            <Bracket className={cn("h-10 sm:h-12 scale-x-[-1]", isDark ? "text-emerald-400" : "text-black")} />
          </p>

          <div className="w-full max-w-5xl text-center flex flex-wrap items-center justify-center gap-2">
            {activeIcons.map((char, index) => (
              <CharacterV2
                key={index}
                char={char}
                index={index}
                centerIndex={iconCenterIndex}
                scrollYProgress={activeProgress2}
                theme={theme}
              />
            ))}
          </div>
        </div>

        {/* SECTION 3: 3D ROTATION & INVERSE FLY-IN (V3) */}
        <div
          ref={targetRef3}
          className={cn(
            "relative box-border flex flex-col items-center justify-center gap-8 overflow-hidden p-[2vw]",
            mode === "interactive" ? "min-h-[400px] py-16 border-t border-slate-800/60" : "h-[210vh] -mt-[95vh]",
            isDark ? "bg-[#070a12]" : "bg-[#f5f4f3]"
          )}
        >
          <p
            className={cn(
              "flex items-center justify-center gap-3 text-xl sm:text-2xl font-bold tracking-tight select-none",
              isDark ? "text-slate-200" : "text-black"
            )}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Bracket className={cn("h-10 sm:h-12", isDark ? "text-sky-400" : "text-black")} />
            <span className="font-semibold uppercase tracking-wider text-xs sm:text-base">
              calamity-proof production engineering
            </span>
            <Bracket className={cn("h-10 sm:h-12 scale-x-[-1]", isDark ? "text-sky-400" : "text-black")} />
          </p>

          <div
            className="w-full max-w-5xl text-center flex flex-wrap items-center justify-center gap-3"
            style={{
              perspective: "700px",
            }}
          >
            {activeIcons.map((char, index) => (
              <CharacterV3
                key={index}
                char={char}
                index={index}
                centerIndex={iconCenterIndex}
                scrollYProgress={activeProgress3}
                theme={theme}
              />
            ))}
          </div>

          <div className="mt-12 text-center text-xs font-mono text-slate-500 max-w-md">
            <span>Precision 3D kinetic animation driven by scroll position.</span>
            <div className="mt-2 text-[10px] text-slate-600">
              Skiper UI ScrollAnimation_002 · Framer Motion + Lenis Smooth Engine
            </div>
          </div>
        </div>

      </main>
    </ReactLenis>
  );
};

export { CharacterV1, CharacterV2, CharacterV3, Skiper31 };
export default Skiper31;

export const Bracket = ({ className }: { className: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 27 78"
      className={className}
    >
      <path
        fill="currentColor"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      />
    </svg>
  );
};
