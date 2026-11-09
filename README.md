# ⚡ DevSecOps Academy — 168-Day Hands-on Curriculum & Lab Simulator

[![Live Demo](https://img.shields.io/badge/Live%20Demo-hemantbhadke.github.io%2Facademy-amber?style=for-the-badge&logo=google-chrome)](https://hemantbhadke.github.io/academy/)
[![Portfolio](https://img.shields.io/badge/Author-Hemant%20Bhadke-blue?style=for-the-badge&logo=github)](https://hemantbhadke.github.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=for-the-badge&logo=vite)](https://vitejs.dev/)

> An open-source, interactive 168-day engineering curriculum designed to take engineers from zero to production-grade **DevSecOps & Platform Engineers**. Featuring guided daily micro-projects, teacher rubrics, and a browser-based multi-tool terminal sandbox covering Linux, Git, Docker, Kubernetes, Helm, Istio, Terraform, AWS, Azure, Trivy, Semgrep, and MLOps.

---

## 🌟 Key Features

- **📅 168 Structured Daily Lessons & Micro-Projects:** No fluff, no disjointed tutorials. Every day pairs theoretical concepts with real-world operational tasks and deliverable requirements.
- **🖥️ In-Browser Multi-Tool Terminal Simulator:** Safe virtual CLI sandbox with an in-memory virtual filesystem simulating commands for:
  - **Linux & Shell:** `pwd`, `ls`, `cd`, `cat`, `head`, `mkdir`, `touch`, `chmod`, `ps`, `systemctl`, `journalctl`, `apt`, `grep`, `awk`, pipelines
  - **Containers & K8s:** `docker`, `kubectl`, `helm`, `istioctl`
  - **Infrastructure as Code:** `terraform`, `aws`, `az`
  - **DevSecOps Security:** `trivy`, `semgrep`, `vault`, `cosign`
  - **Platform & MLOps:** `argocd`, `mlflow`, `gh`
- **📋 Step-by-Step Guided Practice with 1-Click Copy:** Every day includes 3–5 guided steps with expected output and one-click command copying to eliminate typing friction.
- **🎓 Teacher Review & Rubrics:** Each lesson includes learning objectives, "Why this matters in production", common mistakes and fixes, knowledge-check questions, and rubrics.
- **📊 Evidence-Based Progress Tracking:** Persistent local storage tracks completed days, current track focus, completion percentage, and personal learning goals.
- **⚡ Instant Guest Access:** Zero-friction access for visitors, students, and recruiters to explore the curriculum immediately without mandatory registration.

---

## 🗺️ 6-Month Curriculum Roadmap

| Month | Theme | Focus Areas | Capstone / Deliverable |
|---|---|---|---|
| **Month 1 (Days 1–28)** | **Foundations** | Linux Core, Permissions, Systemd, Networking, Firewalls, Bash Scripting, GitFlow, GitHub Actions CI, AWS Core (VPC, EC2, IAM, S3, CloudWatch) | Self-healing web server on AWS via CloudFormation with automated CloudWatch alarms and log shipping |
| **Month 2 (Days 29–56)** | **Containers** | Docker Engine, Multi-stage builds, Container security & non-root, Docker Compose, ECR, Trivy scanning, Podman, Kubernetes (Pods, ReplicaSets, Deployments, Services, ConfigMaps, Secrets, RBAC, Storage, Helm) | Production 3-tier K8s stack with Helm chart, HPA autoscaling, PVC storage, Ingress TLS, and RBAC policies |
| **Month 3 (Days 57–84)** | **Kubernetes Production** | GitOps with ArgoCD, Argo Rollouts (Canary / Blue-Green), AWS EKS, IRSA least privilege, Karpenter node autoscaling, cert-manager, Kyverno policy enforcement, Istio Service Mesh (mTLS, Kiali, Jaeger, circuit breakers), AWS CodePipeline | End-to-end GitOps pipeline: CodePipeline → ECR → ArgoCD sync → Argo Rollouts canary → CloudWatch observability |
| **Month 4 (Days 85–112)** | **DevSecOps Core** | Shift-Left security, STRIDE threat modeling, SAST (Semgrep, SonarQube), DAST (OWASP ZAP), SCA (Trivy, Snyk), Secrets scanning (TruffleHog, GitGuardian), Supply Chain Security (SLSA, Cosign image signing), Kyverno/OPA admission control, CSPM (Prowler), Incident response | Automated DevSecOps quality gate rejecting PRs with high CVEs, unverified image signatures, or root container execution |
| **Month 5 (Days 113–140)** | **Observability & SRE** | Prometheus metrics collection, PromQL, Grafana dashboarding, Alertmanager routing, OpenTelemetry instrumentation, Distributed tracing with Jaeger, Chaos Engineering (Chaos Mesh), SRE SLIs, SLOs, and Error Budgets | Full observability stack with custom SLO dashboards, burn-rate alerting, automated runbooks, and chaos experiment verification |
| **Month 6 (Days 141–168)** | **Platform & Capstone** | MLOps foundations (MLflow experiment tracking, KubeFlow serving), Internal Developer Platforms (Backstage golden paths), Crossplane infrastructure composition, Multi-cloud Terraform, Final Capstone platform | **Production DevSecOps Platform:** Multi-tier cloud infrastructure, automated GitOps delivery, comprehensive security gates, and SRE monitoring |

---

## 💻 Tech Stack

- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS + Radix UI Primitives + Custom dark design tokens
- **Icons:** Lucide React
- **Build Tool:** Vite 6
- **Storage:** Client-side HTML5 LocalStorage (portable & zero-server requirement)

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js (>= 20 LTS)
- `pnpm` (>= 9) or `npm`

### Installation

```bash
# Clone repository
git clone https://github.com/hemantbhadke/devops-lerning-site-opensource.git
cd devops-lerning-site-opensource

# Install dependencies
pnpm install
# or: npm install

# Start local development server
pnpm dev
# or: npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
# Build optimized static bundle
pnpm build
# or: npm run build

# Preview build locally
pnpm preview
```

The output bundle is generated in the `dist/` folder, ready for deployment to GitHub Pages, Vercel, Netlify, or any static web server.

---

## 🔗 Integrated with Hemant Bhadke's Portfolio

This open-source learning academy is integrated as a flagship interactive lab within Hemant Bhadke's engineering portfolio:
- **Live Academy:** [https://hemantbhadke.github.io/academy/](https://hemantbhadke.github.io/academy/)
- **Main Portfolio:** [https://hemantbhadke.github.io](https://hemantbhadke.github.io)

---

## 👤 Author

**Hemant Bhadke**  
*Cloud & DevOps Engineer (Pune, India)*  
- 🌐 Portfolio: [hemantbhadke.github.io](https://hemantbhadke.github.io)
- 🐙 GitHub: [@hemantbhadke](https://github.com/hemantbhadke)
- 💼 LinkedIn: [linkedin.com/in/hemantrbhadke](https://www.linkedin.com/in/hemantrbhadke)
- 📧 Email: [hemantrbhadke@gmail.com](mailto:hemantrbhadke@gmail.com)

---

## 📄 License

This project is open-source under the [MIT License](LICENSE). Contributions, issues, and feature suggestions are always welcome!
