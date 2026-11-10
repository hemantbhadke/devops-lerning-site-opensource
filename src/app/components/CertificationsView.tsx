import { Award, CheckCircle2, ChevronRight, ExternalLink, ShieldCheck, Terminal } from "lucide-react";

type CertificationsViewProps = {
  onSelectCourse: (courseId: string) => void;
};

const CERTS = [
  {
    id: "cka",
    code: "CKA",
    title: "Certified Kubernetes Administrator",
    provider: "Linux Foundation / CNCF",
    level: "Practitioner",
    color: "#06b6d4",
    courseId: "kubernetes",
    description: "Hands-on performance-based exam testing cluster architecture, installation, configuration, networking, storage, troubleshooting, and workloads.",
    domains: [
      { name: "Cluster Architecture, Installation & Configuration", weight: "25%", topics: ["Control plane components", "kubeadm cluster setup", "etcd backup and restore", "Upgrading clusters"] },
      { name: "Workloads & Scheduling", weight: "15%", topics: ["Deployments, DaemonSets, StatefulSets", "ConfigMaps & Secrets", "Resource limits, affinities, taints/tolerations"] },
      { name: "Services & Networking", weight: "20%", topics: ["ClusterIP, NodePort, LoadBalancer", "CoreDNS configuration", "Ingress Controllers", "NetworkPolicies"] },
      { name: "Storage", weight: "10%", topics: ["StorageClasses", "PersistentVolumes & PersistentVolumeClaims", "Volume access modes"] },
      { name: "Troubleshooting", weight: "30%", topics: ["Cluster component failure triage", "Worker node failures", "Pod crash debugging (CrashLoopBackOff)", "Network routing issues"] },
    ],
  },
  {
    id: "cks",
    code: "CKS",
    title: "Certified Kubernetes Security Specialist",
    provider: "Linux Foundation / CNCF",
    level: "Specialist",
    color: "#f43f5e",
    courseId: "devsecops",
    description: "Advanced performance exam validating security skills across Kubernetes build, deployment, and runtime stages.",
    domains: [
      { name: "Cluster Setup & Hardening", weight: "15%", topics: ["Network security policies", "CIS benchmark auditing", "API server authorization & mTLS", "Restricting access to GUI / dashboard"] },
      { name: "Cluster Hardening", weight: "15%", topics: ["RBAC least-privilege policies", "ServiceAccount token management", "Kubernetes security updates"] },
      { name: "System Hardening", weight: "15%", topics: ["Host OS attack surface reduction", "AppArmor, seccomp profiles", "Restricting root privileges"] },
      { name: "Minimize Microservice Vulnerabilities", weight: "20%", topics: ["Pod Security Standards", "Secret encryption at rest", "Trivy container image scanning", "Multi-tenancy isolation"] },
      { name: "Supply Chain Security", weight: "20%", topics: ["Base image signing with Cosign", "Static analysis with Semgrep", "Image vulnerability verification", "Admission controllers (Kyverno/OPA)"] },
      { name: "Monitoring, Logging & Runtime", weight: "15%", topics: ["eBPF threat detection with Falco", "Audit logging & log forwarding", "Investigating compromised pods"] },
    ],
  },
  {
    id: "aws-saa",
    code: "AWS SAA-C03",
    title: "AWS Certified Solutions Architect – Associate",
    provider: "Amazon Web Services",
    level: "Associate",
    color: "#f59e0b",
    courseId: "terraform",
    description: "Validates knowledge of how to design secure, robust, and cost-optimized distributed architectures on AWS.",
    domains: [
      { name: "Design Secure Architectures", weight: "30%", topics: ["IAM policies, roles, and boundaries", "VPC subnets, security groups, NACLs", "AWS KMS key management", "AWS WAF & Shield protection"] },
      { name: "Design Resilient Architectures", weight: "26%", topics: ["Multi-AZ VPC designs", "Auto Scaling & Elastic Load Balancing", "S3 lifecycle policies and replication", "Route 53 DNS routing policies"] },
      { name: "Design High-Performing Architectures", weight: "24%", topics: ["Compute optimization (EC2, ECS, EKS, Lambda)", "Database engines (RDS Multi-AZ, Aurora, DynamoDB)", "CloudFront caching and global accelerators"] },
      { name: "Design Cost-Optimized Architectures", weight: "20%", topics: ["Savings Plans & Spot Instances", "S3 storage tiers (Glacier/Intelligent-Tiering)", "NAT Gateway vs VPC Endpoints cost reduction"] },
    ],
  },
  {
    id: "terraform-associate",
    code: "TERRAFORM-003",
    title: "HashiCorp Certified: Terraform Associate",
    provider: "HashiCorp",
    level: "Associate",
    color: "#8b5cf6",
    courseId: "terraform",
    description: "Evaluates infrastructure as code concepts, Terraform CLI, modules, state file locking, and Cloud integration.",
    domains: [
      { name: "Understand IaC Concepts", weight: "15%", topics: ["Declarative vs imperative", "Advantages of infrastructure as code", "Idempotency and drift detection"] },
      { name: "Terraform Basics & CLI", weight: "20%", topics: ["init, plan, apply, destroy", "terraform fmt, validate, and taint", "Variables, locals, outputs, count, for_each"] },
      { name: "State Management", weight: "25%", topics: ["State files and locking with DynamoDB", "S3 and remote backend configuration", "terraform state rm, mv, and import"] },
      { name: "Modules & Cloud Operations", weight: "20%", topics: ["Module inputs/outputs and registry use", "Terraform Cloud workspaces", "Sentinel policy-as-code guardrails"] },
      { name: "Debugging & Configuration", weight: "20%", topics: ["TF_LOG logging levels", "Data sources and external providers", "Dependency graph analysis"] },
    ],
  },
];

export default function CertificationsView({ onSelectCourse }: CertificationsViewProps) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 0" }}>
      {/* HEADER BANNER */}
      <div style={{ background: "linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.05))", border: "1px solid rgba(6,182,212,0.25)", borderRadius: 16, padding: "28px 32px", marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.35)", color: "#06b6d4", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, marginBottom: 12 }}>
            <Award size={13} />
            <span>EXAM BLUEPRINTS & CURRICULUM MAPPING</span>
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
            Industry Certification Paths
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 14, maxWidth: 640, lineHeight: 1.6 }}>
            Direct syllabus mappings for CKA, CKS, AWS Solutions Architect, and Terraform Associate. Every domain is backed by dedicated interactive lab scenarios.
          </p>
        </div>
      </div>

      {/* CERTS GRID */}
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {CERTS.map((cert) => (
          <div
            key={cert.id}
            style={{
              background: "#0d1117",
              border: "1px solid rgba(148, 163, 184, 0.16)",
              borderRadius: 14,
              padding: "24px",
              borderTop: `3px solid ${cert.color}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ padding: "3px 8px", borderRadius: 6, background: `${cert.color}22`, border: `1px solid ${cert.color}55`, color: cert.color, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                    {cert.code}
                  </span>
                  <span style={{ color: "#64748b", fontSize: 12 }}>{cert.provider}</span>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif" }}>
                  {cert.title}
                </h3>
              </div>
              <button
                onClick={() => onSelectCourse(cert.courseId)}
                style={{
                  padding: "8px 16px",
                  background: `${cert.color}15`,
                  border: `1px solid ${cert.color}44`,
                  borderRadius: 8,
                  color: cert.color,
                  fontSize: 12,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = cert.color;
                  e.currentTarget.style.color = "#070a12";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${cert.color}15`;
                  e.currentTarget.style.color = cert.color;
                }}
              >
                <Terminal size={13} />
                <span>Practice {cert.code} Labs →</span>
              </button>
            </div>

            <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>
              {cert.description}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
              {cert.domains.map((domain, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "rgba(15, 23, 42, 0.6)",
                    border: "1px solid rgba(148, 163, 184, 0.1)",
                    borderRadius: 10,
                    padding: "14px 16px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 600 }}>{domain.name}</div>
                    <span style={{ padding: "2px 6px", borderRadius: 4, background: "rgba(148, 163, 184, 0.1)", color: cert.color, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                      {domain.weight}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {domain.topics.map((t, tIdx) => (
                      <div key={tIdx} style={{ display: "flex", alignItems: "center", gap: 6, color: "#94a3b8", fontSize: 11 }}>
                        <span style={{ color: cert.color }}>›</span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
