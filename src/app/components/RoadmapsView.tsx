import { CheckCircle2, ChevronRight, Compass, Flame, Layers, Milestone, Terminal } from "lucide-react";

type RoadmapsViewProps = {
  doneDays: Record<number, boolean>;
  onSelectCourse: (courseId: string) => void;
};

const PHASES = [
  {
    month: 1,
    title: "Month 1 — Core Foundations",
    focus: "Linux internals, advanced Bash scripting, computer networking, and basic AWS cloud foundations.",
    days: "Days 1–28",
    color: "#f59e0b",
    skills: ["linux", "networking", "shell-scripting", "terraform"],
    milestones: [
      "Navigate and manage Linux filesystems, permissions, and systemd units",
      "Author strict, modular Bash automation scripts with trap error handling",
      "Diagnose DNS, firewall rules with iptables, and socket listeners with ss",
      "Deploy self-healing web workloads via AWS CLI and CloudFormation",
    ],
  },
  {
    month: 2,
    title: "Month 2 — Containerization & Images",
    focus: "Docker architecture, multi-stage builds, container security, Compose, and registry hygiene.",
    days: "Days 29–56",
    color: "#38bdf8",
    skills: ["docker", "python-devops"],
    milestones: [
      "Master multi-stage Dockerfiles to minimize attack surface and image size",
      "Enforce non-root execution, read-only rootfs, and Trivy CVE scanning",
      "Orchestrate 3-tier microservices with Docker Compose and healthchecks",
      "Build automated CI pipelines pushing signed container images to ECR",
    ],
  },
  {
    month: 3,
    title: "Month 3 — Kubernetes Production",
    focus: "Workloads, internal networking, persistent storage, RBAC, Helm package management, and GitOps.",
    days: "Days 57–84",
    color: "#06b6d4",
    skills: ["kubernetes", "gitops", "istio"],
    milestones: [
      "Architect declarative Deployments, StatefulSets, and DaemonSets",
      "Configure Ingress, CoreDNS, ClusterIP, and network policies",
      "Author reusable enterprise Helm charts with values schema validation",
      "Deploy production ArgoCD GitOps pipelines with automated sync",
    ],
  },
  {
    month: 4,
    title: "Month 4 — DevSecOps & Security Hardening",
    focus: "Shift-left static analysis, vulnerability scanning, dynamic secrets, runtime eBPF, and supply chain.",
    days: "Days 85–112",
    color: "#f43f5e",
    skills: ["devsecops"],
    milestones: [
      "Integrate SAST (Semgrep) and SCA (Trivy) into pre-commit and CI gates",
      "Deploy HashiCorp Vault for dynamic secrets and transit encryption",
      "Detect runtime privilege escalations with Falco and eBPF kernel probes",
      "Sign container images with Sigstore/Cosign and verify SLSA provenance",
    ],
  },
  {
    month: 5,
    title: "Month 5 — Observability & SRE Reliability",
    focus: "Metrics, logs, traces, SLOs, Prometheus, Grafana, Loki, Jaeger, and OpenTelemetry.",
    days: "Days 113–140",
    color: "#10b981",
    skills: ["observability"],
    milestones: [
      "Define actionable SLIs/SLOs and error budgets that matter to business",
      "Scrape and query metrics in PromQL and create Grafana executive dashboards",
      "Unify logs, traces, and metrics into OpenTelemetry Collector pipelines",
      "Conduct blameless post-mortems and chaos engineering experiments",
    ],
  },
  {
    month: 6,
    title: "Month 6 — MLOps & Platform Engineering",
    focus: "MLflow, KServe model serving, Backstage developer portals, Crossplane, and enterprise capstone.",
    days: "Days 141–168",
    color: "#a855f7",
    skills: ["mlops", "platform"],
    milestones: [
      "Deploy reproducible ML pipelines with MLflow and data versioning via DVC",
      "Serve high-throughput models on Kubernetes with KServe and scale-to-zero",
      "Build an Internal Developer Platform (IDP) with Backstage and Crossplane",
      "Deliver the end-to-end multi-cloud production DevSecOps Capstone",
    ],
  },
];

export default function RoadmapsView({ doneDays, onSelectCourse }: RoadmapsViewProps) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 0" }}>
      {/* HEADER BANNER */}
      <div style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(56,189,248,0.05))", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 16, padding: "28px 32px", marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.35)", color: "#10b981", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, marginBottom: 12 }}>
            <Compass size={13} />
            <span>EXECUTIVE 6-MONTH CAREER TRACK</span>
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
            The DevSecOps & Platform Engineer Roadmap
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 14, maxWidth: 640, lineHeight: 1.6 }}>
            A rigorous, sequenced progression from terminal fundamentals to enterprise Kubernetes, zero-trust security pipelines, OpenTelemetry observability, and autonomous MLOps platform engineering.
          </p>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "#0d1117", border: "1px solid rgba(148,163,184,0.18)", borderRadius: 12, padding: "14px 20px", textAlign: "center" }}>
            <div style={{ color: "#10b981", fontSize: 24, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace" }}>168</div>
            <div style={{ color: "#94a3b8", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em" }}>Daily Labs</div>
          </div>
          <div style={{ background: "#0d1117", border: "1px solid rgba(148,163,184,0.18)", borderRadius: 12, padding: "14px 20px", textAlign: "center" }}>
            <div style={{ color: "#38bdf8", fontSize: 24, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace" }}>6</div>
            <div style={{ color: "#94a3b8", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em" }}>Milestones</div>
          </div>
        </div>
      </div>

      {/* ROADMAP TIMELINE */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {PHASES.map((phase) => (
          <div
            key={phase.month}
            style={{
              background: "#0d1117",
              border: "1px solid rgba(148, 163, 184, 0.16)",
              borderRadius: 14,
              padding: "24px",
              borderLeft: `4px solid ${phase.color}`,
              transition: "transform 0.15s, border-color 0.15s",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <span style={{ color: phase.color, fontSize: 12, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
                    {phase.days}
                  </span>
                  <span style={{ color: "#64748b" }}>•</span>
                  <span style={{ color: "#94a3b8", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>PHASE 0{phase.month}</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif" }}>
                  {phase.title}
                </h3>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {phase.skills.map((skillId) => (
                  <button
                    key={skillId}
                    onClick={() => onSelectCourse(skillId)}
                    style={{
                      background: "rgba(148, 163, 184, 0.08)",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      borderRadius: 6,
                      padding: "4px 10px",
                      color: "#94a3b8",
                      fontSize: 11,
                      fontFamily: "'JetBrains Mono', monospace",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = phase.color;
                      e.currentTarget.style.borderColor = phase.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#94a3b8";
                      e.currentTarget.style.borderColor = "rgba(148, 163, 184, 0.2)";
                    }}
                  >
                    <span>{skillId}</span>
                    <ChevronRight size={11} />
                  </button>
                ))}
              </div>
            </div>

            <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6, marginBottom: 18 }}>
              {phase.focus}
            </p>

            <div style={{ background: "rgba(15, 23, 42, 0.6)", borderRadius: 10, padding: "14px 18px", border: "1px solid rgba(148, 163, 184, 0.1)" }}>
              <div style={{ color: "#64748b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", marginBottom: 10, letterSpacing: "0.08em" }}>
                Key Technical Competencies:
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 10 }}>
                {phase.milestones.map((m, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckCircle2 size={14} color={phase.color} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ color: "#e2e8f0", fontSize: 12, lineHeight: 1.5 }}>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
