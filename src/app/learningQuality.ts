import type { CurriculumDay } from "./curriculum";
import type { ToolProfile } from "./toolProfiles";

export type LearningGuide = {
  difficulty: "Foundation" | "Practitioner" | "Advanced";
  studyPlan: Array<{ phase: string; time: string; action: string }>;
  prerequisites: string[];
  evidence: string[];
  rubric: Array<{ criterion: string; pass: string }>;
  extension: string;
  teacherNote: string;
};

const TRACK_GUIDANCE: Record<string, {
  prerequisites: string[];
  evidence: string[];
  extension: string;
}> = {
  linux: {
    prerequisites: ["A terminal or the browser sandbox", "Basic understanding of files and commands", "A written record of commands and outcomes"],
    evidence: ["Command history or script", "Relevant output with a short interpretation", "One failure investigated and explained"],
    extension: "Repeat the task in an Ubuntu VM or WSL environment and compare the real output with the simulation.",
  },
  git: {
    prerequisites: ["A local Git repository", "A clear branch and commit strategy", "Understanding of the change being delivered"],
    evidence: ["Focused commit history", "Pipeline or test result", "Rollback or recovery explanation"],
    extension: "Create a pull request with branch protection, required checks, and a documented rollback procedure.",
  },
  cloud: {
    prerequisites: ["Cloud identity and active account verified", "A cost and cleanup plan", "Infrastructure changes reviewed before apply"],
    evidence: ["Plan or change-set output", "Architecture or resource inventory", "Security, cost, and cleanup validation"],
    extension: "Implement the same design in both AWS and Azure, then document identity, networking, and managed-service differences.",
  },
  docker: {
    prerequisites: ["A small application or sample image", "Understanding of ports, processes, and files", "A reproducible build context"],
    evidence: ["Dockerfile or Compose file", "Build and runtime validation", "Image scan and security-hardening notes"],
    extension: "Reduce the image size, run as non-root, use a read-only filesystem, and document every remaining capability.",
  },
  kubernetes: {
    prerequisites: ["A Kubernetes context verified", "Namespace and resource scope understood", "A declarative manifest or Helm chart"],
    evidence: ["Version-controlled manifests", "kubectl validation output", "Events, logs, and health evidence"],
    extension: "Add policy, resource limits, probes, RBAC, network policy, and a rollback test.",
  },
  istio: {
    prerequisites: ["A healthy Kubernetes workload", "Istio sidecars injected", "Baseline traffic and telemetry available"],
    evidence: ["Mesh configuration", "Traffic or security validation", "Before-and-after telemetry"],
    extension: "Run a progressive rollout with mTLS, authorization policy, failure injection, and automated promotion criteria.",
  },
  security: {
    prerequisites: ["Defined assets and trust boundaries", "A safe test target", "Severity and remediation expectations"],
    evidence: ["Tool output with triage", "Remediation commit or configuration", "Verification that the finding is resolved"],
    extension: "Map the control to a threat model and compliance requirement, then automate it as a merge or admission gate.",
  },
  sre: {
    prerequisites: ["A defined user journey", "Baseline telemetry", "A measurable reliability objective"],
    evidence: ["SLI or test result", "Dashboard, query, or alert configuration", "Operational conclusion and next action"],
    extension: "Define an SLO and error budget, trigger a controlled failure, and verify detection, response, and recovery.",
  },
  mlops: {
    prerequisites: ["Versioned code and data references", "A measurable model objective", "A reproducible environment"],
    evidence: ["Experiment parameters and metrics", "Model/data lineage", "Deployment and monitoring validation"],
    extension: "Add quality gates, drift detection, secure serving, canary release, and a documented model rollback.",
  },
  platform: {
    prerequisites: ["A documented developer need", "A supported golden path", "Clear platform ownership and service levels"],
    evidence: ["Versioned platform definition", "Self-service workflow demonstration", "Policy, reliability, and adoption checks"],
    extension: "Test the platform with a second team, collect developer feedback, and improve the golden path based on evidence.",
  },
};

export const getLearningGuide = (day: CurriculumDay, profile: ToolProfile): LearningGuide => {
  const guidance = TRACK_GUIDANCE[profile.id] || TRACK_GUIDANCE.linux;
  const isAssessment = /assessment|capstone|deliverable|final/i.test(`${day.t} ${day.p}`);
  const difficulty = day.d <= 28 ? "Foundation" : day.d <= 112 ? "Practitioner" : "Advanced";

  return {
    difficulty,
    studyPlan: [
      { phase: "Understand", time: "15 min", action: "Read the concepts and explain the system behavior in your own words." },
      { phase: "Practice", time: isAssessment ? "45–60 min" : "25–35 min", action: "Run each guided command, inspect the output, and deliberately test one failure." },
      { phase: "Build", time: isAssessment ? "60–90 min" : "30–45 min", action: `Complete the deliverable: ${day.p}` },
      { phase: "Review", time: "10 min", action: "Save evidence, answer the knowledge checks, and write a short reflection." },
    ],
    prerequisites: guidance.prerequisites,
    evidence: guidance.evidence,
    rubric: [
      { criterion: "Technical correctness", pass: "The implementation works and the learner can explain why." },
      { criterion: "Security and reliability", pass: "Identity, secrets, failure behavior, and least privilege are considered." },
      { criterion: "Evidence", pass: "Commands, output, configuration, and validation are saved and readable." },
      { criterion: "Troubleshooting", pass: "At least one failure is diagnosed from evidence instead of guessed." },
      { criterion: "Communication", pass: "The learner can summarize the design, tradeoffs, and rollback plan." },
    ],
    extension: guidance.extension,
    teacherNote: isAssessment
      ? "This is an assessment day. Do not mark it complete from command output alone; require a working artifact, validation evidence, and a short technical explanation."
      : "The material is sufficient for guided practice, but mastery requires repeating the task in a real local or cloud sandbox and explaining the result without copying the steps.",
  };
};

export const CURRICULUM_SUPPLEMENTS = [
  {
    title: "Azure foundations and AKS",
    track: "Cloud depth gap",
    reason: "The core roadmap is AWS-heavy. Add Entra ID, managed identities, VNets, NSGs, Key Vault, Azure Monitor, ACR, and a complete AKS deployment.",
    outcome: "Deploy the same secure three-tier workload to EKS and AKS and document the operational differences.",
  },
  {
    title: "Terraform state, testing, and policy",
    track: "IaC depth gap",
    reason: "Planning and modules are covered, but state recovery, imports, moved blocks, test frameworks, and policy checks need explicit practice.",
    outcome: "Use remote state, locking, terraform test, checkov/tfsec, import, and a state-recovery exercise.",
  },
  {
    title: "Database and data reliability",
    track: "Platform gap",
    reason: "Production DevSecOps engineers need stronger SQL, migrations, backup/restore, replication, connection pooling, and data-protection practice.",
    outcome: "Operate PostgreSQL with migrations, encrypted backups, point-in-time recovery, monitoring, and a restore drill.",
  },
  {
    title: "Python automation and testing",
    track: "Engineering gap",
    reason: "One Python day is not enough for maintainable automation. Add packaging, type checking, unit tests, API clients, retries, and structured logging.",
    outcome: "Build and test a production-style CLI that safely automates a cloud or Kubernetes workflow.",
  },
  {
    title: "Workload identity and OIDC",
    track: "Security gap",
    reason: "Identity appears throughout the roadmap, but federation across GitHub, AWS, Azure, Kubernetes, and Vault deserves a dedicated end-to-end module.",
    outcome: "Deliver a CI pipeline with short-lived credentials only, least-privilege policies, audit evidence, and no stored cloud keys.",
  },
  {
    title: "Application security engineering",
    track: "AppSec gap",
    reason: "Scanning tools are covered more deeply than secure design and remediation. Add authentication, authorization, session security, API validation, and abuse cases.",
    outcome: "Threat-model and harden a small API, then verify controls with unit, integration, SAST, and DAST tests.",
  },
];
