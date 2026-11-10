import type { CurriculumDay } from "./curriculum";

export type ToolCommand = {
  command: string;
  purpose: string;
  output: string;
};

export type ToolProfile = {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  description: string;
  environment: string;
  concepts: Array<{ title: string; body: string }>;
  commands: ToolCommand[];
};

export const TOOL_PROFILES: ToolProfile[] = [
  {
    id: "linux",
    label: "Linux & Networking",
    shortLabel: "Linux",
    color: "#f59e0b",
    description: "Linux administration, Bash, networking, services, permissions, and troubleshooting.",
    environment: "Ubuntu practice host",
    concepts: [
      { title: "Inspect before changing", body: "Collect state, logs, identity, and configuration before applying a fix." },
      { title: "Least privilege", body: "Run services and users with only the access required for their role." },
      { title: "Automate repeatably", body: "Scripts should be safe to run more than once and return useful exit codes." },
    ],
    commands: [
      { command: "pwd", purpose: "Confirm the current working directory.", output: "/home/student" },
      { command: "ls -la /var/log", purpose: "Inspect system logs and permissions.", output: "drwxr-xr-x root root .\n-rw-r----- root adm auth.log\n-rw-r----- root adm syslog" },
      { command: "ps aux", purpose: "Inspect running processes and resource use.", output: "USER PID %CPU %MEM COMMAND\nroot 1 0.0 0.1 /sbin/init\nstudent 733 0.0 0.2 bash" },
      { command: "systemctl status academy-web", purpose: "Check the state of a managed service.", output: "● academy-web.service\nLoaded: loaded; enabled\nActive: active (running)" },
    ],
  },
  {
    id: "git",
    label: "Git & CI/CD",
    shortLabel: "Git + CI",
    color: "#ec4899",
    description: "Git workflows, pull requests, GitHub Actions, AWS CodePipeline, and release automation.",
    environment: "Git repository and CI runner",
    concepts: [
      { title: "Small traceable changes", body: "Focused commits make reviews, rollbacks, and incident analysis safer." },
      { title: "Protected delivery", body: "Automated tests and policy checks should gate changes before deployment." },
      { title: "Immutable artifacts", body: "Build once, identify by digest or version, and promote the same artifact." },
    ],
    commands: [
      { command: "git status", purpose: "Inspect branch and working-tree state.", output: "On branch feature/academy-lab\nnothing to commit, working tree clean" },
      { command: "git log --oneline -5", purpose: "Review recent commit history.", output: "a82d103 add deployment checks\n65bc209 test health endpoint\n11ef052 initialize service" },
      { command: "git branch --all", purpose: "List local and remote branches.", output: "* feature/academy-lab\n  main\n  remotes/origin/main" },
      { command: "gh run list", purpose: "Inspect recent GitHub Actions runs.", output: "completed success CI main\ncompleted success Security Scan main\ncompleted failure CI feature/api" },
    ],
  },
  {
    id: "cloud",
    label: "AWS, Azure & Terraform",
    shortLabel: "Cloud + IaC",
    color: "#8b5cf6",
    description: "AWS, Azure, Terraform, CloudFormation, identity, networking, and infrastructure automation.",
    environment: "Simulated AWS and Azure subscriptions",
    concepts: [
      { title: "Identity first", body: "Prefer short-lived roles and managed identities over long-lived access keys." },
      { title: "Infrastructure as code", body: "Review, version, test, and reproduce infrastructure through declarative definitions." },
      { title: "Plan before apply", body: "Inspect scope, dependencies, cost, security, and destructive changes before execution." },
    ],
    commands: [
      { command: "aws sts get-caller-identity", purpose: "Verify the active AWS identity before making changes.", output: '{\n  "Account": "123456789012",\n  "Arn": "arn:aws:sts::123456789012:assumed-role/AcademyRole/student"\n}' },
      { command: "az account show", purpose: "Verify the active Azure subscription and tenant.", output: '{\n  "name": "Academy Sandbox",\n  "id": "00000000-0000-0000-0000-000000000000",\n  "state": "Enabled"\n}' },
      { command: "terraform plan", purpose: "Preview infrastructure changes safely.", output: "Plan: 3 to add, 1 to change, 0 to destroy." },
      { command: "terraform state list", purpose: "List resources tracked in Terraform state.", output: "module.network.aws_vpc.main\nmodule.network.aws_subnet.public[0]\nmodule.aks.azurerm_kubernetes_cluster.main" },
    ],
  },
  {
    id: "docker",
    label: "Docker & Containers",
    shortLabel: "Docker",
    color: "#3b82f6",
    description: "Images, containers, registries, Compose, multi-stage builds, scanning, and runtime hardening.",
    environment: "Docker-compatible container host",
    concepts: [
      { title: "Images are immutable", body: "A container adds a writable runtime layer over versioned image layers." },
      { title: "Small trusted bases", body: "Reduce image size and attack surface while keeping required runtime libraries." },
      { title: "Non-root by default", body: "Drop unnecessary privileges, capabilities, and writable filesystem access." },
    ],
    commands: [
      { command: "docker ps", purpose: "List running containers.", output: "CONTAINER ID IMAGE          STATUS         PORTS\n7ac91e2b12f0 academy:v2     Up 8 minutes   0.0.0.0:8080->8080/tcp" },
      { command: "docker images", purpose: "Inspect locally available images and sizes.", output: "REPOSITORY TAG IMAGE ID SIZE\nacademy v2 2a91cd4 78MB\nnginx alpine 8e75cd1 43MB" },
      { command: "docker inspect academy", purpose: "Review runtime configuration and security settings.", output: '[{"Name":"/academy","Config":{"User":"10001"},"State":{"Status":"running"}}]' },
      { command: "docker compose ps", purpose: "Check multi-container application health.", output: "NAME              SERVICE   STATUS\nacademy-web-1     web       running (healthy)\nacademy-db-1      db        running (healthy)" },
    ],
  },
  {
    id: "kubernetes",
    label: "Kubernetes & Helm",
    shortLabel: "Kubernetes",
    color: "#06b6d4",
    description: "Pods, workloads, networking, storage, RBAC, Helm, EKS, AKS, GitOps, and policy.",
    environment: "Three-node academy Kubernetes cluster",
    concepts: [
      { title: "Desired state", body: "Controllers continuously reconcile actual cluster state with declared resources." },
      { title: "Declarative operations", body: "Store reviewed manifests and Helm values rather than relying on manual commands." },
      { title: "Layered diagnosis", body: "Work from workload events to logs, networking, nodes, storage, and control plane." },
    ],
    commands: [
      { command: "kubectl get pods -A", purpose: "Inspect pod state across namespaces.", output: "NAMESPACE  NAME                           READY STATUS  RESTARTS\nacademy    web-74c8d9f67b-k8x2m           1/1   Running 0\nacademy    api-6d9477bb59-q4m2p           1/1   Running 0" },
      { command: "kubectl get deployments -n academy", purpose: "Check deployment readiness.", output: "NAME  READY UP-TO-DATE AVAILABLE\nweb   3/3   3          3\napi   2/2   2          2" },
      { command: "kubectl describe pod web-74c8d9f67b-k8x2m -n academy", purpose: "Review pod configuration and recent events.", output: "Status: Running\nContainers: web\nConditions: Ready=True\nEvents: Successfully pulled image" },
      { command: "helm list -A", purpose: "List Helm releases across the cluster.", output: "NAME      NAMESPACE REVISION STATUS   CHART\nacademy   academy   4        deployed academy-1.3.0" },
    ],
  },
  {
    id: "istio",
    label: "Istio Service Mesh",
    shortLabel: "Istio",
    color: "#60a5fa",
    description: "Envoy sidecars, mTLS, traffic management, resilience, authorization, and mesh observability.",
    environment: "Istio-enabled Kubernetes namespace",
    concepts: [
      { title: "Data and control planes", body: "Istiod distributes configuration while Envoy proxies enforce it on traffic." },
      { title: "Zero-trust service identity", body: "mTLS authenticates workloads and encrypts traffic inside the cluster." },
      { title: "Progressive delivery", body: "Route small traffic percentages and use telemetry before full promotion." },
    ],
    commands: [
      { command: "istioctl proxy-status", purpose: "Check Envoy configuration synchronization.", output: "NAME                                      CDS LDS EDS RDS STATUS\nweb-74c8d9f67b-k8x2m.academy              SYNCED SYNCED SYNCED SYNCED HEALTHY" },
      { command: "istioctl analyze -n academy", purpose: "Validate mesh configuration.", output: "✔ No validation issues found when analyzing namespace: academy." },
      { command: "kubectl get virtualservice -n academy", purpose: "Inspect application traffic-routing resources.", output: "NAME          GATEWAYS             HOSTS\nacademy-web   [academy-gateway]    [academy.example]" },
      { command: "kubectl get peerauthentication -A", purpose: "Check mesh mTLS policy.", output: "NAMESPACE    NAME       MODE\nistio-system default    STRICT" },
    ],
  },
  {
    id: "security",
    label: "DevSecOps & Secrets",
    shortLabel: "Security",
    color: "#f43f5e",
    description: "SAST, SCA, DAST, secrets, Vault, policy, compliance, runtime security, and supply-chain controls.",
    environment: "Security pipeline and Vault sandbox",
    concepts: [
      { title: "Shift left and right", body: "Prevent issues before merge and continue detecting threats at runtime." },
      { title: "Layer controls", body: "Combine identity, scanning, policy, network, runtime, and audit controls." },
      { title: "Protect the supply chain", body: "Generate SBOMs, sign artifacts, verify provenance, and control promotion." },
    ],
    commands: [
      { command: "trivy image academy:v2", purpose: "Scan an image for vulnerabilities and secrets.", output: "academy:v2\nTotal: 0 CRITICAL, 1 HIGH, 3 MEDIUM\nSecrets: 0" },
      { command: "semgrep scan --config auto", purpose: "Run static analysis against source code.", output: "Scan completed: 0 blocking findings, 2 informational findings." },
      { command: "vault status", purpose: "Check Vault initialization and seal state.", output: "Initialized true\nSealed false\nVersion 1.17.2\nStorage raft" },
      { command: "cosign verify academy:v2", purpose: "Verify an image signature before deployment.", output: "Verification for academy:v2 --\nThe signatures were verified against the specified public key." },
    ],
  },
  {
    id: "sre",
    label: "SRE & Observability",
    shortLabel: "SRE",
    color: "#10b981",
    description: "Metrics, logs, traces, SLOs, alerting, incident response, chaos engineering, and reliability.",
    environment: "Prometheus and observability stack",
    concepts: [
      { title: "Measure user outcomes", body: "Build SLIs around availability, latency, correctness, and durability." },
      { title: "Alert on action", body: "Page only when a human must act and include context for diagnosis." },
      { title: "Learn from failure", body: "Use blameless reviews to improve systems, tests, and operational readiness." },
    ],
    commands: [
      { command: "promtool check rules alerts.yml", purpose: "Validate Prometheus recording and alert rules.", output: "Checking alerts.yml\nSUCCESS: 4 rules found" },
      { command: "curl localhost:9090/-/healthy", purpose: "Check Prometheus health.", output: "Prometheus Server is Healthy." },
      { command: "kubectl get servicemonitors -A", purpose: "Inspect Kubernetes metric-scrape configuration.", output: "NAMESPACE  NAME              AGE\nacademy    academy-services  14d" },
      { command: "k6 run smoke.js", purpose: "Run a repeatable performance test.", output: "checks: 100.00% ✓\nhttp_req_failed: 0.00%\nhttp_req_duration p(95)=148ms" },
    ],
  },
  {
    id: "mlops",
    label: "MLOps & Data",
    shortLabel: "MLOps",
    color: "#a78bfa",
    description: "MLflow, Kubeflow, KServe, DVC, Feast, Airflow, model monitoring, and secure model delivery.",
    environment: "Local MLOps platform sandbox",
    concepts: [
      { title: "Reproducibility", body: "Version code, data, environment, parameters, metrics, and model artifacts." },
      { title: "Continuous evaluation", body: "Validate quality and drift before and after model deployment." },
      { title: "Controlled promotion", body: "Move models through review stages with lineage and rollback evidence." },
    ],
    commands: [
      { command: "mlflow experiments list", purpose: "List tracked machine-learning experiments.", output: "Experiment ID  Name\n0              Default\n1              fraud-detection" },
      { command: "dvc status", purpose: "Check whether data and pipeline outputs are reproducible.", output: "Data and pipelines are up to date." },
      { command: "kubectl get inferenceservices -A", purpose: "Inspect KServe model endpoints.", output: "NAMESPACE NAME        READY URL\nml        fraud-v2    True  http://fraud-v2.ml.example" },
      { command: "airflow dags list", purpose: "List orchestrated data and model workflows.", output: "dag_id               paused\ntrain_and_promote    False\nmonitor_drift        False" },
    ],
  },
  {
    id: "platform",
    label: "Platform Engineering",
    shortLabel: "Platform",
    color: "#f97316",
    description: "Backstage, Crossplane, Argo CD, advanced IaC, multi-cloud platforms, and capstone delivery.",
    environment: "Internal developer platform sandbox",
    concepts: [
      { title: "Golden paths", body: "Provide secure, supported defaults that reduce cognitive load for developers." },
      { title: "Self-service with guardrails", body: "Automate common workflows while policy controls risky choices." },
      { title: "Platform as a product", body: "Measure adoption, developer experience, reliability, and delivery outcomes." },
    ],
    commands: [
      { command: "argocd app list", purpose: "Inspect GitOps-managed applications.", output: "NAME          CLUSTER  NAMESPACE STATUS  HEALTH\nacademy-web   in-cluster academy Synced Healthy" },
      { command: "kubectl get compositions", purpose: "List Crossplane platform abstractions.", output: "NAME                     XR-KIND          AGE\nxdatabases.platform.io   XDatabase        30d" },
      { command: "backstage-cli repo lint", purpose: "Validate a Backstage plugin or application repository.", output: "Lint completed successfully. 0 errors." },
      { command: "terraform plan", purpose: "Preview platform infrastructure changes.", output: "Plan: 6 to add, 2 to change, 0 to destroy." },
    ],
  },
  {
    id: "ansible",
    label: "Ansible Automation & Configuration",
    shortLabel: "Ansible",
    color: "#ef4444",
    description: "Agentless infrastructure automation, playbooks, roles, handlers, and inventory management.",
    environment: "Ansible control node (Linux 6.x / Python 3.12)",
    concepts: [
      { title: "Idempotency", body: "Playbooks can run repeatedly without altering system state when no changes are needed." },
      { title: "Agentless Architecture", body: "Ansible pushes configuration over standard SSH with SFTP/SCP, needing no background daemon on targets." },
      { title: "Declarative State", body: "Define desired machine state using YAML tasks rather than imperative shell scripts." },
    ],
    commands: [
      { command: "ansible --version", purpose: "Verify Ansible core engine and Python runtime.", output: "ansible [core 2.16.4]\n  python version = 3.12.3\n  jinja version = 3.1.2\n  libyaml = True" },
      { command: "ansible all -m ping -i inventory.ini", purpose: "Execute ad-hoc ping module to verify SSH reachability across hosts.", output: "web-01 | SUCCESS => {\n    \"ansible_facts\": {\n        \"discovered_interpreter_python\": \"/usr/bin/python3\"\n    },\n    \"changed\": false,\n    \"ping\": \"pong\"\n}\ndb-01 | SUCCESS => {\n    \"changed\": false,\n    \"ping\": \"pong\"\n}" },
      { command: "ansible-playbook -i inventory.ini site.yml --check", purpose: "Dry-run syntax and state check before applying playbook changes.", output: "PLAY [Configure Multi-Tier Cluster] *****************************\nTASK [Gathering Facts] ********************************************\nok: [web-01]\nok: [db-01]\nTASK [nginx : Install latest Nginx package] **********************\nchanged: [web-01]\nPLAY RECAP ********************************************************\nweb-01 : ok=2 changed=1 unreachable=0 failed=0\ndb-01  : ok=1 changed=0 unreachable=0 failed=0" },
      { command: "ansible-vault view group_vars/all/vault.yml", purpose: "Inspect AES-256 encrypted production credentials securely.", output: "Vault password:\ndatabase_password: \"SuperSecretTekkadan2026!\"\napi_jwt_secret: \"a8f9d0c2e4b671...\"" },
    ],
  },
];

const findProfile = (id: string) => TOOL_PROFILES.find((profile) => profile.id === id) || TOOL_PROFILES[0];

export const getToolProfile = (day: CurriculumDay): ToolProfile => {
  const text = `${day.t} ${day.p}`.toLowerCase();

  if (day.d <= 14) return findProfile("linux");
  if (day.d <= 21) return findProfile("git");
  if (day.d <= 28) return findProfile("cloud");
  if (day.d <= 42) return findProfile("docker");
  if (day.d <= 71) return findProfile("kubernetes");
  if (day.d <= 78) return findProfile("istio");
  if (day.d <= 84) return findProfile("git");
  if (day.d <= 105) return findProfile("security");
  if (day.d <= 112) return findProfile("sre");
  if (day.d <= 126) return findProfile("mlops");
  if (day.d <= 133) return findProfile("platform");
  if (day.d <= 140) return findProfile("cloud");

  if (/(ansible|playbook|inventory|ansible-vault|ansible-galaxy|ansible role)/.test(text)) return findProfile("ansible");

  if (/(istio|service mesh|kiali|jaeger|envoy|mtls)/.test(text)) return findProfile("istio");
  if (/(terraform|cloudformation|azure|multi-cloud|vpc|ec2|s3|cloudwatch|lambda|serverless|finops|disaster recovery)/.test(text)) return findProfile("cloud");
  if (/(mlflow|kubeflow|kserve|model deployment|dvc|feast|airflow|mlops|machine learning|data drift)/.test(text)) return findProfile("mlops");
  if (/(docker|container|podman|compose|ecr|image scanning|trivy)/.test(text)) return findProfile("docker");
  if (/(kubernetes|k8s|kubectl|helm|eks|aks|argocd|argo |karpenter|cert-manager|kyverno|crossplane|cilium)/.test(text)) return findProfile("kubernetes");
  if (/(aws|iam)/.test(text)) return findProfile("cloud");
  if (/(vault|security|sast|sca|dast|semgrep|gitleaks|falco|secrets|slsa|sops|compliance|guardduty|threat|incident)/.test(text)) return findProfile("security");
  if (/(sre|slo|sli|observability|prometheus|grafana|loki|opentelemetry|alert|chaos|performance|k6)/.test(text)) return findProfile("sre");
  if (/(git|github actions|codepipeline|codedeploy|codebuild|ci\/cd|pull request)/.test(text)) return findProfile("git");
  return findProfile("platform");
};

export const getTrackCount = (profileId: string, curriculum: CurriculumDay[]) =>
  curriculum.filter((day) => getToolProfile(day).id === profileId).length;

export const simulateToolCommand = (command: string, profile: ToolProfile) => {
  const normalized = command.trim().replace(/\s+/g, " ");
  const exact = profile.commands.find((item) => item.command === normalized);
  if (exact) return exact.output;

  const globalMatch = TOOL_PROFILES.flatMap((item) => item.commands).find((item) => item.command === normalized);
  if (globalMatch) return globalMatch.output;

  if (normalized.startsWith("docker ")) return "Docker sandbox: command accepted. Use docker ps, docker images, docker inspect academy, or docker compose ps for detailed simulated output.";
  if (normalized.startsWith("kubectl ")) return "Kubernetes sandbox: request completed against context academy-cluster.";
  if (normalized.startsWith("terraform ")) return "Terraform sandbox: configuration loaded successfully. No real infrastructure was changed.";
  if (normalized.startsWith("aws ")) return "AWS sandbox: request completed with assumed role AcademyRole. No real cloud resources were changed.";
  if (normalized.startsWith("az ")) return "Azure sandbox: request completed in subscription Academy Sandbox. No real cloud resources were changed.";
  if (normalized.startsWith("istioctl ")) return "Istio sandbox: mesh configuration is valid and proxies are synchronized.";
  if (normalized.startsWith("helm ")) return "Helm sandbox: operation completed against the academy namespace.";
  if (normalized.startsWith("git ") || normalized.startsWith("gh ")) return "Git sandbox: command completed in the academy repository.";
  if (normalized.startsWith("vault ")) return "Vault sandbox: request completed using the academy training policy.";
  if (normalized.startsWith("argocd ")) return "Argo CD sandbox: application is Synced and Healthy.";
  if (/^(trivy|semgrep|cosign|k6|mlflow|dvc|airflow|promtool|backstage-cli) /.test(normalized)) return "Training tool sandbox: command completed successfully.";
  return null;
};
