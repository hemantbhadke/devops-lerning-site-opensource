import { useState } from "react";
import { Layers, Shield, Terminal, Zap, Server, Database, Globe, Network, Cpu, Activity, RefreshCw } from "lucide-react";

type CourseVisualArchitectureProps = {
  courseId: string;
  color: string;
};

export default function CourseVisualArchitecture({ courseId, color }: CourseVisualArchitectureProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  // Render course-specific interactive visual architecture diagrams
  const renderDiagram = () => {
    switch (courseId) {
      case "kubernetes":
        return (
          <div style={{ padding: "16px", background: "rgba(6, 182, 212, 0.03)", borderRadius: 12, border: "1px solid rgba(6, 182, 212, 0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Server size={15} color="#06b6d4" />
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#06b6d4", textTransform: "uppercase" }}>
                  Interactive Cluster Topology Architecture
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                Hover nodes for inspection
              </span>
            </div>

            {/* SVG Visual Cluster Graph */}
            <svg viewBox="0 0 900 240" style={{ width: "100%", height: "auto", overflow: "visible" }}>
              <defs>
                <linearGradient id="cpGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="workerGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#082f49" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Connecting Cables / Bus */}
              <path d="M 240 120 L 320 60 L 580 60" fill="none" stroke="rgba(6,182,212,0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 240 120 L 320 180 L 580 180" fill="none" stroke="rgba(6,182,212,0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M 120 70 L 120 110" fill="none" stroke="rgba(6,182,212,0.6)" strokeWidth="2" />
              <path d="M 120 150 L 120 190" fill="none" stroke="rgba(6,182,212,0.6)" strokeWidth="2" />

              {/* CLIENT / KUBECTL */}
              <g transform="translate(15, 95)" onMouseEnter={() => setActiveNode("kubectl")} onMouseLeave={() => setActiveNode(null)} style={{ cursor: "pointer" }}>
                <rect width="60" height="50" rx="8" fill="#0d1117" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="30" y="24" fill="#38bdf8" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">&gt;_ CLI</text>
                <text x="30" y="38" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kubectl</text>
              </g>

              <path d="M 75 120 L 95 120" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow)" />

              {/* CONTROL PLANE BOX */}
              <rect x="95" y="20" width="160" height="200" rx="10" fill="url(#cpGrad)" stroke="rgba(6,182,212,0.4)" strokeWidth="1.5" />
              <text x="175" y="40" fill="#06b6d4" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">CONTROL PLANE</text>

              {/* Kube-APIServer */}
              <g transform="translate(105, 52)" onMouseEnter={() => setActiveNode("apiserver")} onMouseLeave={() => setActiveNode(null)} style={{ cursor: "pointer" }}>
                <rect width="140" height="34" rx="6" fill="#0d1117" stroke={activeNode === "apiserver" ? "#10b981" : "rgba(6,182,212,0.6)"} strokeWidth="1.5" />
                <text x="70" y="21" fill="#f1f5f9" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kube-apiserver</text>
              </g>

              {/* etcd Key-Value Store */}
              <g transform="translate(105, 96)" onMouseEnter={() => setActiveNode("etcd")} onMouseLeave={() => setActiveNode(null)} style={{ cursor: "pointer" }}>
                <rect width="140" height="34" rx="6" fill="#0d1117" stroke={activeNode === "etcd" ? "#f59e0b" : "rgba(245,158,11,0.5)"} strokeWidth="1.5" />
                <text x="70" y="21" fill="#f59e0b" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">etcd (Raft DB)</text>
              </g>

              {/* Controller Manager & Scheduler */}
              <g transform="translate(105, 140)" onMouseEnter={() => setActiveNode("controllers")} onMouseLeave={() => setActiveNode(null)} style={{ cursor: "pointer" }}>
                <rect width="140" height="34" rx="6" fill="#0d1117" stroke="rgba(148,163,184,0.3)" strokeWidth="1.5" />
                <text x="70" y="17" fill="#94a3b8" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kube-scheduler</text>
                <text x="70" y="29" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">controller-mgr</text>
              </g>

              <path d="M 245 68 L 295 68" stroke="rgba(6,182,212,0.7)" strokeWidth="2" />
              <path d="M 245 156 L 295 156" stroke="rgba(6,182,212,0.7)" strokeWidth="2" />

              {/* WORKER NODE 01 */}
              <g transform="translate(295, 15)">
                <rect width="280" height="96" rx="10" fill="url(#workerGrad)" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                <text x="16" y="22" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">WORKER NODE 01</text>
                <text x="260" y="22" fill="#10b981" fontSize="9" textAnchor="end" fontFamily="'JetBrains Mono', monospace">● Ready</text>

                {/* Kubelet */}
                <rect x="16" y="32" width="70" height="26" rx="4" fill="#0d1117" stroke="rgba(56,189,248,0.4)" />
                <text x="51" y="49" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kubelet</text>

                {/* Kube-proxy */}
                <rect x="92" y="32" width="80" height="26" rx="4" fill="#0d1117" stroke="rgba(56,189,248,0.4)" />
                <text x="132" y="49" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kube-proxy</text>

                {/* Pod 1 */}
                <rect x="16" y="64" width="124" height="24" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" />
                <text x="78" y="80" fill="#10b981" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Pod: payment-api</text>

                {/* Pod 2 */}
                <rect x="146" y="64" width="120" height="24" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" />
                <text x="206" y="80" fill="#10b981" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Pod: redis-cache</text>
              </g>

              {/* WORKER NODE 02 */}
              <g transform="translate(295, 122)">
                <rect width="280" height="96" rx="10" fill="url(#workerGrad)" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                <text x="16" y="22" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">WORKER NODE 02</text>
                <text x="260" y="22" fill="#10b981" fontSize="9" textAnchor="end" fontFamily="'JetBrains Mono', monospace">● Ready</text>

                <rect x="16" y="32" width="70" height="26" rx="4" fill="#0d1117" stroke="rgba(56,189,248,0.4)" />
                <text x="51" y="49" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kubelet</text>

                <rect x="92" y="32" width="80" height="26" rx="4" fill="#0d1117" stroke="rgba(56,189,248,0.4)" />
                <text x="132" y="49" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">kube-proxy</text>

                <rect x="16" y="64" width="124" height="24" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" />
                <text x="78" y="80" fill="#10b981" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Pod: order-service</text>

                <rect x="146" y="64" width="120" height="24" rx="4" fill="rgba(168,85,247,0.15)" stroke="#a855f7" />
                <text x="206" y="80" fill="#a855f7" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Pod: envoy-mesh</text>
              </g>

              {/* INGRESS / TRAFFIC LOAD BALANCER */}
              <g transform="translate(605, 70)">
                <rect width="130" height="100" rx="10" fill="#0d1117" stroke="#10b981" strokeWidth="1.5" />
                <text x="65" y="26" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">INGRESS / TLS</text>
                <line x1="15" y1="36" x2="115" y2="36" stroke="rgba(148,163,184,0.2)" />
                <text x="65" y="54" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">cert-manager</text>
                <text x="65" y="70" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">SSL Termination</text>
                <text x="65" y="86" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">HTTPS :443</text>
              </g>

              <path d="M 575 60 L 605 95" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M 575 170 L 605 145" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />

              {/* CLOUD USERS */}
              <g transform="translate(760, 95)">
                <circle cx="25" cy="25" r="22" fill="#0d1117" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="25" y="24" fill="#38bdf8" fontSize="14" textAnchor="middle">🌐</text>
                <text x="25" y="38" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Internet</text>
                <path d="M 735 120 L 760 120" stroke="#38bdf8" strokeWidth="2" />
              </g>
            </svg>

            {/* Context Tooltip on Hover */}
            <div style={{ marginTop: 8, padding: "8px 12px", background: "rgba(15, 23, 42, 0.8)", borderRadius: 6, fontSize: 11, color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace" }}>
              {activeNode === "kubectl" && "💡 kubectl: Command-line tool communicating with the API Server via RESTful JSON manifests."}
              {activeNode === "apiserver" && "💡 kube-apiserver: The central brain and only component that directly talks to etcd database."}
              {activeNode === "etcd" && "💡 etcd: Distributed consistent key-value store holding the complete state and truth of the cluster."}
              {activeNode === "controllers" && "💡 controllers: Reconciles desired state vs actual state in continuous feedback loops."}
              {!activeNode && "Hover any architecture node above to inspect its real-world responsibility and interaction flow."}
            </div>
          </div>
        );

      case "docker":
        return (
          <div style={{ padding: "16px", background: "rgba(2, 132, 199, 0.03)", borderRadius: 12, border: "1px solid rgba(2, 132, 199, 0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Layers size={15} color="#0284c7" />
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#38bdf8", textTransform: "uppercase" }}>
                  Multi-Stage Build & Hardening Lifecycle
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                1.4GB ➔ 18MB Distroless Pipeline
              </span>
            </div>

            <svg viewBox="0 0 880 180" style={{ width: "100%", height: "auto" }}>
              {/* STAGE 1: COMPILATION */}
              <g transform="translate(10, 20)">
                <rect width="240" height="140" rx="10" fill="#0d1117" stroke="rgba(244,63,94,0.5)" strokeWidth="1.5" />
                <text x="16" y="24" fill="#f43f5e" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">STAGE 1: BUILD SDK</text>
                <text x="220" y="24" fill="#64748b" fontSize="9" textAnchor="end" fontFamily="'JetBrains Mono', monospace">1.2 GB</text>
                
                <rect x="16" y="36" width="208" height="24" rx="4" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.3)" />
                <text x="24" y="52" fill="#fca5a5" fontSize="10" fontFamily="'JetBrains Mono', monospace">FROM golang:1.22-bookworm</text>

                <rect x="16" y="66" width="208" height="24" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
                <text x="24" y="82" fill="#94a3b8" fontSize="10" fontFamily="'JetBrains Mono', monospace">RUN go mod download</text>

                <rect x="16" y="96" width="208" height="24" rx="4" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" />
                <text x="24" y="112" fill="#f59e0b" fontSize="10" fontWeight="600" fontFamily="'JetBrains Mono', monospace">RUN CGO_ENABLED=0 go build</text>

                <text x="16" y="148" fill="#64748b" fontSize="9" fontFamily="'JetBrains Mono', monospace">Produces compiled binary 'api'</text>
              </g>

              {/* FLOW ARROW & TRASH COMPILATION TOOLS */}
              <path d="M 255 90 L 320 90" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrow)" />
              <text x="288" y="75" fill="#38bdf8" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">COPY</text>
              <text x="288" y="115" fill="#f43f5e" fontSize="8" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Drop SDK</text>

              {/* STAGE 2: RUNTIME */}
              <g transform="translate(325, 20)">
                <rect width="250" height="140" rx="10" fill="#0d1117" stroke="#10b981" strokeWidth="1.5" />
                <text x="16" y="24" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">STAGE 2: DISTROLESS RUNTIME</text>
                <text x="234" y="24" fill="#10b981" fontSize="9" textAnchor="end" fontFamily="'JetBrains Mono', monospace">18 MB</text>

                <rect x="16" y="36" width="218" height="24" rx="4" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" />
                <text x="24" y="52" fill="#86efac" fontSize="10" fontFamily="'JetBrains Mono', monospace">FROM gcr.io/distroless/static</text>

                <rect x="16" y="66" width="218" height="24" rx="4" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)" />
                <text x="24" y="82" fill="#38bdf8" fontSize="10" fontFamily="'JetBrains Mono', monospace">USER 10001:10001 (Non-Root)</text>

                <rect x="16" y="96" width="218" height="24" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" />
                <text x="24" y="112" fill="#10b981" fontSize="10" fontWeight="600" fontFamily="'JetBrains Mono', monospace">ENTRYPOINT ["/api"]</text>

                <text x="16" y="148" fill="#10b981" fontSize="9" fontFamily="'JetBrains Mono', monospace">No shell, no package manager, 0 CVEs</text>
              </g>

              {/* SECURITY GATES */}
              <path d="M 580 90 L 625 90" stroke="#10b981" strokeWidth="2" />

              <g transform="translate(630, 20)">
                <rect width="230" height="140" rx="10" fill="#0d1117" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5" />
                <text x="16" y="24" fill="#a855f7" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">SECURITY VERIFICATION</text>
                
                <rect x="16" y="38" width="198" height="26" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" />
                <text x="24" y="55" fill="#10b981" fontSize="10" fontFamily="'JetBrains Mono', monospace">✓ Trivy scan: 0 Critical</text>

                <rect x="16" y="70" width="198" height="26" rx="4" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" />
                <text x="24" y="87" fill="#38bdf8" fontSize="10" fontFamily="'JetBrains Mono', monospace">✓ Read-Only Root Filesystem</text>

                <rect x="16" y="102" width="198" height="26" rx="4" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" />
                <text x="24" y="119" fill="#f59e0b" fontSize="10" fontFamily="'JetBrains Mono', monospace">✓ Cosign Signature Verified</text>
              </g>
            </svg>
          </div>
        );

      case "linux":
        return (
          <div style={{ padding: "16px", background: "rgba(245, 158, 11, 0.03)", borderRadius: 12, border: "1px solid rgba(245, 158, 11, 0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Terminal size={15} color="#f59e0b" />
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#f59e0b", textTransform: "uppercase" }}>
                  Linux Kernel, Systemd & VFS Architecture
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                User Space ↔ System Calls ↔ Kernel Space
              </span>
            </div>

            <svg viewBox="0 0 880 160" style={{ width: "100%", height: "auto" }}>
              {/* USER SPACE */}
              <g transform="translate(10, 10)">
                <rect width="860" height="40" rx="8" fill="#0d1117" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                <text x="20" y="25" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">USER SPACE</text>
                <text x="180" y="25" fill="#cbd5e1" fontSize="10" fontFamily="'JetBrains Mono', monospace">Bash Shell</text>
                <text x="310" y="25" fill="#cbd5e1" fontSize="10" fontFamily="'JetBrains Mono', monospace">systemd daemons</text>
                <text x="490" y="25" fill="#cbd5e1" fontSize="10" fontFamily="'JetBrains Mono', monospace">Nginx / Node / Python apps</text>
                <text x="740" y="25" fill="#f59e0b" fontSize="10" fontFamily="'JetBrains Mono', monospace">Grep / Awk / Sed</text>
              </g>

              {/* SYSTEM CALLS INTERFACE */}
              <path d="M 440 50 L 440 68" stroke="rgba(16,185,129,0.7)" strokeWidth="2" strokeDasharray="3 3" />
              <text x="440" y="63" fill="#10b981" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">SYSTEM CALL INTERFACE (sys_read, sys_write, fork, clone)</text>

              {/* LINUX KERNEL */}
              <g transform="translate(10, 70)">
                <rect width="860" height="42" rx="8" fill="#082f49" stroke="#10b981" strokeWidth="1.5" />
                <text x="20" y="26" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="'JetBrains Mono', monospace">LINUX KERNEL</text>
                <text x="170" y="26" fill="#94a3b8" fontSize="10" fontFamily="'JetBrains Mono', monospace">Process Scheduler</text>
                <text x="340" y="26" fill="#94a3b8" fontSize="10" fontFamily="'JetBrains Mono', monospace">Virtual Filesystem (VFS)</text>
                <text x="540" y="26" fill="#94a3b8" fontSize="10" fontFamily="'JetBrains Mono', monospace">TCP/IP Netfilter / iptables</text>
                <text x="750" y="26" fill="#94a3b8" fontSize="10" fontFamily="'JetBrains Mono', monospace">cgroups / eBPF</text>
              </g>

              {/* HARDWARE */}
              <g transform="translate(10, 120)">
                <rect width="860" height="32" rx="6" fill="#050811" stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
                <text x="20" y="21" fill="#64748b" fontSize="10" fontWeight="700" fontFamily="'JetBrains Mono', monospace">HARDWARE</text>
                <text x="180" y="21" fill="#94a3b8" fontSize="9" fontFamily="'JetBrains Mono', monospace">x86_64 / ARM64 CPU</text>
                <text x="380" y="21" fill="#94a3b8" fontSize="9" fontFamily="'JetBrains Mono', monospace">RAM & Page Cache</text>
                <text x="580" y="21" fill="#94a3b8" fontSize="9" fontFamily="'JetBrains Mono', monospace">NVMe / SSD Block Storage</text>
                <text x="780" y="21" fill="#94a3b8" fontSize="9" fontFamily="'JetBrains Mono', monospace">NIC 10Gbps</text>
              </g>
            </svg>
          </div>
        );

      case "devsecops":
        return (
          <div style={{ padding: "16px", background: "rgba(244, 63, 94, 0.03)", borderRadius: 12, border: "1px solid rgba(244, 63, 94, 0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Shield size={15} color="#f43f5e" />
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#f43f5e", textTransform: "uppercase" }}>
                  Zero-Trust Shift-Left Security Pipeline
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                Pre-commit ➔ SAST ➔ SCA ➔ Secrets ➔ Cosign ➔ Falco
              </span>
            </div>

            <svg viewBox="0 0 880 140" style={{ width: "100%", height: "auto" }}>
              {/* STEP 1: PRE-COMMIT */}
              <g transform="translate(10, 20)">
                <rect width="130" height="90" rx="8" fill="#0d1117" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="65" y="25" fill="#f59e0b" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">1. CODE</text>
                <text x="65" y="48" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Pre-Commit</text>
                <text x="65" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Gitleaks Secrets</text>
                <text x="65" y="80" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">✓ No plain keys</text>
              </g>

              <path d="M 140 65 L 175 65" stroke="#f59e0b" strokeWidth="2" />

              {/* STEP 2: SAST */}
              <g transform="translate(175, 20)">
                <rect width="130" height="90" rx="8" fill="#0d1117" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="65" y="25" fill="#38bdf8" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">2. SAST</text>
                <text x="65" y="48" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Semgrep Scan</text>
                <text x="65" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">OWASP Top 10</text>
                <text x="65" y="80" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">✓ Clean code</text>
              </g>

              <path d="M 305 65 L 340 65" stroke="#38bdf8" strokeWidth="2" />

              {/* STEP 3: SCA & VULNERABILITY */}
              <g transform="translate(340, 20)">
                <rect width="130" height="90" rx="8" fill="#0d1117" stroke="#f43f5e" strokeWidth="1.5" />
                <text x="65" y="25" fill="#f43f5e" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">3. SCA & SBOM</text>
                <text x="65" y="48" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Trivy & Syft</text>
                <text x="65" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">CycloneDX SBOM</text>
                <text x="65" y="80" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">0 Critical CVEs</text>
              </g>

              <path d="M 470 65 L 505 65" stroke="#f43f5e" strokeWidth="2" />

              {/* STEP 4: SIGNING */}
              <g transform="translate(505, 20)">
                <rect width="130" height="90" rx="8" fill="#0d1117" stroke="#a855f7" strokeWidth="1.5" />
                <text x="65" y="25" fill="#a855f7" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">4. ATTEST</text>
                <text x="65" y="48" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Sigstore Cosign</text>
                <text x="65" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">SLSA Level 3</text>
                <text x="65" y="80" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">✓ Cryptographic</text>
              </g>

              <path d="M 635 65 L 670 65" stroke="#a855f7" strokeWidth="2" />

              {/* STEP 5: RUNTIME EBPF */}
              <g transform="translate(670, 20)">
                <rect width="160" height="90" rx="8" fill="#0d1117" stroke="#10b981" strokeWidth="1.5" />
                <text x="80" y="25" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">5. RUNTIME GUARD</text>
                <text x="80" y="48" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Falco & Kyverno</text>
                <text x="80" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">eBPF Kernel Probes</text>
                <text x="80" y="80" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Live Intrusion Alert</text>
              </g>
            </svg>
          </div>
        );

      case "ansible":
        return (
          <div style={{ padding: "16px", background: "rgba(239, 68, 68, 0.04)", borderRadius: 12, border: "1px solid rgba(239, 68, 68, 0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Server size={15} color="#ef4444" />
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#ef4444", textTransform: "uppercase" }}>
                  Ansible Agentless Push Orchestration Blueprint
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace" }}>
                Control Node ➔ OpenSSH (22) + Python ➔ Managed Node State Convergence
              </span>
            </div>

            <svg viewBox="0 0 880 140" style={{ width: "100%", height: "auto" }}>
              {/* CONTROL NODE */}
              <g transform="translate(10, 15)">
                <rect width="210" height="110" rx="8" fill="#1e1b2e" stroke="#ef4444" strokeWidth="1.5" />
                <text x="105" y="24" fill="#ef4444" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">ANSIBLE CONTROL NODE</text>
                <text x="105" y="44" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">site.yml &amp; Roles</text>
                <text x="105" y="62" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">inventory.ini (Host Groups)</text>
                <text x="105" y="80" fill="#f59e0b" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">vault.yml (AES-256 Secrets)</text>
                <text x="105" y="98" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">ansible-playbook --check</text>
              </g>

              {/* SSH PUSH CHANNELS */}
              <path d="M 220 50 L 320 35" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />
              <path d="M 220 70 L 320 70" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />
              <path d="M 220 90 L 320 105" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />

              <text x="270" y="45" fill="#ef4444" fontSize="8" fontFamily="'JetBrains Mono', monospace" textAnchor="middle">SSH / SFTP</text>
              <text x="270" y="66" fill="#10b981" fontSize="8" fontFamily="'JetBrains Mono', monospace" textAnchor="middle">Idempotent</text>
              <text x="270" y="102" fill="#ef4444" fontSize="8" fontFamily="'JetBrains Mono', monospace" textAnchor="middle">Port 22</text>

              {/* MANAGED TARGETS */}
              {/* Web tier */}
              <g transform="translate(320, 10)">
                <rect width="170" height="50" rx="6" fill="#0d1117" stroke="rgba(56,189,248,0.4)" strokeWidth="1.2" />
                <text x="85" y="20" fill="#38bdf8" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">[webservers]</text>
                <text x="85" y="38" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">web-01, web-02 (Nginx)</text>
              </g>

              {/* App tier */}
              <g transform="translate(320, 75)">
                <rect width="170" height="50" rx="6" fill="#0d1117" stroke="rgba(16,185,129,0.4)" strokeWidth="1.2" />
                <text x="85" y="20" fill="#10b981" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">[appservers]</text>
                <text x="85" y="38" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">app-01, app-02 (Gunicorn)</text>
              </g>

              {/* Database tier */}
              <g transform="translate(510, 42)">
                <rect width="160" height="55" rx="6" fill="#0d1117" stroke="rgba(245,158,11,0.4)" strokeWidth="1.2" />
                <text x="80" y="22" fill="#f59e0b" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">[dbservers]</text>
                <text x="80" y="42" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">db-01 (PostgreSQL 16)</text>
              </g>

              <path d="M 670 70 L 700 70" stroke="#10b981" strokeWidth="2" />

              {/* RECAP RESULT */}
              <g transform="translate(700, 15)">
                <rect width="170" height="110" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
                <text x="85" y="24" fill="#6ee7b7" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">PLAY RECAP</text>
                <text x="85" y="46" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">5 Hosts Converged</text>
                <text x="85" y="66" fill="#86efac" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">ok: 18 · changed: 4</text>
                <text x="85" y="84" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">unreachable: 0</text>
                <text x="85" y="100" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">failed: 0 (100% PASS)</text>
              </g>
            </svg>
          </div>
        );

      case "observability":
        return (
          <div style={{ padding: "16px", background: "rgba(16, 185, 129, 0.03)", borderRadius: 12, border: "1px solid rgba(16, 185, 129, 0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Activity size={15} color="#10b981" />
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#10b981", textTransform: "uppercase" }}>
                  OpenTelemetry Unified Observability Mesh
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                Metrics + Logs + Traces ➔ OTel Collector ➔ Grafana
              </span>
            </div>

            <svg viewBox="0 0 880 140" style={{ width: "100%", height: "auto" }}>
              {/* SOURCES */}
              <g transform="translate(10, 15)">
                <rect width="180" height="105" rx="8" fill="#0d1117" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                <text x="90" y="24" fill="#38bdf8" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">TELEMETRY SOURCES</text>
                <text x="90" y="46" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Microservices & Pods</text>
                <text x="90" y="65" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">OTel SDK Traces</text>
                <text x="90" y="82" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Stdout JSON Logs</text>
                <text x="90" y="98" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Prometheus /metrics</text>
              </g>

              <path d="M 190 67 L 270 67" stroke="#10b981" strokeWidth="2" />

              {/* OTEL COLLECTOR */}
              <g transform="translate(270, 15)">
                <rect width="260" height="105" rx="8" fill="#082f49" stroke="#10b981" strokeWidth="1.5" />
                <text x="130" y="24" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">OTEL COLLECTOR PIPELINE</text>
                
                <rect x="15" y="38" width="70" height="55" rx="4" fill="#0d1117" stroke="rgba(16,185,129,0.4)" />
                <text x="50" y="58" fill="#86efac" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">RECEIVERS</text>
                <text x="50" y="74" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">OTLP/gRPC</text>

                <rect x="95" y="38" width="70" height="55" rx="4" fill="#0d1117" stroke="rgba(56,189,248,0.4)" />
                <text x="130" y="58" fill="#38bdf8" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">PROCESS</text>
                <text x="130" y="74" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Batch, Filter</text>

                <rect x="175" y="38" width="70" height="55" rx="4" fill="#0d1117" stroke="rgba(245,158,11,0.4)" />
                <text x="210" y="58" fill="#f59e0b" fontSize="9" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">EXPORTERS</text>
                <text x="210" y="74" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Prom, Loki</text>
              </g>

              <path d="M 530 40 L 590 30" stroke="#f59e0b" strokeWidth="1.5" />
              <path d="M 530 67 L 590 67" stroke="#38bdf8" strokeWidth="1.5" />
              <path d="M 530 95 L 590 105" stroke="#a855f7" strokeWidth="1.5" />

              {/* STORAGE & DASHBOARDS */}
              <g transform="translate(590, 15)">
                <rect x="0" y="5" width="120" height="26" rx="4" fill="#0d1117" stroke="#f59e0b" />
                <text x="60" y="22" fill="#f59e0b" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Prometheus (TSDB)</text>

                <rect x="0" y="39" width="120" height="26" rx="4" fill="#0d1117" stroke="#38bdf8" />
                <text x="60" y="56" fill="#38bdf8" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Grafana Loki (Logs)</text>

                <rect x="0" y="73" width="120" height="26" rx="4" fill="#0d1117" stroke="#a855f7" />
                <text x="60" y="90" fill="#a855f7" fontSize="10" fontWeight="600" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Jaeger (Traces)</text>
              </g>

              <path d="M 710 52 L 740 52" stroke="#10b981" strokeWidth="2" />

              <g transform="translate(740, 15)">
                <rect width="130" height="105" rx="8" fill="#0d1117" stroke="#10b981" strokeWidth="1.5" />
                <text x="65" y="25" fill="#10b981" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">GRAFANA</text>
                <text x="65" y="48" fill="#f1f5f9" fontSize="10" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Unified Single Pane</text>
                <text x="65" y="68" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">Alertmanager Pager</text>
                <text x="65" y="85" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="'JetBrains Mono', monospace">SLO Error Budgets</text>
              </g>
            </svg>
          </div>
        );

      default:
        return (
          <div style={{ padding: "14px 18px", background: "rgba(255, 255, 255, 0.02)", borderRadius: 10, border: "1px solid rgba(148, 163, 184, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Zap size={16} color={color} />
              <span style={{ fontSize: 12, color: "#f1f5f9", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>
                Interactive Hands-on Practice Track Connected
              </span>
            </div>
            <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace" }}>
              Terminal Simulation & Guided Tasks
            </span>
          </div>
        );
    }
  };

  return <div style={{ marginBottom: 24 }}>{renderDiagram()}</div>;
}
