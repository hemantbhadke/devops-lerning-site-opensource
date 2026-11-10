import { useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Cpu,
  Flame,
  Globe,
  Layers,
  Lock,
  Milestone,
  Rocket,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Trophy,
  Zap,
} from "lucide-react";

type RoadmapsViewProps = {
  doneDays: Record<number, boolean>;
  onSelectCourse: (courseId: string) => void;
};

type ProgressionTier = {
  id: string;
  tierNumber: string;
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "PRINCIPAL";
  levelBadge: string;
  levelColor: string;
  title: string;
  targetRoles: string;
  duration: string;
  summary: string;
  keyTextbooks: Array<{ title: string; author: string; focus: string }>;
  corePillars: Array<{
    title: string;
    courseId: string;
    description: string;
    keySkills: string[];
  }>;
  beginnerVsAdvancedInsight: {
    beginnerApproach: string;
    advancedMastery: string;
  };
  capstoneWargame: {
    title: string;
    deliverable: string;
  };
};

const TIERS: ProgressionTier[] = [
  // TIER 1
  {
    id: "tier-1",
    tierNumber: "01",
    level: "BEGINNER",
    levelBadge: "🌱 TIER 1: FOUNDATION",
    levelColor: "#10b981",
    title: "Systems Engineering, Networking & Shell Automation",
    targetRoles: "Junior DevOps Engineer · Cloud Operations Analyst · Linux Systems Administrator",
    duration: "Weeks 1–4 · Days 1–28",
    summary:
      "Start with the irreducible foundations of every production cloud system. Master the Linux kernel VFS, Inode mechanics, process signal handling, defensive Bash scripting with strict error modes, TCP/IP socket states, and netfilter firewalls.",
    keyTextbooks: [
      {
        title: "How Linux Works: What Every Superuser Should Know",
        author: "Brian Ward",
        focus: "Kernel boot process, VFS, process fork/exec, virtual memory & permissions",
      },
      {
        title: "DevOps for Networking",
        author: "Packt Publishing",
        focus: "TCP/IP 4-layer model, CIDR subnetting, DNS resolution & packet capture",
      },
      {
        title: "Advanced Bash-Scripting Guide",
        author: "Mendel Cooper",
        focus: "set -euo pipefail, signal trapping, stream editing with awk/sed",
      },
    ],
    corePillars: [
      {
        title: "Linux Kernel & System Internals",
        courseId: "linux",
        description: "FHS filesystem hierarchy, virtual filesystems (/proc, /sys), octal umask bitmasks, process lifecycle (fork/exec/zombies), and systemd unit management.",
        keySkills: ["FHS 3.0 Tree", "chmod & SUID/Sticky", "Signals (SIGTERM/SIGKILL)", "systemctl & journalctl"],
      },
      {
        title: "Computer Networking & Netfilter Firewalls",
        courseId: "networking",
        description: "TCP 3-way handshake, socket states (ESTABLISHED, CLOSE_WAIT, TIME_WAIT), DNS stub resolution (glibc ndots), and Linux netfilter 5-hook packet filtering.",
        keySkills: ["TCP/IP Encapsulation", "ss -tulpn & nc", "dig DNS Tracing", "iptables & NAT Masquerade"],
      },
      {
        title: "Defensive Shell Automation & Scripting",
        courseId: "shell-scripting",
        description: "Writing fail-safe automation: strict error handling (set -euo pipefail), signal traps (trap cleanup EXIT INT TERM), and text wrangling with awk/sed.",
        keySkills: ["set -euo pipefail", "trap Cleanup Handlers", "awk & sed Regex Slicing", "Flock Concurrency Locks"],
      },
    ],
    beginnerVsAdvancedInsight: {
      beginnerApproach:
        "Runs commands blindly in the shell, struggles when a service fails to bind a port, and writes fragile scripts that destroy data when variables are unset.",
      advancedMastery:
        "Inspects file descriptors with lsof, investigates system call bottlenecks with strace, diagnoses conntrack table saturation, and writes idempotent defensive automation.",
    },
    capstoneWargame: {
      title: "Host Triage & Perimeter Firewall Defense Drill",
      deliverable: "Diagnose an un-bootable Linux host with exhausted inodes, configure stateful iptables rate-limiting for DDoS defense, and deploy an automated host health telemetry daemon.",
    },
  },

  // TIER 2
  {
    id: "tier-2",
    tierNumber: "02",
    level: "INTERMEDIATE",
    levelBadge: "⚡ TIER 2: PRODUCTION CORE",
    levelColor: "#38bdf8",
    title: "Immutable Containers, Configuration & Cloud IaC",
    targetRoles: "Cloud DevOps Engineer · Platform Engineer · Site Reliability Practitioner",
    duration: "Weeks 5–8 · Days 29–56",
    summary:
      "Transition from manual servers to immutable cloud infrastructure. Master OCI container runtimes, multi-stage compiler-less Docker builds, agentless Ansible automation, and declarative Infrastructure as Code using Terraform with remote S3/DynamoDB state locking.",
    keyTextbooks: [
      {
        title: "Docker Deep Dive & Containers on AWS",
        author: "Nigel Poulton / Packt",
        focus: "Namespaces, cgroups v2, overlay2 CoW storage & multi-stage optimization",
      },
      {
        title: "Ansible for DevOps",
        author: "Jeff Geerling",
        focus: "Agentless SSH push architecture, idempotent playbooks, roles & Ansible Vault",
      },
      {
        title: "Implementing DevOps on AWS & Automate It!",
        author: "Packt Publishing",
        focus: "Terraform declarative HCL, state management, S3/DynamoDB mutex & modules",
      },
    ],
    corePillars: [
      {
        title: "Docker & Container Architecture",
        courseId: "docker",
        description: "Linux namespaces (PID, Net, Mount), cgroups v2 resource quotas, overlay2 copy-on-write storage, multi-stage distroless builds, and non-root security.",
        keySkills: ["Multi-Stage Builds", "Overlay2 Storage Driver", "Non-Root UID 10001", "Docker Compose Stacks"],
      },
      {
        title: "Ansible Configuration Automation",
        courseId: "ansible",
        description: "Agentless configuration management over OpenSSH: declarative YAML playbooks, state convergence, handler notifications, roles, and AES-256 Vault encryption.",
        keySkills: ["Agentless SSH Push", "Playbook Idempotency", "Jinja2 Dynamic Templates", "Ansible Vault Encryption"],
      },
      {
        title: "Terraform Infrastructure as Code",
        courseId: "terraform",
        description: "Declarative cloud provisioning: HCL syntax, dependency graphing, state locking with AWS S3 and DynamoDB, reusable modules, and state disaster recovery.",
        keySkills: ["HCL DAG Graphing", "S3 & DynamoDB Locking", "Reusable Child Modules", "State Refactoring (moved)"],
      },
    ],
    beginnerVsAdvancedInsight: {
      beginnerApproach:
        "Builds 1.5GB Docker containers running as root, configures servers through manual SSH sessions, and keeps Terraform state on their local laptop.",
      advancedMastery:
        "Builds 25MB distroless images with zero CVE vulnerabilities, enforces configuration idempotency across 500+ servers with Ansible, and maintains team-wide locking with Terraform.",
    },
    capstoneWargame: {
      title: "Multi-Tier Automated Cloud Infrastructure Deployment",
      deliverable: "Deploy an end-to-end resilient AWS VPC using Terraform, configure high-availability Nginx, Python Gunicorn, and PostgreSQL using Ansible roles, and run Molecule tests.",
    },
  },

  // TIER 3
  {
    id: "tier-3",
    tierNumber: "03",
    level: "ADVANCED",
    levelBadge: "🔥 TIER 3: ENTERPRISE SCALE",
    levelColor: "#f59e0b",
    title: "Production Kubernetes, GitOps & DevSecOps",
    targetRoles: "Senior DevSecOps Engineer · Kubernetes Platform Specialist · Cloud Security Architect",
    duration: "Weeks 9–14 · Days 57–112",
    summary:
      "Architect and operate multi-tenant, zero-trust cloud-native platforms. Deep dive into Kubernetes control plane reconciliation, etcd Raft consensus, CNI overlay networking, automated ArgoCD GitOps pipelines, HashiCorp Vault dynamic secrets, and eBPF runtime security with Falco.",
    keyTextbooks: [
      {
        title: "DevOps with Kubernetes & Building Microservices",
        author: "Packt / Sam Newman",
        focus: "Control plane reconciliation, etcd Raft quorum, CNI, Helm 3 & Ingress",
      },
      {
        title: "Continuous Delivery: Reliable Software Releases",
        author: "Jez Humble & David Farley",
        focus: "Deployment pipelines, trunk-based delivery, canary releases & zero downtime",
      },
      {
        title: "Essential Skills for Hackers & Cloud Security",
        author: "Kevin Cardwell",
        focus: "Shift-left SAST/DAST, HashiCorp Vault dynamic leasing & runtime eBPF",
      },
    ],
    corePillars: [
      {
        title: "Kubernetes Production Engineering",
        courseId: "kubernetes",
        description: "Control plane internals (apiserver, etcd, scheduler, kubelet), StatefulSets, CoreDNS, Ingress routing, health probes (Liveness/Readiness), and QoS classes.",
        keySkills: ["Control Plane Reconciliation", "etcd Raft Consensus", "StorageClasses & PV/PVC", "Helm 3 Package Engine"],
      },
      {
        title: "DevSecOps & Cloud Security Hardening",
        courseId: "devsecops",
        description: "Zero-trust security: pre-commit secret scanning (Gitleaks), AST static analysis (Semgrep), container CVE auditing (Trivy), Vault dynamic secrets, and Falco eBPF.",
        keySkills: ["Shift-Left SAST & SCA", "HashiCorp Vault Leasing", "Falco eBPF Kernel Probes", "Sigstore Cosign Signing"],
      },
      {
        title: "GitOps Continuous Delivery with ArgoCD",
        courseId: "gitops",
        description: "Declarative Git-driven delivery: continuous state comparison, automated self-healing, progressive canary traffic shifting with Argo Rollouts, and multi-tenant ApplicationSets.",
        keySkills: ["Git Single Source of Truth", "Automated Self-Healing", "Argo Rollouts Canaries", "Multi-Cluster ApplicationSets"],
      },
    ],
    beginnerVsAdvancedInsight: {
      beginnerApproach:
        "Applies YAML manifests manually using kubectl, hardcodes database credentials in ConfigMaps, and disables health probes when pods enter CrashLoopBackOff.",
      advancedMastery:
        "Orchestrates releases via ArgoCD GitOps, provisions short-lived dynamic credentials with HashiCorp Vault, models probe connection draining, and intercepts zero-days with Falco eBPF.",
    },
    capstoneWargame: {
      title: "Hardened Kubernetes Microservice with Automated GitOps Canary",
      deliverable: "Deploy a multi-tier microservice to Kubernetes via ArgoCD, enforce Vault dynamic database secrets, configure Kyverno admission webhooks, and execute an automated canary rollout.",
    },
  },

  // TIER 4
  {
    id: "tier-4",
    tierNumber: "04",
    level: "PRINCIPAL",
    levelBadge: "🏆 TIER 4: PRINCIPAL & PLATFORM LEAD",
    levelColor: "#a855f7",
    title: "Distributed Observability, Service Mesh & Platform Engineering",
    targetRoles: "Principal SRE · Platform Architect · Staff Infrastructure Engineer · MLOps Lead",
    duration: "Weeks 15–24 · Days 113–168",
    summary:
      "Lead enterprise reliability and platform autonomy. Master OpenTelemetry distributed tracing, PromQL rate and quantile calculus, Google SRE error budget governance, Istio mutual TLS service meshes, autonomous MLOps serving with KServe, and Spotify Backstage internal developer platforms.",
    keyTextbooks: [
      {
        title: "Site Reliability Engineering: How Google Runs Production Systems",
        author: "Google SRE Team",
        focus: "SLIs/SLOs, multi-window error budgets, distributed tracing & postmortems",
      },
      {
        title: "Prometheus: Up & Running",
        author: "Brian Brazil",
        focus: "Time-series TSDB, PromQL calculus, histogram_quantile & Alertmanager",
      },
      {
        title: "Building Microservices: Designing Fine-Grained Systems",
        author: "Sam Newman",
        focus: "Internal developer platforms, service mesh mTLS & Golden Paths",
      },
    ],
    corePillars: [
      {
        title: "Observability & Site Reliability Engineering (SRE)",
        courseId: "observability",
        description: "OpenTelemetry unified telemetry pipelines, PromQL calculus (rate, irate, histogram_quantile), Google SRE SLO error budgets, and Chaos Engineering.",
        keySkills: ["OTel Collector Pipelines", "PromQL Quantile Maths", "Multi-Burn-Rate Alerts", "Chaos Mesh Resilience"],
      },
      {
        title: "Istio Service Mesh & Zero-Trust Traffic",
        courseId: "istio",
        description: "Envoy proxy sidecar data planes, automatic mutual TLS (mTLS) with SPIFFE identity, fine-grained AuthorizationPolicies, and circuit breaking resilience.",
        keySkills: ["STRICT mTLS Mesh", "VirtualService Traffic Shifting", "Envoy Circuit Breaking", "Kiali Topology Visibility"],
      },
      {
        title: "Platform Engineering & Developer Portals (IDP)",
        courseId: "platform",
        description: "Reduce cognitive load: Spotify Backstage Software Catalogs, 5-minute Software Templates (Golden Paths), Crossplane K8s-native cloud provisioning, and FinOps.",
        keySkills: ["Backstage Golden Paths", "Crossplane Cloud XRDs", "Self-Service Scaffolding", "Cloud FinOps Allocation"],
      },
      {
        title: "MLOps & Autonomous Data Pipelines",
        courseId: "mlops",
        description: "Production machine learning lifecycle: MLflow tracking, DVC dataset versioning in S3, Apache Airflow DAGs, KServe model serving with scale-to-zero, and data drift alerts.",
        keySkills: ["MLflow Model Registry", "DVC S3 Versioning", "Airflow DAG Orchestration", "KServe Scale-to-Zero"],
      },
    ],
    beginnerVsAdvancedInsight: {
      beginnerApproach:
        "Alerts on raw CPU usage, treats outages with finger-pointing, and forces product developers to file Jira tickets to request cloud infrastructure.",
      advancedMastery:
        "Alerts exclusively on customer-facing SLO burn rates, pinpoints distributed latency spikes in seconds via OpenTelemetry traces, and provides self-service Golden Paths with Backstage.",
    },
    capstoneWargame: {
      title: "Enterprise Autonomous Platform & High-Availability Mesh",
      deliverable: "Deliver an Internal Developer Platform (IDP) in Backstage that provisions Crossplane RDS databases, injects Istio mTLS policies, and exports unified OpenTelemetry traces to Grafana.",
    },
  },
];

export default function RoadmapsView({ doneDays, onSelectCourse }: RoadmapsViewProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>("tier-1");

  const activeTier = TIERS.find((t) => t.id === selectedTierId) || TIERS[0];

  return (
    <div style={{ maxWidth: 1160, margin: "0 auto", padding: "16px 0 60px" }}>
      {/* HEADER BANNER */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(56,189,248,0.05) 50%, rgba(168,85,247,0.04) 100%)",
          border: "1px solid rgba(16,185,129,0.25)",
          borderRadius: 16,
          padding: "28px 32px",
          marginBottom: 28,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 20,
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 12px",
              borderRadius: 999,
              background: "rgba(16,185,129,0.15)",
              border: "1px solid rgba(16,185,129,0.35)",
              color: "#10b981",
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              marginBottom: 12,
            }}
          >
            <Compass size={13} />
            <span>AUTHORITATIVE BEGINNER-TO-PRINCIPAL ENGINEERING PATHWAY</span>
          </div>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "#f1f5f9",
              letterSpacing: "-0.02em",
              marginBottom: 10,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            DevSecOps & Platform Architect Progression Matrix
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 13, maxWidth: 680, lineHeight: 1.6 }}>
            Ground your career in rigorous, textbook-backed engineering. Progress through 4 sequenced tiers from Linux kernel and networking primitives to enterprise Kubernetes, zero-trust DevSecOps, distributed telemetry, and autonomous internal developer platforms.
          </p>
        </div>

        {/* METRIC CHIPS */}
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ background: "#0d1117", border: "1px solid rgba(148,163,184,0.18)", borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
            <div style={{ color: "#10b981", fontSize: 24, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace" }}>4</div>
            <div style={{ color: "#94a3b8", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Mastery Tiers</div>
          </div>
          <div style={{ background: "#0d1117", border: "1px solid rgba(148,163,184,0.18)", borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
            <div style={{ color: "#38bdf8", fontSize: 24, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace" }}>14</div>
            <div style={{ color: "#94a3b8", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Deep Courses</div>
          </div>
          <div style={{ background: "#0d1117", border: "1px solid rgba(148,163,184,0.18)", borderRadius: 12, padding: "12px 18px", textAlign: "center" }}>
            <div style={{ color: "#f59e0b", fontSize: 24, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace" }}>168</div>
            <div style={{ color: "#94a3b8", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Hands-on Labs</div>
          </div>
        </div>
      </div>

      {/* TIER SELECTOR TABS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 12,
          marginBottom: 24,
        }}
      >
        {TIERS.map((tier) => {
          const isSelected = selectedTierId === tier.id;
          return (
            <button
              key={tier.id}
              onClick={() => setSelectedTierId(tier.id)}
              style={{
                background: isSelected ? "rgba(13, 17, 23, 0.95)" : "#0b0f19",
                border: `1px solid ${isSelected ? tier.levelColor : "rgba(148, 163, 184, 0.16)"}`,
                borderRadius: 12,
                padding: "16px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s ease",
                boxShadow: isSelected ? `0 0 20px ${tier.levelColor}22` : "none",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: tier.levelColor }}>
                  {tier.levelBadge}
                </span>
                <span style={{ fontSize: 10, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                  {tier.duration.split("·")[0].trim()}
                </span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif", marginBottom: 4 }}>
                {tier.title}
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {tier.targetRoles}
              </div>
            </button>
          );
        })}
      </div>

      {/* ACTIVE TIER CONTENT CARD */}
      <div
        style={{
          background: "#0d1117",
          border: `1px solid ${activeTier.levelColor}55`,
          borderRadius: 16,
          padding: "28px",
          boxShadow: "0 12px 35px rgba(0,0,0,0.6)",
        }}
      >
        {/* TIER HEADER */}
        <div style={{ borderBottom: "1px solid rgba(148, 163, 184, 0.14)", paddingBottom: 20, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span
              style={{
                fontSize: 12,
                padding: "3px 10px",
                borderRadius: 6,
                background: `${activeTier.levelColor}22`,
                border: `1px solid ${activeTier.levelColor}66`,
                color: activeTier.levelColor,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
              }}
            >
              {activeTier.levelBadge}
            </span>
            <span style={{ color: "#64748b", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
              {activeTier.duration}
            </span>
          </div>

          <h3 style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif", marginBottom: 8 }}>
            {activeTier.title}
          </h3>

          <p style={{ color: "#cbd5e1", fontSize: 13, lineHeight: 1.6, maxWidth: 850, marginBottom: 12 }}>
            {activeTier.summary}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#94a3b8", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: "#10b981", fontWeight: 700 }}>Target Roles:</span>
            <span>{activeTier.targetRoles}</span>
          </div>
        </div>

        {/* SECTION 1: CORE TEXTBOOKS */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <BookOpen size={16} color={activeTier.levelColor} />
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'JetBrains Mono', monospace" }}>
              Authoritative Reference Textbooks (In Library)
            </h4>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
            {activeTier.keyTextbooks.map((book) => (
              <div
                key={book.title}
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(148, 163, 184, 0.14)",
                  borderRadius: 10,
                  padding: "14px 16px",
                }}
              >
                <div style={{ color: "#38bdf8", fontSize: 13, fontWeight: 700, marginBottom: 2 }}>
                  📖 {book.title}
                </div>
                <div style={{ color: "#64748b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>
                  by {book.author}
                </div>
                <div style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.4 }}>
                  <strong style={{ color: "#cbd5e1" }}>Deep Focus:</strong> {book.focus}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: CORE PILLARS & PRACTICE TRACKS */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Layers size={16} color={activeTier.levelColor} />
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'JetBrains Mono', monospace" }}>
              Core Knowledge Pillars & Associated Labs
            </h4>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14 }}>
            {activeTier.corePillars.map((pillar) => (
              <div
                key={pillar.title}
                style={{
                  background: "#0b0f19",
                  border: "1px solid rgba(148, 163, 184, 0.16)",
                  borderRadius: 12,
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <h5 style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif" }}>
                      {pillar.title}
                    </h5>
                  </div>
                  <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5, marginBottom: 14 }}>
                    {pillar.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                    {pillar.keySkills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontSize: 10,
                          padding: "2px 7px",
                          borderRadius: 4,
                          background: "rgba(56, 189, 248, 0.1)",
                          border: "1px solid rgba(56, 189, 248, 0.25)",
                          color: "#38bdf8",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCourse(pillar.courseId)}
                  style={{
                    width: "100%",
                    padding: "8px 14px",
                    borderRadius: 8,
                    background: `${activeTier.levelColor}18`,
                    border: `1px solid ${activeTier.levelColor}44`,
                    color: activeTier.levelColor,
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: "'JetBrains Mono', monospace",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = activeTier.levelColor;
                    e.currentTarget.style.color = "#070a12";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${activeTier.levelColor}18`;
                    e.currentTarget.style.color = activeTier.levelColor;
                  }}
                >
                  <span>Open {pillar.title} Track</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: BEGINNER VS ADVANCED MENTALITY INSIGHT */}
        <div
          style={{
            background: "rgba(245, 158, 11, 0.04)",
            border: "1px solid rgba(245, 158, 11, 0.25)",
            borderRadius: 12,
            padding: "20px",
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Zap size={16} color="#f59e0b" />
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
              Architectural Mindset Shift: What Separates Basic from Deep Knowledge
            </h4>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            <div style={{ background: "rgba(0,0,0,0.3)", padding: "14px", borderRadius: 8, borderLeft: "3px solid #ef4444" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#f87171", fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
                ❌ THE SURFACE / BASIC APPROACH
              </div>
              <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                {activeTier.beginnerVsAdvancedInsight.beginnerApproach}
              </p>
            </div>

            <div style={{ background: "rgba(0,0,0,0.3)", padding: "14px", borderRadius: 8, borderLeft: "3px solid #10b981" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#34d399", fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
                ✓ THE PRODUCTION / ADVANCED APPROACH
              </div>
              <p style={{ color: "#cbd5e1", fontSize: 12, lineHeight: 1.5, margin: 0 }}>
                {activeTier.beginnerVsAdvancedInsight.advancedMastery}
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 4: CAPSTONE WARGAME */}
        <div
          style={{
            background: "rgba(168, 85, 247, 0.05)",
            border: "1px solid rgba(168, 85, 247, 0.3)",
            borderRadius: 12,
            padding: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Trophy size={16} color="#a855f7" />
              <span style={{ fontSize: 11, fontWeight: 700, color: "#c084fc", fontFamily: "'JetBrains Mono', monospace" }}>
                TIER CAPSTONE WARGAME PROJECT
              </span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif", marginBottom: 4 }}>
              {activeTier.capstoneWargame.title}
            </div>
            <p style={{ color: "#94a3b8", fontSize: 12, maxWidth: 700, margin: 0 }}>
              {activeTier.capstoneWargame.deliverable}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectCourse(activeTier.corePillars[0]?.courseId || "linux")}
            style={{
              padding: "10px 20px",
              borderRadius: 8,
              background: "#a855f7",
              color: "#ffffff",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'JetBrains Mono', monospace",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 0 16px rgba(168, 85, 247, 0.4)",
            }}
          >
            Launch Capstone Lab ➔
          </button>
        </div>
      </div>
    </div>
  );
}
