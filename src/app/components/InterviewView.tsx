import { useState } from "react";
import { AlertCircle, ChevronDown, ChevronUp, Code, HelpCircle, Lightbulb, Terminal } from "lucide-react";

type InterviewItem = {
  id: string;
  category: string;
  question: string;
  scenario: string;
  keyPoints: string[];
  investigationSteps: string[];
  commandSnippets: string[];
  architecturalFix: string;
};

const QUESTIONS: InterviewItem[] = [
  {
    id: "k8s-crashloop",
    category: "Kubernetes & Troubleshooting",
    question: "A critical payment pod is in CrashLoopBackOff. How do you systematically diagnose and resolve it in under 5 minutes?",
    scenario: "During peak traffic, production payments begin failing. An alert fires: PaymentGateway-78bdf9-xk92m has restarted 14 times in CrashLoopBackOff.",
    keyPoints: [
      "Distinguish between container-level crashes (exit code 1, 137, 139) vs Kubernetes scheduling/probe issues.",
      "Inspect termination messages and previous container instance logs using kubectl logs --previous.",
      "Check node resource constraints, OOMKilled events, and Secret/ConfigMap mount failures.",
    ],
    investigationSteps: [
      "Run kubectl describe pod <pod_name> -n <ns> and check Last State, Exit Code, and Events table at bottom.",
      "If Exit Code 137: The process was terminated with SIGKILL by Linux OOM killer (memory limit reached).",
      "If Exit Code 1: Application threw an unhandled exception or failed startup check (missing environment variable/secret).",
      "Run kubectl logs <pod_name> -n <ns> --previous to examine the crash stack trace before container died.",
    ],
    commandSnippets: [
      "kubectl describe pod payment-api -n prod | grep -E 'Exit Code|OOMKilled|Reason'",
      "kubectl logs payment-api -n prod --previous --tail=50",
      "kubectl get events -n prod --sort-by='.metadata.creationTimestamp'",
    ],
    architecturalFix: "Tune memory requests and limits to accommodate peak GC heap spikes, configure startup probes with sufficient initialDelaySeconds, and implement graceful SIGTERM handling with connection draining.",
  },
  {
    id: "dns-outage",
    category: "Networking & DNS",
    question: "Pods cannot resolve external APIs or other service names in the cluster. CoreDNS seems healthy. What is the root cause?",
    scenario: "Microservices intermittently fail with 'java.net.UnknownHostException' or 'connection timed out after 5000ms'.",
    keyPoints: [
      "Linux resolver ndots:5 causes up to 4 redundant search queries for every unqualified or single-dot domain.",
      "CoreDNS concurrency limits and conntrack table exhaustion on worker nodes.",
      "Race condition between UDP DNS queries and Linux kernel netfilter conntrack entries.",
    ],
    investigationSteps: [
      "Verify CoreDNS pod logs: kubectl logs -l k8s-app=kube-dns -n kube-system.",
      "Deploy a diagnostic pod: kubectl run test --rm -it --image=infoblox/dnstools -- dig google.com.",
      "Inspect /etc/resolv.conf inside the application pod: note 'options ndots:5'.",
      "Check node kernel conntrack count: sysctl net.netfilter.nf_conntrack_count.",
    ],
    commandSnippets: [
      "kubectl top pods -n kube-system -l k8s-app=kube-dns",
      "kubectl exec -it <app-pod> -- cat /etc/resolv.conf",
      "cat /proc/sys/net/netfilter/nf_conntrack_count",
    ],
    architecturalFix: "Deploy NodeLocal DNSCache (DaemonSet) on every worker node to cache DNS responses locally, reduce ndots to 2 in pod spec dnsConfig, and append a trailing dot to external FQDNs (e.g. api.stripe.com.).",
  },
  {
    id: "zero-downtime-db",
    category: "Databases & Architecture",
    question: "How do you perform a zero-downtime database schema migration (e.g., dropping or renaming columns) in production?",
    scenario: "A legacy column 'user_name' must be split into 'first_name' and 'last_name' across 50 million active records without impacting API availability.",
    keyPoints: [
      "Never execute breaking schema modifications in a single monolithic deployment.",
      "Follow the Expand-Contract (Parallel Run) migration pattern across multiple deployment phases.",
      "Ensure old application pods and new application pods can operate simultaneously during rolling deployment.",
    ],
    investigationSteps: [
      "Phase 1 (Expand): Add new columns 'first_name' and 'last_name' as nullable.",
      "Phase 2 (Dual-Write): Update app code to write to both old and new columns, reading from old column with fallback.",
      "Phase 3 (Backfill): Run a background worker job to backfill legacy records in batches.",
      "Phase 4 (Read New): Switch application reads to new columns only.",
      "Phase 5 (Contract): Remove write to old column, wait 1 release cycle, and drop legacy column safely.",
    ],
    commandSnippets: [
      "ALTER TABLE users ADD COLUMN first_name VARCHAR(100) NULL, ADD COLUMN last_name VARCHAR(100) NULL;",
      "-- Run idempotent batch backfill in chunks with LIMIT and sleep to prevent locking",
      "UPDATE users SET first_name = split_part(user_name, ' ', 1) WHERE first_name IS NULL LIMIT 5000;",
    ],
    architecturalFix: "Implement the Expand/Contract database migration pattern paired with feature flags (LaunchDarkly) and backward-compatible ORM models.",
  },
  {
    id: "cicd-supply-chain",
    category: "DevSecOps & Supply Chain",
    question: "How do you secure your CI/CD delivery pipeline against SolarWinds-style software supply chain attacks?",
    scenario: "An attacker attempts to inject a malicious dependency or tamper with built artifacts between Git push and production deployment.",
    keyPoints: [
      "SLSA (Supply-chain Levels for Software Artifacts) framework compliance.",
      "Immutable build provenance and cryptographic signing with Sigstore/Cosign.",
      "Pinned dependencies with hash verification and isolated, ephemeral runners.",
    ],
    investigationSteps: [
      "Audit GitHub Actions workflow permissions: enforce least privilege (permissions: read-all).",
      "Pin all third-party GitHub Actions to full 40-character commit SHAs instead of mutable branch tags (@v3).",
      "Generate an SBOM (Software Bill of Materials) using Syft or Trivy during the build step.",
      "Sign the resulting container image and SBOM using Cosign with keyless OIDC identity tokens.",
      "Enforce Kubernetes admission control (Kyverno) to reject any image without a verified signature.",
    ],
    commandSnippets: [
      "cosign sign --yes ghcr.io/org/repo:v1.2.0",
      "cosign verify --certificate-identity https://github.com/org/repo/.github/workflows/ci.yml ghcr.io/org/repo:v1.2.0",
      "trivy image --format cyclonedx --output sbom.json ghcr.io/org/repo:v1.2.0",
    ],
    architecturalFix: "Enforce Kyverno or Sigstore Policy Controller in the Kubernetes cluster that blocks pod admission unless the container image has a valid cryptographic signature and SLSA provenance generated by the trusted GitHub Actions OIDC issuer.",
  },
];

export default function InterviewView() {
  const [expandedId, setExpandedId] = useState<string | null>("k8s-crashloop");

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 0" }}>
      {/* HEADER BANNER */}
      <div style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(244,63,94,0.05))", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 16, padding: "28px 32px", marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.35)", color: "#f59e0b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, marginBottom: 12 }}>
            <HelpCircle size={13} />
            <span>REAL-WORLD SRE & PLATFORM ARCHITECTURE</span>
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
            DevOps & SRE Interview Masterclass
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 14, maxWidth: 640, lineHeight: 1.6 }}>
            Senior scenario-based interview questions asked by top engineering teams. Learn how to systematically structure triage steps, triage commands, and production architectural fixes.
          </p>
        </div>
      </div>

      {/* QUESTIONS ACCORDION */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {QUESTIONS.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={item.id}
              style={{
                background: "#0d1117",
                border: `1px solid ${isExpanded ? "rgba(16, 185, 129, 0.4)" : "rgba(148, 163, 184, 0.16)"}`,
                borderRadius: 14,
                overflow: "hidden",
                transition: "border-color 0.15s",
              }}
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                style={{
                  width: "100%",
                  padding: "20px 24px",
                  background: isExpanded ? "rgba(16, 185, 129, 0.04)" : "transparent",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ color: "#10b981", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
                    {item.category}
                  </div>
                  <div style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.question}
                  </div>
                </div>
                <div style={{ color: "#94a3b8", flexShrink: 0 }}>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>

              {isExpanded && (
                <div style={{ padding: "0 24px 24px", borderTop: "1px solid rgba(148, 163, 184, 0.1)" }}>
                  <div style={{ margin: "16px 0", padding: "12px 16px", background: "rgba(56, 189, 248, 0.08)", border: "1px solid rgba(56, 189, 248, 0.2)", borderRadius: 8, color: "#38bdf8", fontSize: 13, lineHeight: 1.5 }}>
                    <strong>Scenario Context:</strong> {item.scenario}
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <div style={{ color: "#f59e0b", fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8, textTransform: "uppercase" }}>
                      Key Architectural Principles:
                    </div>
                    <ul style={{ paddingLeft: 20, color: "#cbd5e1", fontSize: 13, lineHeight: 1.6 }}>
                      {item.keyPoints.map((pt, idx) => (
                        <li key={idx} style={{ marginBottom: 4 }}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <div style={{ color: "#10b981", fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8, textTransform: "uppercase" }}>
                      Systematic Triage Procedure:
                    </div>
                    <ol style={{ paddingLeft: 20, color: "#cbd5e1", fontSize: 13, lineHeight: 1.6 }}>
                      {item.investigationSteps.map((step, idx) => (
                        <li key={idx} style={{ marginBottom: 4 }}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <div style={{ color: "#38bdf8", fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8, textTransform: "uppercase" }}>
                      Diagnostic Commands:
                    </div>
                    <div style={{ background: "#050811", borderRadius: 8, padding: "12px 16px", border: "1px solid rgba(148, 163, 184, 0.15)", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#10b981", overflowX: "auto" }}>
                      {item.commandSnippets.map((cmd, idx) => (
                        <div key={idx} style={{ marginBottom: 4 }}>$ {cmd}</div>
                      ))}
                    </div>
                  </div>

                  <div style={{ background: "rgba(16, 185, 129, 0.06)", border: "1px solid rgba(16, 185, 129, 0.25)", borderRadius: 8, padding: "14px 18px" }}>
                    <div style={{ color: "#10b981", fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                      <Lightbulb size={14} />
                      <span>Permanent Architectural Fix:</span>
                    </div>
                    <div style={{ color: "#e2e8f0", fontSize: 13, lineHeight: 1.6 }}>
                      {item.architecturalFix}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
