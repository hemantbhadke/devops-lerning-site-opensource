"use client";

import React, { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Play, Plus, X, Monitor, Shield, Activity, Terminal } from "lucide-react";
import {
  MediaControlBar,
  MediaController,
  MediaMuteButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaTimeDisplay,
  MediaTimeRange,
  MediaVolumeRange,
} from "media-chrome/react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

/* ========================================================================= */
/* 1. SKIPER 65: RESPONSIVE BREAKPOINT INDICATOR                             */
/* ========================================================================= */

export const BreakpointIndicator: React.FC<{ className?: string; forceShow?: boolean }> = ({
  className,
  forceShow = true,
}) => {
  if (!forceShow && process.env.NODE_ENV === "production") return null;

  return (
    <div
      className={cn(
        "flex h-8 items-center justify-center rounded-full bg-slate-950/90 border border-emerald-500/40 px-3 font-mono text-xs font-bold text-emerald-400 shadow-xl backdrop-blur-md",
        className
      )}
    >
      <div className="block sm:hidden">xs &lt;640px</div>
      <div className="hidden sm:block md:hidden">sm &ge;640px</div>
      <div className="hidden md:block lg:hidden">md &ge;768px</div>
      <div className="hidden lg:block xl:hidden">lg &ge;1024px</div>
      <div className="hidden xl:block 2xl:hidden">xl &ge;1280px</div>
      <div className="hidden 2xl:block">2xl &ge;1536px</div>
    </div>
  );
};

export const Skiper65: React.FC = () => {
  return (
    <div className="w-full min-h-[400px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 65 // Responsive Breakpoint Indicator
        </span>
      </div>

      <div className="my-12 flex flex-col items-center gap-4 text-center max-w-md">
        <p className="text-sm text-slate-300 font-mono">
          Live Tailwind CSS Breakpoint Detector (resize your window or inspector to observe instant tier shifts):
        </p>
        <BreakpointIndicator />
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 2. SKIPER 62: USELOOP HOOK & TICKER CYCLE                                 */
/* ========================================================================= */

export const useLoop = (delay = 1200) => {
  const [key, setKey] = useState(0);

  const incrementKey = useCallback(() => {
    setKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const interval = setInterval(incrementKey, delay);
    return () => clearInterval(interval);
  }, [delay, incrementKey]);

  return { key };
};

export const Skiper62: React.FC = () => {
  const { key } = useLoop(1400);

  const items = useMemo(
    () => [
      "01. KUBERNETES_CLUSTER_PROVISIONED",
      "02. ARGO_CD_GITOPS_SYNC_HEALTHY",
      "03. ISTIO_MTLS_V1.3_ENFORCED",
      "04. TERRAFORM_STATE_LOCKED_S3",
      "05. PROMETHEUS_SCRAPE_99.98%_SLO",
      "06. TRIVY_CONTAINER_VULN_SCAN_ZERO_CVE",
      "07. EBPF_TETRAGON_ZERO_TRUST_AUDIT",
      "08. CANARY_RELEASE_10%_TRAFFIC_VERIFIED",
    ],
    []
  );

  const currentItem = useMemo(() => {
    return items[key % items.length];
  }, [items, key]);

  return (
    <div className="w-full min-h-[400px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative overflow-hidden">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 62 // useLoop Hook Ticker Cycle
        </span>
      </div>

      <div className="my-12 flex flex-col items-center justify-center h-24">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="px-6 py-3 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-emerald-400 font-mono text-base sm:text-xl font-bold tracking-tight shadow-xl"
          >
            {currentItem}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="text-xs text-slate-400 font-mono">Loops continuously with decoupled key ticker state & popLayout exit animations</p>
    </div>
  );
};

/* ========================================================================= */
/* 3. SKIPER 102 (DEBUG PANEL): LIVE REACTIVE TELEMETRY HUD                  */
/* ========================================================================= */

export const DebugPanel: React.FC<Record<string, unknown> & { className?: string }> = ({
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        "font-mono text-xs sm:text-sm text-emerald-400 bg-slate-950/90 border border-emerald-500/40 rounded-xl p-4 shadow-2xl backdrop-blur-md w-full max-w-md",
        className
      )}
    >
      <div className="text-slate-400 text-xs mb-2 pb-1 border-b border-slate-800 flex items-center justify-between">
        <span>// LIVE_TELEMETRY_HUD</span>
        <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
      </div>
      <div className="text-emerald-500 font-bold">{"{"}</div>
      {Object.entries(props).map(([key, value]) => (
        <div key={key} className="ml-4 my-1 flex items-center gap-2">
          <span className="text-sky-300 font-semibold">{key}:</span>{" "}
          <span className="text-slate-200">
            {value && typeof value === "object" && "get" in value ? (
              // Framer Motion motion value
              (value as { get: () => unknown }).get() as React.ReactNode
            ) : typeof value === "boolean" ? (
              value ? (
                <span className="text-emerald-400 font-bold">true</span>
              ) : (
                <span className="text-rose-400 font-bold">false</span>
              )
            ) : (
              String(value)
            )}
          </span>
          <span className="text-slate-500">;</span>
        </div>
      ))}
      <div className="text-emerald-500 font-bold">{"}"}</div>
    </div>
  );
};

export const SkiperDebugPanel: React.FC = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [count, setCount] = useState(0);
  const [keyPressed, setKeyPressed] = useState("None");
  const [isInside, setIsInside] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeyPressed(e.key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      onMouseMove={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: Math.round(e.clientX - bounds.left),
          y: Math.round(e.clientY - bounds.top),
        });
      }}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      onClick={() => setCount((prev) => prev + 1)}
      className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative select-none cursor-crosshair"
    >
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400/80 border border-sky-500/20 bg-sky-500/5 px-3 py-1 rounded-full">
          Skiper Debug HUD // Live Reactive Telemetry Inspector
        </span>
      </div>

      <div className="my-10 w-full flex flex-col items-center gap-4">
        <DebugPanel
          pointerActive={isInside}
          cursorX={coords.x}
          cursorY={coords.y}
          clickCount={count}
          lastKeyPressed={keyPressed}
          fpsTarget={60}
          engineStatus="ONLINE_NORMAL"
        />
        <p className="text-xs text-slate-400 font-mono text-center">
          Move your pointer inside this zone, click to increment count, or press keys on your keyboard.
        </p>
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 4. SKIPER 67: CINEMATIC VIDEO PLAYER WITH SPRING EXPAND POPOVER           */
/* ========================================================================= */

export type VideoPlayerProps = ComponentProps<typeof MediaController>;
export const VideoPlayer = ({ style, ...props }: VideoPlayerProps) => (
  <MediaController style={{ ...style }} {...props} />
);

export type VideoPlayerControlBarProps = ComponentProps<typeof MediaControlBar>;
export const VideoPlayerControlBar = (props: VideoPlayerControlBarProps) => (
  <MediaControlBar {...props} />
);

export type VideoPlayerTimeRangeProps = ComponentProps<typeof MediaTimeRange>;
export const VideoPlayerTimeRange = ({ className, ...props }: VideoPlayerTimeRangeProps) => (
  <MediaTimeRange
    className={cn("[--media-range-thumb-opacity:0] [--media-range-track-height:2px]", className)}
    {...props}
  />
);

export type VideoPlayerTimeDisplayProps = ComponentProps<typeof MediaTimeDisplay>;
export const VideoPlayerTimeDisplay = ({ className, ...props }: VideoPlayerTimeDisplayProps) => (
  <MediaTimeDisplay className={cn("p-2.5 font-mono text-xs", className)} {...props} />
);

export type VideoPlayerPlayButtonProps = ComponentProps<typeof MediaPlayButton>;
export const VideoPlayerPlayButton = ({ className, ...props }: VideoPlayerPlayButtonProps) => (
  <MediaPlayButton className={cn("cursor-pointer", className)} {...props} />
);

export type VideoPlayerMuteButtonProps = ComponentProps<typeof MediaMuteButton>;
export const VideoPlayerMuteButton = ({ className, ...props }: VideoPlayerMuteButtonProps) => (
  <MediaMuteButton className={cn("cursor-pointer", className)} {...props} />
);

export const Skiper67: React.FC = () => {
  const [showVideoPopOver, setShowVideoPopOver] = useState(false);
  const SPRING = { mass: 0.1, stiffness: 200, damping: 20 };

  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const opacity = useSpring(0, SPRING);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    opacity.set(1);
    const bounds = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - bounds.left);
    y.set(e.clientY - bounds.top);
  };

  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative overflow-hidden">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 67 // Cinematic Video Spring Hover & Expansion Popover
        </span>
      </div>

      <div className="my-10 flex flex-col items-center">
        <div
          onMouseMove={handlePointerMove}
          onMouseLeave={() => opacity.set(0)}
          onClick={() => setShowVideoPopOver(true)}
          className="relative size-64 sm:size-72 rounded-2xl overflow-hidden cursor-pointer border border-emerald-500/40 shadow-2xl group bg-slate-950"
        >
          {/* Spring Floating Hover Badge */}
          <motion.div
            style={{ x, y, opacity }}
            className="pointer-events-none absolute z-30 flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-mono font-bold text-slate-950 shadow-xl"
          >
            <Play size={12} fill="currentColor" /> Play Demo
          </motion.div>

          {/* Video / Animated preview background */}
          <video
            autoPlay
            muted
            playsInline
            loop
            className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
            <span className="text-xs font-mono font-bold text-slate-200">
              DevSecOps Architecture Walkthrough
            </span>
          </div>
        </div>
      </div>

      {/* Fullscreen Spring Popover Modal */}
      <AnimatePresence>
        {showVideoPopOver && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-black/85 backdrop-blur-xl"
              onClick={() => setShowVideoPopOver(false)}
            />

            <motion.div
              initial={{ clipPath: "inset(43% 43% 33% 43%)", opacity: 0, scale: 0.9 }}
              animate={{ clipPath: "inset(0 0 0 0)", opacity: 1, scale: 1 }}
              exit={{ clipPath: "inset(43% 43% 33% 43%)", opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-emerald-500/40 bg-black shadow-2xl z-10"
            >
              <button
                type="button"
                onClick={() => setShowVideoPopOver(false)}
                className="absolute right-3 top-3 z-30 p-2 rounded-full bg-slate-900/80 text-slate-200 hover:text-white border border-slate-700 hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>

              <VideoPlayer style={{ width: "100%", height: "100%" }}>
                <video
                  slot="media"
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                  autoPlay
                  controls={false}
                  className="w-full h-full object-cover"
                />
                <VideoPlayerControlBar className="absolute bottom-0 left-0 w-full px-4 py-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-center justify-between text-white">
                  <VideoPlayerPlayButton className="h-6 w-6 text-emerald-400" />
                  <VideoPlayerTimeDisplay />
                  <VideoPlayerTimeRange className="flex-1 mx-3" />
                  <VideoPlayerMuteButton className="h-6 w-6 text-slate-300" />
                </VideoPlayerControlBar>
              </VideoPlayer>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ========================================================================= */
/* 5. SKIPER 66: GEOMETRIC SVG VECTOR CLIPPATH MASK                          */
/* ========================================================================= */

export const SvgMask: React.FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1836 1053" className="absolute inset-0 size-full pointer-events-none">
      <clipPath id="customMask001" clipPathUnits="objectBoundingBox">
        <path
          fill="currentColor"
          d="M457.525 1.148c-20.789-3.198-193.979 1.16-283.854 2.496 11.104-.178 1.297-2.868-81.146-2.496-103.5.468-86 102.499-86 109.999s-7 524.5-6.5 547.5 10 59 6.5 99c-2.8 32-1.167 234.667 0 332.003.5 75 62.5 66.5 67 68.5s38.5 0 81.5 0 436 6 526 10.5 438.995-.5 505.495 0 330.01-12.5 417.51-12.5 230.99 2 270.99 0 40.5-16 51-31.5 12.5-61 12.5-105.5c0-44.503 7.01-274.504 7.01-348.004s-3.51-159.998-7.01-230.998 0-256.002 0-318.002 7.01-92.998-22.5-110.999c-18.79-11.471-81.99-9.999-133.49-9.999H853.525c-29 0-370 4-396 0Z"
          transform="scale(0.0005139987561, 0.0008543065594)"
        />
      </clipPath>
    </svg>
  );
};

export const ClipDiv: React.FC<{
  children?: React.ReactNode;
  imgSrc?: string;
  className?: string;
}> = ({
  children,
  imgSrc = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  className,
}) => {
  return (
    <>
      <SvgMask />
      <div
        style={{ clipPath: "url(#customMask001)" }}
        className={cn(
          "group relative flex aspect-video w-full max-w-2xl items-center justify-center overflow-hidden rounded-3xl shadow-2xl border border-emerald-500/20",
          className
        )}
      >
        <img
          src={imgSrc}
          alt="Server Cluster Matrix"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px] group-hover:bg-slate-950/20 transition-colors duration-500" />
        {children && <div className="absolute z-10">{children}</div>}
      </div>
    </>
  );
};

export const Skiper66: React.FC = () => {
  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 66 // Geometric Vector SVG ClipPath Mask
        </span>
      </div>

      <div className="my-10 w-full flex items-center justify-center">
        <ClipDiv>
          <div className="text-center p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-emerald-500/40">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white font-mono">
              Hover To Zoom Mask
            </h2>
            <p className="text-xs font-mono text-emerald-400 mt-1">
              Precision SVG objectBoundingBox Vector Clip
            </p>
          </div>
        </ClipDiv>
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 6. SKIPER 64: SVG GOOEY BLOB PHYSICS                                      */
/* ========================================================================= */

export const SkiperGooeyFilterProvider: React.FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0 w-0 h-0" version="1.1">
      <defs>
        <filter id="SkiperGooeyFilter">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
            result="SkiperGooeyFilter"
          />
          <feBlend in="SourceGraphic" in2="SkiperGooeyFilter" />
        </filter>
      </defs>
    </svg>
  );
};

export const Skiper64: React.FC = () => {
  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative select-none">
      <SkiperGooeyFilterProvider />
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 64 // Liquid SVG Gooey Physics Filter
        </span>
      </div>

      <div className="my-14 flex flex-col items-center justify-center relative">
        <ul
          className="flex items-center justify-center relative size-64"
          style={{ filter: "url(#SkiperGooeyFilter)" }}
        >
          {/* Main liquid droplet 1 */}
          <motion.li
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            className="absolute size-24 rounded-full bg-emerald-400 cursor-grab active:cursor-grabbing shadow-lg"
            animate={{
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Liquid droplet 2 */}
          <motion.li
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            className="absolute size-16 rounded-full bg-emerald-400 cursor-grab active:cursor-grabbing shadow-lg"
            initial={{ x: 50, y: -40 }}
          />

          {/* Liquid droplet 3 */}
          <motion.li
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            className="absolute size-14 rounded-full bg-emerald-400 cursor-grab active:cursor-grabbing shadow-lg"
            initial={{ x: -40, y: 50 }}
          />
        </ul>
      </div>
      <p className="text-xs text-slate-400 font-mono text-center">
        Drag each liquid blob near the others to watch them coalesce with liquid surface tension
      </p>
    </div>
  );
};

/* ========================================================================= */
/* 7. SKIPER 61: MOUSE FOLLOW (SIMPLE VS. SPRING PHYSICS)                    */
/* ========================================================================= */

const SPRING_CONFIG = {
  mass: 0.1,
  damping: 10,
  stiffness: 130,
};

export const SimpleMouseFollow: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - bounds.left);
    y.set(e.clientY - bounds.top);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={() => opacity.set(1)}
      onPointerLeave={() => opacity.set(0)}
      className="relative w-full max-w-sm h-64 rounded-2xl bg-slate-950 border border-slate-800 cursor-none overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner"
    >
      <span className="text-xs font-mono text-slate-500 pointer-events-none mb-2">
        Instant Linear Tracker
      </span>
      <motion.div
        style={{ x, y, opacity }}
        className="pointer-events-none absolute left-0 top-0 size-6 -ml-3 -mt-3 rounded-full bg-slate-200 shadow-md"
      />
      <p className="text-[11px] font-mono text-slate-400 pointer-events-none">Linear useMotionValue (Zero lag)</p>
    </div>
  );
};

export const SpringMouseFollow: React.FC = () => {
  const xSpring = useSpring(0, SPRING_CONFIG);
  const ySpring = useSpring(0, SPRING_CONFIG);
  const opacitySpring = useSpring(0, SPRING_CONFIG);
  const scaleSpring = useSpring(0, SPRING_CONFIG);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    xSpring.set(e.clientX - bounds.left);
    ySpring.set(e.clientY - bounds.top);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={() => {
        opacitySpring.set(1);
        scaleSpring.set(1);
      }}
      onPointerLeave={() => {
        opacitySpring.set(0);
        scaleSpring.set(0);
      }}
      className="relative w-full max-w-sm h-64 rounded-2xl bg-slate-950 border border-emerald-500/30 overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner"
    >
      <span className="text-xs font-mono text-emerald-400 pointer-events-none mb-2">
        Inertial Spring Tracker
      </span>
      <motion.div
        style={{
          x: xSpring,
          y: ySpring,
          opacity: opacitySpring,
          scale: scaleSpring,
        }}
        className="pointer-events-none absolute left-0 top-0 size-8 -ml-4 -mt-4 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/40"
      />
      <p className="text-[11px] font-mono text-slate-400 pointer-events-none">Spring Physics (Mass 0.1, Damping 10)</p>
    </div>
  );
};

export const Skiper61: React.FC = () => {
  return (
    <div className="w-full min-h-[460px] flex flex-col items-center justify-center p-8 bg-[#0a0f1d] border border-slate-800 rounded-2xl relative">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 rounded-full">
          Skiper 61 // Linear vs. Inertial Spring Mouse Follow
        </span>
      </div>

      <div className="my-10 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <SimpleMouseFollow />
        <SpringMouseFollow />
      </div>
      <p className="text-xs text-slate-400 font-mono text-center">
        Compare the snappiness of instant linear updates versus inertial spring momentum
      </p>
    </div>
  );
};
