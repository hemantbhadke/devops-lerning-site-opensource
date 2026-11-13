"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ReactLenis from "lenis/react";
import { ChevronRight, Sparkles, Volume2, VolumeX, Menu, X, ArrowRight, Layers, Smartphone, Monitor } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { cn } from "../../lib/utils";

// Register GSAP plugins safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ========================================================================= */
/* 1. SKIPER 39: CROWD CANVAS WALKING SIMULATION                             */
/* ========================================================================= */

interface CrowdCanvasProps {
  src?: string;
  rows?: number;
  cols?: number;
  className?: string;
}

// Procedural fallback spritesheet generator so it never fails even without external assets
function generatePeepsSpritesheet(rows = 15, cols = 7): string {
  if (typeof document === "undefined") return "";
  try {
    const canvas = document.createElement("canvas");
    canvas.width = rows * 60;
    canvas.height = cols * 100;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    const colors = ["#10b981", "#38bdf8", "#f59e0b", "#ec4899", "#a855f7", "#34d399", "#f1f5f9"];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = r * 60 + 30;
        const y = c * 100 + 40;
        const color = colors[(r + c) % colors.length];
        ctx.fillStyle = color;

        // Head
        ctx.beginPath();
        ctx.arc(x, y - 16, 9, 0, Math.PI * 2);
        ctx.fill();

        // Torso
        ctx.beginPath();
        ctx.rect(x - 8, y - 4, 16, 26);
        ctx.fill();

        // Legs with animated stride phases
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        const phase = ((r % 4) - 1.5) * 5;
        ctx.beginPath();
        ctx.moveTo(x - 4, y + 22);
        ctx.lineTo(x - 4 - phase, y + 46);
        ctx.moveTo(x + 4, y + 22);
        ctx.lineTo(x + 4 + phase, y + 46);
        ctx.stroke();
      }
    }
    return canvas.toDataURL("image/png");
  } catch {
    return "";
  }
}

const CrowdCanvas = ({ src, rows = 15, cols = 7, className }: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resolvedSrc = src || generatePeepsSpritesheet(rows, cols);

    const config = {
      src: resolvedSrc,
      rows,
      cols,
    };

    // UTILS
    const randomRange = (min: number, max: number) => min + Math.random() * (max - min);
    const randomIndex = (array: any[]) => (randomRange(0, array.length) | 0);
    const removeFromArray = (array: any[], i: number) => array.splice(i, 1)[0];
    const removeItemFromArray = (array: any[], item: any) => removeFromArray(array, array.indexOf(item));
    const removeRandomFromArray = (array: any[]) => removeFromArray(array, randomIndex(array));
    const getRandomFromArray = (array: any[]) => array[randomIndex(array) | 0];

    // TWEEN FACTORIES
    const resetPeep = ({ stage, peep }: { stage: any; peep: any }) => {
      const direction = Math.random() > 0.5 ? 1 : -1;
      const offsetY = 100 - 250 * gsap.parseEase("power2.in")(Math.random());
      const startY = stage.height - peep.height + offsetY;
      let startX: number;
      let endX: number;

      if (direction === 1) {
        startX = -peep.width;
        endX = stage.width;
        peep.scaleX = 1;
      } else {
        startX = stage.width + peep.width;
        endX = 0;
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;

      return {
        startX,
        startY,
        endX,
      };
    };

    const normalWalk = ({ peep, props }: { peep: any; props: any }) => {
      const { startY, endX } = props;
      const xDuration = 10;
      const yDuration = 0.25;

      const tl = gsap.timeline();
      tl.timeScale(randomRange(0.5, 1.5));
      tl.to(
        peep,
        {
          duration: xDuration,
          x: endX,
          ease: "none",
        },
        0,
      );
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: xDuration / yDuration,
          yoyo: true,
          y: startY - 10,
        },
        0,
      );

      return tl;
    };

    const walks = [normalWalk];

    type Peep = {
      image: HTMLImageElement;
      rect: number[];
      width: number;
      height: number;
      drawArgs: any[];
      x: number;
      y: number;
      anchorY: number;
      scaleX: number;
      walk: any;
      setRect: (rect: number[]) => void;
      render: (ctx: CanvasRenderingContext2D) => void;
    };

    const createPeep = ({ image, rect }: { image: HTMLImageElement; rect: number[] }): Peep => {
      const peep: Peep = {
        image,
        rect: [],
        width: 0,
        height: 0,
        drawArgs: [],
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        walk: null,
        setRect: (r: number[]) => {
          peep.rect = r;
          peep.width = r[2];
          peep.height = r[3];
          peep.drawArgs = [peep.image, ...r, 0, 0, peep.width, peep.height];
        },
        render: (context: CanvasRenderingContext2D) => {
          context.save();
          context.translate(peep.x, peep.y);
          context.scale(peep.scaleX, 1);
          context.drawImage(
            peep.image,
            peep.rect[0],
            peep.rect[1],
            peep.rect[2],
            peep.rect[3],
            0,
            0,
            peep.width,
            peep.height,
          );
          context.restore();
        },
      };

      peep.setRect(rect);
      return peep;
    };

    const img = document.createElement("img");
    const stage = {
      width: 0,
      height: 0,
    };

    const allPeeps: Peep[] = [];
    const availablePeeps: Peep[] = [];
    const crowd: Peep[] = [];

    const createPeeps = () => {
      const { rows: rCount, cols: cCount } = config;
      const width = img.naturalWidth || 900;
      const height = img.naturalHeight || 700;
      const total = rCount * cCount;
      const rectWidth = width / rCount;
      const rectHeight = height / cCount;

      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep({
            image: img,
            rect: [
              (i % rCount) * rectWidth,
              ((i / rCount) | 0) * rectHeight,
              rectWidth,
              rectHeight,
            ],
          }),
        );
      }
    };

    const addPeepToCrowd = () => {
      const peep = removeRandomFromArray(availablePeeps);
      const walk = getRandomFromArray(walks)({
        peep,
        props: resetPeep({
          peep,
          stage,
        }),
      }).eventCallback("onComplete", () => {
        removePeepFromCrowd(peep);
        addPeepToCrowd();
      });

      peep.walk = walk;
      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);
      return peep;
    };

    const initCrowd = () => {
      while (availablePeeps.length) {
        addPeepToCrowd().walk.progress(Math.random());
      }
    };

    const removePeepFromCrowd = (peep: Peep) => {
      removeItemFromArray(crowd, peep);
      availablePeeps.push(peep);
    };

    const render = () => {
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      const dpr = window.devicePixelRatio || 1;
      ctx.scale(dpr, dpr);

      crowd.forEach((peep) => {
        peep.render(ctx);
      });

      ctx.restore();
    };

    const resize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      stage.width = canvas.clientWidth;
      stage.height = canvas.clientHeight;
      canvas.width = stage.width * dpr;
      canvas.height = stage.height * dpr;

      crowd.forEach((peep) => {
        if (peep.walk) peep.walk.kill();
      });

      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);

      initCrowd();
    };

    const init = () => {
      createPeeps();
      resize();
      gsap.ticker.add(render);
    };

    img.onload = init;
    img.onerror = () => {
      // Fallback to procedurally drawn spritesheet if image fails to load
      img.src = generatePeepsSpritesheet(rows, cols);
    };
    img.src = config.src;

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      gsap.ticker.remove(render);
      crowd.forEach((peep) => {
        if (peep.walk) peep.walk.kill();
      });
    };
  }, [src, rows, cols]);

  return (
    <canvas ref={canvasRef} className={cn("absolute bottom-0 h-[80vh] w-full pointer-events-none", className)} />
  );
};

const Skiper39 = () => {
  return (
    <div className="relative h-screen w-full bg-[#070a12] text-white overflow-hidden flex flex-col justify-between">
      <div className="pt-16 grid content-start justify-items-center gap-4 text-center z-10">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          <Sparkles size={12} />
          <span>GSAP CANVAS ENGINE // SKIPER-39</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-display">
          Active DevSecOps Learner Crowd
        </h2>
        <span className="relative max-w-[20ch] text-xs uppercase font-mono tracking-widest text-slate-400">
          Continuous Walk Simulation
        </span>
      </div>

      <div className="relative w-full h-[70vh]">
        <CrowdCanvas rows={15} cols={7} />
      </div>

      <div className="p-6 text-center text-xs font-mono text-slate-500 border-t border-slate-800/40 z-10 bg-[#070a12]/80 backdrop-blur-md">
        Procedural HTML5 Canvas Loop + GSAP Timeline Stagger
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 2. SKIPER 87: FADE SCROLL AREA                                            */
/* ========================================================================= */

const Skiper87 = () => {
  return (
    <div className="bg-[#070a12] text-white flex min-h-[500px] w-full flex-col items-center justify-center gap-8 p-6 rounded-2xl border border-slate-800">
      <div className="grid content-start justify-items-center gap-3 text-center">
        <span className="text-xs uppercase font-mono text-emerald-400 tracking-wider">
          SKIPER-87 // GRADIENT FADE SCROLL AREA
        </span>
        <h3 className="text-xl font-bold font-display">See the fade effect while scrolling</h3>
      </div>
      <div className="rounded-2xl border border-slate-700/60 bg-[#0d1322] shadow-2xl p-2">
        <ScrollArea className="w-80 h-72 rounded-xl">
          <div className="space-y-2 p-2">
            {[
              "001 · Linux Kernel Boot & Systemd",
              "002 · POSIX File Permissions & Inodes",
              "003 · TCP/IP Handshake & Socket States",
              "004 · Netfilter Packet Routing & IPTables",
              "005 · Docker Storage Drivers & Overlay2",
              "006 · Multi-Stage Production Containers",
              "007 · Kubernetes Pod Lifecycle & CNI",
              "008 · Etcd Raft Distributed Consensus",
              "009 · Terraform Remote State Locking",
              "010 · Ansible Push Orchestration",
              "011 · Istio Envoy Service Mesh",
              "012 · OpenTelemetry Distributed Tracing",
            ].map((item, index) => (
              <div
                key={index}
                className="text-slate-300 hover:text-white hover:bg-emerald-500/10 bg-white/5 flex h-11 w-full items-center justify-between rounded-lg px-4 font-mono text-xs border border-white/5 transition"
              >
                <span>{item}</span>
                <div className="bg-emerald-400/20 h-1.5 w-1.5 rounded-full" />
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 3. SKIPER 99: INTERACTIVE ANIMATED MICRO-ICONS                            */
/* ========================================================================= */

const ArrowIcon = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "group flex size-full cursor-pointer items-center justify-center p-4",
        className,
      )}
    >
      <div className="relative flex items-center justify-center text-emerald-400">
        <ChevronRight className="transition-all duration-300 ease-out group-hover:translate-x-1.5" size={28} />
        <div className="absolute right-[12px] h-[2.5px] w-4 origin-right scale-x-0 rounded-full bg-emerald-400 transition-all duration-300 ease-out group-hover:scale-x-100" />
      </div>
    </div>
  );
};

const MenuIcon = ({ className }: { className?: string }) => {
  const [toggle, setToggle] = useState(false);

  return (
    <div
      onClick={() => setToggle((x) => !x)}
      className={cn(
        "group flex size-full cursor-pointer items-center justify-center p-4",
        className,
      )}
    >
      <div className="relative grid size-6 cursor-pointer items-center justify-center text-sky-400">
        <motion.div
          animate={{ y: toggle ? 0 : -6, rotate: toggle ? 45 : 0 }}
          className="absolute h-0.5 w-6 rounded-full bg-current"
        />
        <motion.div
          animate={{ opacity: toggle ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className="absolute h-0.5 w-6 rounded-full bg-current"
        />
        <motion.div
          animate={{ y: toggle ? 0 : 6, rotate: toggle ? -45 : 0 }}
          className="absolute h-0.5 w-6 rounded-full bg-current"
        />
      </div>
    </div>
  );
};

const VolumeIcon = ({ className }: { className?: string }) => {
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div
      onClick={() => setIsMuted((x) => !x)}
      className={cn(
        "group flex size-full cursor-pointer items-center justify-center p-4",
        className,
      )}
    >
      <motion.div
        initial={false}
        className="relative flex size-7 items-center justify-center text-amber-400"
        animate={{
          rotate: isMuted ? [0, -15, 5, -2, 0] : "none",
        }}
      >
        {isMuted ? <VolumeX size={26} /> : <Volume2 size={26} />}
      </motion.div>
    </div>
  );
};

const Skiper99 = () => {
  return (
    <div className="bg-[#070a12] text-white flex min-h-[460px] w-full flex-col items-center justify-center p-8 rounded-2xl border border-slate-800">
      <div className="grid content-start justify-items-center gap-3 text-center">
        <span className="text-xs uppercase font-mono text-sky-400 tracking-wider">
          SKIPER-99 // MICRO-INTERACTION LAB
        </span>
        <h3 className="text-2xl font-bold font-display">Interactive Animated Morph Icons</h3>
        <p className="text-xs text-slate-400 font-mono">Hover and click each trigger to test keyframe state animations</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
        <div className="flex flex-col items-center gap-3">
          <div className="size-24 bg-[#0d1322] border border-emerald-500/30 rounded-3xl shadow-xl hover:border-emerald-400 transition flex items-center justify-center">
            <ArrowIcon />
          </div>
          <span className="text-[11px] font-mono text-slate-400">Hover Arrow</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="size-24 bg-[#0d1322] border border-sky-500/30 rounded-3xl shadow-xl hover:border-sky-400 transition flex items-center justify-center">
            <MenuIcon />
          </div>
          <span className="text-[11px] font-mono text-slate-400">Morph Hamburger</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="size-24 bg-[#0d1322] border border-amber-500/30 rounded-3xl shadow-xl hover:border-amber-400 transition flex items-center justify-center">
            <VolumeIcon />
          </div>
          <span className="text-[11px] font-mono text-slate-400">Toggle Mute</span>
        </div>
      </div>
    </div>
  );
};

/* ========================================================================= */
/* 4. SKIPER 16: STICKY CARD STACK (FRAMER MOTION + LENIS)                   */
/* ========================================================================= */

const SAMPLE_PROJECTS = [
  {
    title: "Cluster Auto-Scaler Engine",
    desc: "Autonomous Kubernetes HPA & Karpenter resource provisioning with AWS Spot instance fallback.",
    tag: "KUBERNETES · AWS",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    border: "border-emerald-500/40",
  },
  {
    title: "GitOps Zero-Downtime Pipeline",
    desc: "Declarative multi-cluster deployment pipeline using ArgoCD, Sealed Secrets, and Helm OCI registries.",
    tag: "ARGOCD · GITOPS",
    gradient: "from-sky-500/20 via-cyan-500/10 to-transparent",
    border: "border-sky-500/40",
  },
  {
    title: "Distributed Observability Mesh",
    desc: "End-to-end trace correlation with OpenTelemetry Collector, Prometheus metrics, and Jaeger spans.",
    tag: "OTEL · PROMETHEUS",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    border: "border-amber-500/40",
  },
  {
    title: "Immutable Terraform Landing Zone",
    desc: "Multi-region hub-and-spoke VNet topology, automated state locking with DynamoDB, and Vault secrets.",
    tag: "TERRAFORM · VAULT",
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent",
    border: "border-purple-500/40",
  },
  {
    title: "Autonomous SRE Outage Runbook",
    desc: "Self-healing incident response agent that detects P1 memory leaks and isolates degraded replicas.",
    tag: "SRE · EBPF",
    gradient: "from-rose-500/20 via-red-500/10 to-transparent",
    border: "border-rose-500/40",
  },
];

const StickyCard_001 = ({
  i,
  title,
  desc,
  tag,
  gradient,
  border,
  progress,
  range,
  targetScale,
}: {
  i: number;
  title: string;
  desc: string;
  tag: string;
  gradient: string;
  border: string;
  progress: any;
  range: [number, number];
  targetScale: number;
}) => {
  const container = useRef<HTMLDivElement>(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="sticky top-0 flex items-center justify-center w-full px-4">
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25 + 220}px)`,
        }}
        className={cn(
          "relative flex h-[280px] w-full max-w-2xl origin-top flex-col justify-between overflow-hidden rounded-3xl p-8 backdrop-blur-xl border shadow-2xl bg-gradient-to-br bg-[#0d1322]",
          gradient,
          border,
        )}
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs font-bold tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              {tag}
            </span>
            <span className="font-mono text-xs text-slate-500">STAGE 0{i + 1}</span>
          </div>
          <h4 className="text-2xl font-bold font-display text-white mb-2">{title}</h4>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{desc}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-slate-400">
          <span>Ver.Ka Production Standard</span>
          <span className="text-emerald-400">Verified ✓</span>
        </div>
      </motion.div>
    </div>
  );
};

const Skiper16 = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
      <main
        ref={container}
        className="relative flex w-full flex-col items-center justify-center pb-[80vh] pt-[20vh] bg-[#070a12] text-white"
      >
        <div className="sticky top-12 z-20 grid content-start justify-items-center gap-3 text-center mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 text-sky-400 border border-sky-500/30">
            <Layers size={13} />
            <span>FRAMER MOTION + LENIS // SKIPER-16</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
            Interactive Stacking Project Cards
          </h2>
          <span className="text-xs uppercase font-mono tracking-widest text-slate-400">
            Scroll down to cascade card architecture
          </span>
        </div>

        <div className="w-full flex flex-col items-center">
          {SAMPLE_PROJECTS.map((project, i) => {
            const targetScale = Math.max(0.65, 1 - (SAMPLE_PROJECTS.length - i - 1) * 0.08);
            return (
              <StickyCard_001
                key={`p_${i}`}
                i={i}
                {...project}
                progress={scrollYProgress}
                range={[i * 0.2, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </main>
    </ReactLenis>
  );
};

/* ========================================================================= */
/* 5. SKIPER 17: GSAP SCROLLTRIGGER STICKY CARD STACK                        */
/* ========================================================================= */

interface CardData {
  id: number | string;
  title: string;
  subtitle: string;
  tag: string;
  accent: string;
}

const DEFAULT_GSAP_CARDS: CardData[] = [
  { id: 1, title: "Linux Kernel Subsystems", subtitle: "eBPF tracing, cgroups v2, and VFS inode caches", tag: "KERNEL INTERNALS", accent: "#10b981" },
  { id: 2, title: "Overlay2 CoW Engine", subtitle: "Layer caching, rootfs mounts, and runc namespaces", tag: "CONTAINER RUNTIMES", accent: "#38bdf8" },
  { id: 3, title: "Kubernetes Control Plane", subtitle: "Etcd Raft consensus, API mutations, and CNI routing", tag: "ORCHESTRATION", accent: "#f59e0b" },
  { id: 4, title: "Declarative GitOps Delivery", subtitle: "Continuous sync, automated rollbacks, and policy gates", tag: "CONTINUOUS DELIVERY", accent: "#a855f7" },
  { id: 5, title: "Autonomous SRE Operations", subtitle: "SLO budgets, chaos engineering, and zero-downtime recovery", tag: "RELIABILITY ENGINEERING", accent: "#f43f5e" },
];

const StickyCard002 = ({ cards = DEFAULT_GSAP_CARDS }: { cards?: CardData[] }) => {
  const container = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const cardElements = cardRefs.current;
      const totalCards = cardElements.length;

      if (!cardElements[0]) return;

      gsap.set(cardElements[0], { y: "0%", scale: 1, rotation: 0 });

      for (let i = 1; i < totalCards; i++) {
        if (!cardElements[i]) continue;
        gsap.set(cardElements[i], { y: "100%", scale: 1, rotation: 0 });
      }

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: `+=${window.innerHeight * (totalCards - 1)}`,
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
        },
      });

      for (let i = 0; i < totalCards - 1; i++) {
        const currentCard = cardElements[i];
        const nextCard = cardElements[i + 1];
        const position = i;
        if (!currentCard || !nextCard) continue;

        scrollTimeline.to(
          currentCard,
          {
            scale: 0.8,
            rotation: 4,
            duration: 1,
            ease: "none",
          },
          position,
        );

        scrollTimeline.to(
          nextCard,
          {
            y: "0%",
            duration: 1,
            ease: "none",
          },
          position,
        );
      }

      return () => {
        scrollTimeline.kill();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: container },
  );

  return (
    <div className="relative h-screen w-full bg-[#070a12] text-white flex flex-col items-center justify-center overflow-hidden" ref={container}>
      <div className="absolute top-12 z-20 text-center">
        <span className="text-xs uppercase font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
          GSAP SCROLLTRIGGER PINNED ENGINE // SKIPER-17
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold font-display mt-2">Scroll To Cycle Pinned Architecture</h3>
      </div>

      <div className="relative h-[400px] w-full max-w-xl overflow-hidden rounded-3xl border border-slate-700/60 bg-[#0d1322] shadow-2xl">
        {cards.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute inset-0 flex flex-col justify-between p-8 bg-[#0d1322] border border-slate-700/80 rounded-3xl shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold" style={{ color: card.accent }}>
                  {card.tag}
                </span>
                <span className="font-mono text-xs text-slate-500">STAGE 0{i + 1}</span>
              </div>
              <h4 className="text-2xl font-bold font-display text-white mb-2">{card.title}</h4>
              <p className="text-sm text-slate-300 font-sans">{card.subtitle}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 font-mono text-xs text-slate-400">
              <span>GSAP Scrub Progress</span>
              <span style={{ color: card.accent }}>Active Stage →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skiper17 = () => {
  return (
    <ReactLenis root>
      <div className="h-full w-full">
        <StickyCard002 />
      </div>
    </ReactLenis>
  );
};

/* ========================================================================= */
/* 6. SKIPER 19: DYNAMIC SVG PATH SCROLL TRACER                              */
/* ========================================================================= */

const LinePath = ({
  className,
  scrollYProgress,
}: {
  className: string;
  scrollYProgress: any;
}) => {
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <svg
      width="1278"
      height="2319"
      viewBox="0 0 1278 2319"
      fill="none"
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <motion.path
        d="M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655C947.587 755.413 1197.56 941.828 936.039 1140.66C745.771 1285.32 321.926 950.737 134.536 1202.19C-6.68295 1391.68 -53.4837 1655.38 131.935 1760.5C478.381 1956.91 1124.19 1515 1201.28 1997.83C1273.66 2451.23 100.805 1864.7 303.794 2668.89"
        stroke="#10b981"
        strokeWidth="16"
        strokeLinecap="round"
        style={{
          pathLength,
          strokeDashoffset: useTransform(pathLength, (value: number) => 1 - value),
        }}
      />
    </svg>
  );
};

const Skiper19 = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
  });

  return (
    <section
      ref={ref}
      className="mx-auto flex h-[300vh] w-full flex-col items-center overflow-hidden bg-[#070a12] px-4 text-white relative"
    >
      <div className="mt-28 relative flex w-fit flex-col items-center justify-center gap-5 text-center z-10">
        <span className="text-xs uppercase font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
          SKIPER-19 // PROGRESS SVG TRACER
        </span>
        <h2 className="font-display relative z-10 text-5xl md:text-7xl font-extrabold tracking-tight">
          The Stroke That Traces <br /> Scroll Trajectory
        </h2>
        <p className="font-mono text-xs text-slate-400 max-w-xl">
          Scroll down to see the dynamic SVG pathLength interpolate with framer-motion useTransform
        </p>

        <LinePath className="absolute -right-[30%] top-0 z-0 opacity-70 pointer-events-none" scrollYProgress={scrollYProgress} />
      </div>

      <div className="rounded-3xl w-full max-w-4xl translate-y-[150vh] bg-[#0d1322] border border-slate-700/60 p-10 text-white shadow-2xl z-10">
        <h3 className="text-center text-4xl sm:text-6xl font-extrabold font-display text-emerald-400 tracking-tight">
          DEVSECOPS PIPELINE REACHED
        </h3>
        <p className="mt-4 text-center font-mono text-xs text-slate-400">
          Continuous Integration · Static Analysis · Dynamic Scanning · Automated Deployment
        </p>
      </div>
    </section>
  );
};

/* ========================================================================= */
/* 7. SKIPER 28: 3D PERSPECTIVE TEXT SCROLL                                  */
/* ========================================================================= */

const Skiper28 = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const yMotionValue = useTransform(scrollYProgress, [0, 1], [400, 0]);
  const transform = useMotionTemplate`rotateX(30deg) translateY(${yMotionValue}px) translateZ(10px)`;

  return (
    <ReactLenis root>
      <div ref={targetRef} className="relative z-0 h-[260vh] w-full bg-[#070a12] text-white">
        <div className="absolute left-1/2 top-[8%] grid -translate-x-1/2 content-start justify-items-center gap-4 text-center z-10">
          <span className="text-xs uppercase font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            SKIPER-28 // 3D PERSPECTIVE ROLL
          </span>
          <h3 className="text-2xl font-bold font-display">Scroll down to rotate perspective matrix</h3>
        </div>

        <div
          className="sticky top-20 mx-auto flex items-center justify-center bg-transparent py-20"
          style={{
            transformStyle: "preserve-3d",
            perspective: "260px",
          }}
        >
          <motion.div
            style={{
              transformStyle: "preserve-3d",
              transform,
            }}
            className="w-full max-w-4xl text-center text-3xl sm:text-5xl font-extrabold tracking-tight text-amber-400 uppercase font-display leading-snug px-4"
          >
            IMMUTABLE INFRASTRUCTURE // ZERO-TRUST ARCHITECTURE // EBPF TELEMETRY // CALAMITY-PROOF SRE // HIGH AVAILABILITY MULTI-REGION KUBERNETES // CONTINUOUS GITOPS DELIVERY
            <div className="absolute bottom-0 left-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-[#070a12]" />
          </motion.div>
        </div>
      </div>
    </ReactLenis>
  );
};

/* ========================================================================= */
/* MASTER GALLERY CONTAINER: ALL SKIPER COMPONENTS UNIFIED                   */
/* ========================================================================= */

type SkiperGalleryProps = {
  onBackToApp?: () => void;
};

// Inline importer for Skiper31 inside the gallery
import Skiper31 from "./Skiper31";
import {
  Skiper58,
  TextRoll,
  Skiper40,
  Link000,
  Link001,
  Link002,
  Link003,
  Link004,
  Link005,
  Skiper37,
  AnimatedNumber_001,
  AnimatedNumber_002,
  AnimatedNumber_003,
  AnimatedNumber_004,
  Skiper25,
  MusicToggleButton,
  Skiper4,
  ThemeToggleButton1,
  ThemeToggleButton2,
  ThemeToggleButton3,
  ThemeToggleButton4,
  ThemeToggleButton5,
  Skiper102,
  Skiper3,
} from "./SkiperComponentsBatch3";
import {
  Skiper65,
  BreakpointIndicator,
  useLoop,
  Skiper62,
  SkiperDebugPanel,
  DebugPanel,
  Skiper67,
  VideoPlayer,
  Skiper66,
  ClipDiv,
  SvgMask,
  Skiper64,
  SkiperGooeyFilterProvider,
  Skiper61,
  SimpleMouseFollow,
  SpringMouseFollow,
} from "./SkiperComponentsBatch4";

const DynamicSkiper31 = Skiper31;

const ALL_COMPONENTS = [
  { id: "skiper31", category: "typography", num: "31", name: "Kinetic Tech Stack Dock", desc: "Parabolic tech stack convergence & 3D kinetic typography with Lenis momentum." },
  { id: "skiper58", category: "typography", num: "58", name: "3D Kinetic Text Roll", desc: "3D character matrix roll on hover with center-calculated stagger delay." },
  { id: "skiper28", category: "typography", num: "28", name: "3D Perspective Text Roll", desc: "Perspective matrix roll projecting typography through 3D Z-plane depth." },
  { id: "skiper62", category: "typography", num: "62", name: "useLoop Autonomous Ticker", desc: "Decoupled ticker hook with popLayout exit animations for live status feeds." },

  { id: "skiper16", category: "cards", num: "16", name: "Framer Stacking Cards", desc: "Scale-down card accumulation with smooth spring parallax depth." },
  { id: "skiper17", category: "cards", num: "17", name: "GSAP Pinned Architecture Stack", desc: "ScrollTrigger pinned card deck with precision coordinate snapping." },
  { id: "skiper19", category: "cards", num: "19", name: "Dynamic SVG Path Tracer", desc: "Continuous SVG stroke drawing synchronized to scroll displacement." },
  { id: "skiper87", category: "cards", num: "87", name: "Gradient Fade ScrollArea", desc: "Radix UI scroll area with top and bottom edge gradient masks." },

  { id: "skiper4", category: "controls", num: "04", name: "5 Morphing Theme Toggles", desc: "Solar, lunar, filament, and eclipse theme toggle animations with draggable dock." },
  { id: "skiper25", category: "controls", num: "25", name: "Web Audio Waveform Synthesizer", desc: "Dynamic spring equalizer bars with procedural native AudioContext sine drone." },
  { id: "skiper3", category: "controls", num: "03", name: "Dynamic Pill Player", desc: "Expanding morphing capsule with fluid bounce spring physics." },
  { id: "skiper99", category: "controls", num: "99", name: "Animated Micro-Icons", desc: "Stateful micro-interactions: arrow bounce, hamburger morph, and volume mute." },
  { id: "skiper40", category: "controls", num: "40", name: "Cursor-Style Hover Links", desc: "Six distinct kinetic link underline and difference-blend hover transformations." },
  { id: "skiper102", category: "controls", num: "102", name: "Custom Arrow Radix Tooltip", desc: "Radix UI tooltip with custom SVG border arrow geometry." },
  { id: "skiper65", category: "controls", num: "65", name: "Responsive Breakpoint Tag", desc: "Dynamic Tailwind CSS breakpoint detection badge." },

  { id: "skiper39", category: "fx", num: "39", name: "Crowd Canvas Simulation", desc: "GSAP canvas engine rendering procedural animated walking sprites." },
  { id: "skiper37", category: "fx", num: "37", name: "Number Flow Physics Suite", desc: "Spring counters, countdown timer, and viewport triggers via @number-flow." },
  { id: "skiper64", category: "fx", num: "64", name: "Liquid SVG Gooey Blobs", desc: "feGaussianBlur + feColorMatrix SVG fluid filter with draggable merging droplets." },
  { id: "skiper61", category: "fx", num: "61", name: "Linear vs. Spring Mouse Follow", desc: "Comparison of instant linear motion values against inertial spring mass." },
  { id: "skiper66", category: "fx", num: "66", name: "Geometric Vector ClipMask", desc: "SVG objectBoundingBox vector clipPath mask with smooth zoom scale." },
  { id: "skiper67", category: "fx", num: "67", name: "Spring Video Expansion Modal", desc: "Pointer-following play badge with spring inset clipPath fullscreen modal." },
  { id: "skiperDebug", category: "fx", num: "HUD", name: "Live Telemetry Debug HUD", desc: "Real-time reactive sensor display tracking pointer, clicks, and keys." },
] as const;

type ComponentId = (typeof ALL_COMPONENTS)[number]["id"];

export const SkiperGallery = ({ onBackToApp }: SkiperGalleryProps) => {
  const [activeCategory, setActiveCategory] = useState<"all" | "typography" | "cards" | "controls" | "fx">("all");
  const [activeComponentId, setActiveComponentId] = useState<ComponentId>("skiper31");

  const filteredComponents = useMemo(() => {
    if (activeCategory === "all") return ALL_COMPONENTS;
    return ALL_COMPONENTS.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeComp = useMemo(() => {
    return ALL_COMPONENTS.find((c) => c.id === activeComponentId) || ALL_COMPONENTS[0];
  }, [activeComponentId]);

  // Navigate next / prev
  const currentIndex = ALL_COMPONENTS.findIndex((c) => c.id === activeComponentId);
  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % ALL_COMPONENTS.length;
    setActiveComponentId(ALL_COMPONENTS[nextIdx].id);
  };
  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + ALL_COMPONENTS.length) % ALL_COMPONENTS.length;
    setActiveComponentId(ALL_COMPONENTS[prevIdx].id);
  };

  return (
    <div className="w-full bg-[#070a12] text-white min-h-screen pb-20">
      {/* STUDIO TOP HEADER */}
      <header className="sticky top-0 z-50 bg-[#0a0f1d]/95 backdrop-blur-2xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          {onBackToApp && (
            <button
              type="button"
              onClick={onBackToApp}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-black transition cursor-pointer"
            >
              ← Academy
            </button>
          )}
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              Skiper UI Motion Studio
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
              22 Modules
            </span>
          </div>
        </div>

        {/* CATEGORY SELECTOR PILLS */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs font-mono overflow-x-auto">
          {[
            { id: "all", label: "All (22)" },
            { id: "typography", label: "Typography (4)" },
            { id: "cards", label: "Cards & Scroll (4)" },
            { id: "controls", label: "UI Controls (7)" },
            { id: "fx", label: "Canvases & FX (7)" },
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id as any)}
                className={cn(
                  "px-3 py-1.5 rounded-lg transition font-medium cursor-pointer whitespace-nowrap",
                  isActive
                    ? "bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* QUICK SELECTOR DROPDOWN & PREV/NEXT */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
            title="Previous Component"
          >
            ←
          </button>

          <select
            value={activeComponentId}
            onChange={(e) => setActiveComponentId(e.target.value as ComponentId)}
            className="bg-slate-900 border border-slate-700 text-slate-200 text-xs font-mono rounded-xl px-3 py-1.5 outline-none cursor-pointer"
          >
            {ALL_COMPONENTS.map((comp) => (
              <option key={comp.id} value={comp.id}>
                {comp.num}. {comp.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleNext}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
            title="Next Component"
          >
            →
          </button>
        </div>
      </header>

      {/* MAIN STUDIO VIEWPORT */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {/* COMPONENT INFO BAR */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#0a0f1d] border border-slate-800/80 shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                MODULE #{activeComp.num}
              </span>
              <span className="text-xs font-mono text-slate-400 uppercase">
                {activeComp.category}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
              {activeComp.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans mt-0.5">
              {activeComp.desc}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 self-start sm:self-auto">
            <span className="text-emerald-400 font-bold">Interactive Sandbox</span>
          </div>
        </div>

        {/* ACTIVE STAGE CANVAS */}
        <div className="w-full rounded-3xl border border-slate-800/80 bg-[#070a12] shadow-2xl overflow-hidden min-h-[500px] flex flex-col justify-center">
          {activeComponentId === "skiper31" && <DynamicSkiper31 onBackToApp={onBackToApp} />}
          {activeComponentId === "skiper39" && <Skiper39 />}
          {activeComponentId === "skiper16" && <Skiper16 />}
          {activeComponentId === "skiper17" && <Skiper17 />}
          {activeComponentId === "skiper19" && <Skiper19 />}
          {activeComponentId === "skiper28" && <Skiper28 />}
          {activeComponentId === "skiper99" && <Skiper99 />}
          {activeComponentId === "skiper87" && <Skiper87 />}
          {activeComponentId === "skiper58" && <Skiper58 />}
          {activeComponentId === "skiper40" && <Skiper40 />}
          {activeComponentId === "skiper37" && <Skiper37 />}
          {activeComponentId === "skiper25" && <Skiper25 />}
          {activeComponentId === "skiper4" && <Skiper4 />}
          {activeComponentId === "skiper102" && <Skiper102 />}
          {activeComponentId === "skiper3" && <Skiper3 />}
          {activeComponentId === "skiper65" && <Skiper65 />}
          {activeComponentId === "skiper62" && <Skiper62 />}
          {activeComponentId === "skiperDebug" && <SkiperDebugPanel />}
          {activeComponentId === "skiper67" && <Skiper67 />}
          {activeComponentId === "skiper66" && <Skiper66 />}
          {activeComponentId === "skiper64" && <Skiper64 />}
          {activeComponentId === "skiper61" && <Skiper61 />}
        </div>

        {/* COMPONENT FAST-SELECTOR GRID */}
        <div className="mt-12 pt-8 border-t border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-mono font-bold text-slate-300 uppercase tracking-wider">
              {activeCategory.toUpperCase()} COLLECTION ({filteredComponents.length})
            </h3>
            <span className="text-xs font-mono text-slate-500">
              Click any module to load in active sandbox
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredComponents.map((c: (typeof ALL_COMPONENTS)[number]) => {
              const isSelected = c.id === activeComponentId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveComponentId(c.id as any)}
                  className={cn(
                    "p-3 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between h-24",
                    isSelected
                      ? "bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-500/10"
                      : "bg-[#0a0f1d] border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn("text-[10px] font-mono font-bold px-1.5 py-0.5 rounded", isSelected ? "bg-emerald-500 text-black" : "bg-slate-800 text-slate-400")}>
                      #{c.num}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">{c.category}</span>
                  </div>
                  <div className={cn("text-xs font-bold font-sans truncate mt-1", isSelected ? "text-emerald-400" : "text-slate-200")}>
                    {c.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export {
  CrowdCanvas,
  Skiper39,
  Skiper87,
  Skiper99,
  ArrowIcon,
  MenuIcon,
  VolumeIcon,
  Skiper16,
  StickyCard_001,
  Skiper17,
  StickyCard002,
  Skiper19,
  LinePath,
  Skiper28,
  Skiper58,
  TextRoll,
  Skiper40,
  Link000,
  Link001,
  Link002,
  Link003,
  Link004,
  Link005,
  Skiper37,
  AnimatedNumber_001,
  AnimatedNumber_002,
  AnimatedNumber_003,
  AnimatedNumber_004,
  Skiper25,
  MusicToggleButton,
  Skiper4,
  ThemeToggleButton1,
  ThemeToggleButton2,
  ThemeToggleButton3,
  ThemeToggleButton4,
  ThemeToggleButton5,
  Skiper102,
  Skiper3,
  Skiper65,
  BreakpointIndicator,
  useLoop,
  Skiper62,
  SkiperDebugPanel,
  DebugPanel,
  Skiper67,
  VideoPlayer,
  Skiper66,
  ClipDiv,
  SvgMask,
  Skiper64,
  SkiperGooeyFilterProvider,
  Skiper61,
  SimpleMouseFollow,
  SpringMouseFollow,
};
