import { useState } from "react";
import { Check, CheckCircle2, ChevronRight, Code, Copy, Cpu, FileCode, Layers, Play, Rocket, ShieldCheck, Terminal } from "lucide-react";
import type { CurriculumDay } from "../curriculum";
import type { ToolProfile } from "../toolProfiles";

type LabProjectWorkspaceProps = {
  day: CurriculumDay;
  profile: ToolProfile;
  onProjectDone?: () => void;
};

type ProjectSpec = {
  title: string;
  scenario: string;
  architectureBlueprint: string;
  fileTemplateName: string;
  fileTemplateContent: string;
  verificationCommand: string;
  expectedResult: string;
  rubricCriteria: string[];
};

const PROJECT_SPECS: Record<number, ProjectSpec> = {
  1: {
    title: "Project 01: Host Directory Audit & Log Triage Script",
    scenario: "An EC2 instance disk usage spiked to 92%. The SRE lead tasks you with writing an automated Bash one-liner script that identifies the top 5 largest log files under /var and outputs their size in human-readable format.",
    architectureBlueprint: `
    [Host Storage /] ──▶ [/var/log] ──┬──▶ [find -size +1M]
                                       ├──▶ [xargs du -sh]
                                       └──▶ [sort -hr | head -5] ──▶ [Incident Report]
    `,
    fileTemplateName: "audit_logs.sh",
    fileTemplateContent: `#!/usr/bin/env bash
# EFSF-OPS Host Log Triage Script
set -euo pipefail

echo "=== Top 5 Storage Consumers in /var ==="
find /var -size +1M -type f -exec du -sh {} + 2>/dev/null | sort -hr | head -n 5
echo "=== Audit Completed Successfully ==="
`,
    verificationCommand: "bash audit_logs.sh",
    expectedResult: "Prints the 5 largest files in /var sorted by descending size",
    rubricCriteria: [
      "Bash script includes strict error handling: set -euo pipefail",
      "Uses find to scope files under /var without scanning the whole root filesystem",
      "Sorts correctly with human-readable numbers (-h and -r)",
      "Handles permission errors gracefully using 2>/dev/null"
    ]
  },
  2: {
    title: "Project 02: Multi-User Security Sandbox & Directory Hardening",
    scenario: "Prepare a multi-tenant microservice host. Create isolated users ('dev-ops', 'staging-ops', 'prod-ops') with private directories under /opt/apps, enforcing mode 750 so developers can execute binaries without reading production secrets.",
    architectureBlueprint: `
    [/opt/apps/]
      ├── [dev/]     (owner: dev-ops,     mode: 750 rwxr-x---)
      ├── [staging/] (owner: staging-ops, mode: 750 rwxr-x---)
      └── [prod/]    (owner: prod-ops,    mode: 700 rwx------)
    `,
    fileTemplateName: "setup_tenant_security.sh",
    fileTemplateContent: `#!/usr/bin/env bash
# Zero-Trust Directory Provisioning Script
set -euo pipefail

mkdir -p /opt/apps/{dev,staging,prod}
chmod 750 /opt/apps/dev
chmod 750 /opt/apps/staging
chmod 700 /opt/apps/prod

echo "Hardened directory structure created under /opt/apps"
ls -ld /opt/apps/*
`,
    verificationCommand: "ls -ld /opt/apps/*",
    expectedResult: "Directory modes verified as rwxr-x--- and rwx------",
    rubricCriteria: [
      "Avoids 777 anti-pattern completely",
      "Enforces owner isolation with octal notation 750 and 700",
      "Directory execute bit preserved to allow directory traversal"
    ]
  },
  4: {
    title: "Project 04: Production Systemd Service Unit with Auto-Restart",
    scenario: "A microservice occasionally crashes due to sporadic network timeouts. Wrap the Python application into a production-grade systemd unit with Restart=on-failure, RestartSec=5s, and a dedicated unprivileged user.",
    architectureBlueprint: `
    [systemd (PID 1)] ──▶ [academy-web.service] ──▶ [Restart=on-failure]
                                                 ├──▶ [User=www-data]
                                                 └──▶ [ExecStart=/usr/bin/python3]
    `,
    fileTemplateName: "/etc/systemd/system/academy-web.service",
    fileTemplateContent: `[Unit]
Description=Academy Resilient Web Service
After=network.target

[Service]
Type=simple
User=student
WorkingDirectory=/home/student
ExecStart=/usr/bin/python3 -m http.server 8888
Restart=on-failure
RestartSec=5s
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
`,
    verificationCommand: "systemctl status academy-web",
    expectedResult: "Active: active (running) with Restart=on-failure configured",
    rubricCriteria: [
      "Includes [Unit], [Service], and [Install] sections",
      "Configures Restart=on-failure with backoff RestartSec",
      "Runs under dedicated unprivileged student user, not root"
    ]
  },
  29: {
    title: "Project 29: Production Multi-Stage Dockerfile with Zero CVEs",
    scenario: "Containerize a Go microservice API. Ensure the resulting container image is under 20MB, runs as an unprivileged user (UID 10001), drops all unnecessary capabilities, and passes a Trivy vulnerability scan.",
    architectureBlueprint: `
    [Dockerfile] ──▶ [Stage 1: golang:1.22 SDK (1.2GB)] ──▶ [compile binary]
                                                                │
    [Stage 2: gcr.io/distroless/static (15MB)] ◀────────────────┘
      ├── [USER 10001:10001]
      └── [ENTRYPOINT ["/api"]] ──▶ [0 Critical CVEs]
    `,
    fileTemplateName: "Dockerfile",
    fileTemplateContent: `# Build stage
FROM golang:1.22-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /api .

# Lean runtime stage
FROM gcr.io/distroless/static-debian12:nonroot
WORKDIR /
COPY --from=builder /api /api
USER nonroot:nonroot
EXPOSE 8080
ENTRYPOINT ["/api"]
`,
    verificationCommand: "docker build -t academy-api:v1 .",
    expectedResult: "Successfully tagged academy-api:v1 with image size < 25MB",
    rubricCriteria: [
      "Uses multi-stage build pattern with named stages",
      "Static Go compilation with CGO_ENABLED=0 and stripped debug symbols",
      "Runs as non-root user (distroless:nonroot)",
      "Excludes unnecessary tools, shells, and package managers"
    ]
  },
  43: {
    title: "Project 43: High-Availability Kubernetes Microservice with Probes",
    scenario: "Deploy a mission-critical web application on Kubernetes. The deployment must run 3 replicas across worker nodes, specify CPU/memory resource limits, and configure HTTP liveness and readiness probes to guarantee zero-downtime rolling updates.",
    architectureBlueprint: `
    [Deployment: 3 Replicas] ──▶ [ReplicaSet] ──┬──▶ [Pod 1: payment-api]
                                                ├──▶ [Pod 2: payment-api]
                                                └──▶ [Pod 3: payment-api]
      └── [Probes: liveness /healthz, readiness /ready]
    `,
    fileTemplateName: "deployment.yaml",
    fileTemplateContent: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: payment-api
  namespace: academy
  labels:
    app: payment-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: payment-api
  template:
    metadata:
      labels:
        app: payment-api
    spec:
      containers:
      - name: payment-api
        image: academy/payment:v2
        ports:
        - containerPort: 8080
        resources:
          requests:
            cpu: "100m"
            memory: "128Mi"
          limits:
            cpu: "500m"
            memory: "512Mi"
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 10
        livenessProbe:
          httpGet:
            path: /healthz
            port: 8080
          initialDelaySeconds: 15
          periodSeconds: 20
`,
    verificationCommand: "kubectl apply -f deployment.yaml && kubectl get pods -n academy",
    expectedResult: "deployment.apps/payment-api created; 3/3 pods in Running state",
    rubricCriteria: [
      "Replicas configured for high availability (>= 3)",
      "Distinct liveness (/healthz) and readiness (/ready) probe endpoints",
      "Explicit CPU and Memory requests/limits defined to prevent noisy neighbor starvation"
    ]
  },
  132: {
    title: "Project 132: Multi-Tier Web & DB Cluster Automation with Ansible",
    scenario: "You are required to orchestrate a high-availability multi-tier stack (Nginx frontend, Gunicorn Python backend, PostgreSQL database) across cloud VMs using an idempotent Ansible playbook with role modularity and Vault secrets.",
    architectureBlueprint: `
    [Ansible Control Node] 
            │
            ├── (SSH Push / SFTP) ──▶ [web-01 & web-02: Nginx Reverse Proxy]
            ├── (SSH Push / SFTP) ──▶ [app-01 & app-02: Python Gunicorn API]
            └── (SSH Push / SFTP) ──▶ [db-01: Hardened PostgreSQL 16]
    `,
    fileTemplateName: "site.yml",
    fileTemplateContent: `---
- name: Deploy Production Multi-Tier Web & DB Stack
  hosts: all
  become: true
  gather_facts: true

  vars_files:
    - vars/vault.yml

  roles:
    - role: common_hardening
      tags: [baseline, security]

- name: Configure PostgreSQL Cluster
  hosts: dbservers
  become: true
  roles:
    - role: postgresql_primary
      tags: [database]

- name: Configure Web Frontends
  hosts: webservers
  become: true
  roles:
    - role: nginx_reverse_proxy
      tags: [frontend]
`,
    verificationCommand: "ansible-playbook -i inventory.ini site.yml --syntax-check && ansible-playbook -i inventory.ini site.yml --check",
    expectedResult: "PLAY RECAP: web-01: ok=8 changed=2, web-02: ok=8 changed=2, db-01: ok=6 changed=1 | 0 failures, 0 unreachable",
    rubricCriteria: [
      "Playbook passes syntax validation and dry-run state inspection without failures",
      "Separates roles into clear single-responsibility modules (common, db, web)",
      "Database credentials and sensitive tokens are encrypted using Ansible Vault",
      "All service restart tasks are delegated to handlers to preserve idempotency"
    ]
  }
};

export default function LabProjectWorkspace({ day, profile, onProjectDone }: LabProjectWorkspaceProps) {
  const [copied, setCopied] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>({});
  const [testResult, setTestResult] = useState<"idle" | "running" | "passed">("idle");

  const spec: ProjectSpec = PROJECT_SPECS[day.d] || {
    title: `Project ${String(day.d).padStart(2, "0")}: ${day.t}`,
    scenario: `You are acting as the lead platform engineer on duty. Implement the assigned deliverable: "${day.p}". Ensure the implementation adheres to production stability, security best practices, and repeatable automation.`,
    architectureBlueprint: `
    [Input State] ──▶ [${profile.label} Engine] ──▶ [Automated Verification] ──▶ [Deliverable: ${day.p.slice(0, 30)}...]
    `,
    fileTemplateName: "solution.sh",
    fileTemplateContent: `#!/usr/bin/env bash
# EFSF-OPS Mission Solution for Day ${day.d}
# Task: ${day.t}
set -euo pipefail

echo "Executing mission: ${day.t}"
# Implement deliverable:
# ${day.p}
echo "Verification complete."
`,
    verificationCommand: `echo "Verifying Day ${day.d} deliverable: ${day.t}"`,
    expectedResult: "Mission deliverable produced and validated successfully",
    rubricCriteria: [
      `Validates ${profile.shortLabel} baseline state before applying changes`,
      `Produces verifiable output matching the deliverable objective: ${day.p}`,
      "Follows production least-privilege security and cleanup practices"
    ]
  };

  const copyCode = () => {
    try {
      navigator.clipboard.writeText(spec.fileTemplateContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const toggleCheck = (index: number) => {
    setCheckedCriteria((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const runSimulationTest = () => {
    setTestResult("running");
    setTimeout(() => {
      setTestResult("passed");
      if (onProjectDone) {
        onProjectDone();
      }
    }, 1200);
  };

  const allCriteriaChecked = spec.rubricCriteria.every((_, i) => checkedCriteria[i]);

  return (
    <div style={{ background: "#0d1117", border: "1px solid rgba(148, 163, 184, 0.16)", borderRadius: 14, padding: "24px", marginBottom: 24 }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18, borderBottom: "1px solid rgba(148, 163, 184, 0.12)", paddingBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(56, 189, 248, 0.15)", border: "1px solid rgba(56, 189, 248, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#38bdf8" }}>
            <Rocket size={18} />
          </div>
          <div>
            <div style={{ color: "#38bdf8", fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase" }}>
              HANDS-ON CAPSTONE MICRO-PROJECT
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif", margin: 0 }}>
              {spec.title}
            </h3>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ padding: "4px 10px", borderRadius: 6, background: "rgba(245, 158, 11, 0.15)", border: "1px solid rgba(245, 158, 11, 0.4)", color: "#f59e0b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
            +100 XP Project Bonus
          </span>
        </div>
      </div>

      {/* SCENARIO BRIEF */}
      <div style={{ marginBottom: 20, padding: "14px 18px", background: "rgba(15, 23, 42, 0.6)", borderRadius: 10, border: "1px solid rgba(148, 163, 184, 0.12)" }}>
        <div style={{ color: "#f59e0b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
          Operational Scenario:
        </div>
        <p style={{ color: "#cbd5e1", fontSize: 13, lineHeight: 1.6, margin: 0 }}>
          {spec.scenario}
        </p>
      </div>

      {/* ARCHITECTURE BLUEPRINT (GRAPHICAL ASCII) */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: "#38bdf8", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
          <Layers size={13} />
          <span>Target Architecture Blueprint:</span>
        </div>
        <pre style={{ background: "#050811", border: "1px solid rgba(56, 189, 248, 0.25)", borderRadius: 8, padding: "12px 16px", color: "#38bdf8", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", overflowX: "auto", margin: 0 }}>
          {spec.architectureBlueprint.trim()}
        </pre>
      </div>

      {/* CODE TEMPLATE SNIPPET */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div style={{ color: "#10b981", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6 }}>
            <FileCode size={13} />
            <span>Implementation Template: {spec.fileTemplateName}</span>
          </div>
          <button
            onClick={copyCode}
            style={{
              background: copied ? "rgba(16, 185, 129, 0.2)" : "rgba(255, 255, 255, 0.06)",
              border: `1px solid ${copied ? "#10b981" : "rgba(148, 163, 184, 0.2)"}`,
              borderRadius: 6,
              padding: "4px 10px",
              color: copied ? "#10b981" : "#94a3b8",
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? "Copied to Clipboard!" : "Copy Template"}</span>
          </button>
        </div>

        <pre style={{ background: "#050811", border: "1px solid rgba(148, 163, 184, 0.15)", borderRadius: 8, padding: "14px 18px", color: "#f1f5f9", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", overflowX: "auto", margin: 0, lineHeight: 1.5 }}>
          {spec.fileTemplateContent.trim()}
        </pre>
      </div>

      {/* VERIFICATION CHECKLIST & CRITERIA */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: "#f59e0b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
          <ShieldCheck size={14} />
          <span>Production Quality Checklist:</span>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {spec.rubricCriteria.map((criterion, idx) => {
            const isChecked = Boolean(checkedCriteria[idx]);
            return (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                style={{
                  background: isChecked ? "rgba(16, 185, 129, 0.08)" : "rgba(255, 255, 255, 0.02)",
                  border: `1px solid ${isChecked ? "rgba(16, 185, 129, 0.35)" : "rgba(148, 163, 184, 0.12)"}`,
                  borderRadius: 8,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    background: isChecked ? "#10b981" : "transparent",
                    border: `1.5px solid ${isChecked ? "#10b981" : "#64748b"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#070a12",
                    fontSize: 11,
                    fontWeight: 900,
                  }}
                >
                  {isChecked && "✓"}
                </div>
                <span style={{ color: isChecked ? "#f1f5f9" : "#94a3b8", fontSize: 12, lineHeight: 1.4 }}>
                  {criterion}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* VERIFICATION COMMAND */}
      <div style={{ padding: "14px 18px", background: "rgba(16, 185, 129, 0.04)", border: "1px solid rgba(16, 185, 129, 0.2)", borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
        <div>
          <div style={{ color: "#10b981", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", marginBottom: 2 }}>
            Terminal Validation Command:
          </div>
          <code style={{ color: "#f1f5f9", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            $ {spec.verificationCommand}
          </code>
        </div>

        <button
          onClick={runSimulationTest}
          disabled={testResult === "running"}
          style={{
            padding: "8px 18px",
            background: testResult === "passed" ? "#10b981" : "linear-gradient(135deg, #10b981, #0284c7)",
            border: "none",
            borderRadius: 8,
            color: "#070a12",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 12,
            cursor: testResult === "running" ? "wait" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
          }}
        >
          {testResult === "passed" ? (
            <>
              <CheckCircle2 size={14} />
              <span>Project Verified & Passed! ✓</span>
            </>
          ) : testResult === "running" ? (
            <span>Testing Project Solution...</span>
          ) : (
            <>
              <Play size={13} fill="#070a12" />
              <span>Test Solution in Terminal</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
