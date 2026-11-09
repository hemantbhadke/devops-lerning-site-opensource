import { useState, useEffect, useRef } from "react";

const DS = {
  bg:"#0c0d10",surface:"#111318",card:"#16181f",cardHi:"#1c1f28",
  border:"#22252e",borderHi:"#2e3240",
  amber:"#f59e0b",blue:"#3b82f6",emerald:"#10b981",rose:"#f43f5e",
  violet:"#8b5cf6",cyan:"#06b6d4",terminal:"#00ff41",orange:"#f97316",pink:"#ec4899",
  text:"#eceef4",textMid:"#6b7280",textDim:"#3d4150",
  shadowSm:"0 1px 3px rgba(0,0,0,.5)",shadowMd:"0 4px 16px rgba(0,0,0,.6)",
};

/* ══════════════════════════════════════════════════════════════
   168-DAY CURRICULUM  —  Task + Micro-Project for every day
   ══════════════════════════════════════════════════════════ */
const CURRICULUM = [
  // MONTH 1 — FOUNDATIONS (Days 1-28)
  // Week 1 — Linux Core
  {d:1,t:"Install Ubuntu 22 LTS VM or WSL2. Explore filesystem: /, /etc, /var, /home, /tmp",p:"Bash one-liner: find /var -size +1M -type f | xargs du -sh | sort -hr | head -10"},
  {d:2,t:"Users & permissions: useradd, passwd, groups, sudo. chmod, chown, octal notation",p:"Script: create 3 users (dev, staging, prod), set unique permissions on /opt/app directories"},
  {d:3,t:"Processes: ps, top, htop, kill, nice, renice. Background jobs: &, nohup, jobs, fg, bg",p:"Write a script that monitors a process by name and restarts it if it dies (while loop + sleep)"},
  {d:4,t:"Systemd deep dive: systemctl start/stop/enable/disable/status. journalctl -u. Unit files",p:"Create a custom systemd service unit that runs a simple Python HTTP server on port 8888"},
  {d:5,t:"Package management: apt update/upgrade/install/remove. apt-cache. dpkg. Dependencies",p:"Write a bootstrap script that idempotently installs: nginx, curl, vim, git, htop, tree"},
  {d:6,t:"Text processing mastery: grep -E, awk, sed, cut, sort, uniq -c, wc, tr, tee, head, tail",p:"Pipeline: parse /var/log/auth.log, count failed SSH login attempts per IP, show top 5"},
  {d:7,t:"WEEK 1 ASSESSMENT: Shell scripting — variables, loops, functions, conditionals, exit codes",p:"Full script: system health check (disk, memory, CPU, running services) that emails a report"},
  // Week 2 — Networking & Security Basics
  {d:8,t:"SSH hardening: key-based auth, disable PasswordAuthentication, PermitRootLogin no, AllowUsers",p:"Automate SSH setup: generate ed25519 key, push to remote, disable password auth, test login"},
  {d:9,t:"Networking: ip addr, ip route, ss, netstat, ping, traceroute, curl, wget, nc (netcat)",p:"Map your VM's network: document all listening ports, their processes, and whether they should be open"},
  {d:10,t:"iptables: filter/nat/mangle tables, INPUT/OUTPUT/FORWARD chains, rule ordering, ACCEPT/DROP",p:"Firewall ruleset: allow SSH(22), HTTP(80), HTTPS(443). Block all other inbound. Log dropped packets"},
  {d:11,t:"fail2ban: install, configure, jails, bantime, maxretry. Monitor /var/log/auth.log",p:"Simulate 5 failed SSH logins, verify ban in fail2ban-client status sshd, test and unban"},
  {d:12,t:"DNS: how it works, /etc/hosts, /etc/resolv.conf, dig, nslookup, DNS record types (A/CNAME/MX/TXT)",p:"Debug a 'website not reachable' scenario: work through DNS → ping IP → traceroute → check firewall"},
  {d:13,t:"Cron & automation: crontab -e, cron syntax (* * * * *), at, anacron, logrotate",p:"Schedule 3 cron jobs: hourly disk usage log, daily backup script, weekly system update check"},
  {d:14,t:"WEEK 2 ASSESSMENT: Build a monitoring script combining networking + logging + alerting",p:"Script monitors disk, memory, CPU, and failed logins — writes structured log — emails if threshold breached"},
  // Week 3 — Git & Version Control
  {d:15,t:"Git fundamentals: init, clone, add, commit, push, pull, status, log, diff, .gitignore",p:"Create a repo, simulate a feature workflow: branch → commit → push → merge with a merge conflict"},
  {d:16,t:"Branching strategies: GitFlow (main, develop, feature/*, hotfix/*), trunk-based development",p:"Set up a GitFlow repo structure with branch protection rules via .git/hooks/pre-push script"},
  {d:17,t:"Git advanced: rebase vs merge, cherry-pick, stash, reflog, bisect, blame, tag",p:"Use git bisect to find the 'broken commit' in a 10-commit history where a bug was introduced"},
  {d:18,t:"Pull Requests & code review: PR templates, conventional commits, semantic versioning",p:"Write a GitHub PR template and commit-msg hook that enforces conventional commit format"},
  {d:19,t:"GitHub Actions basics: workflow syntax, triggers, jobs, steps, runners, secrets",p:"First pipeline: trigger on push to main → lint code (shellcheck) → run unit tests → notify on failure"},
  {d:20,t:"GitHub Actions: matrix builds, caching (actions/cache), artifacts, environment variables",p:"Matrix pipeline: test your script on ubuntu-20.04, ubuntu-22.04, and ubuntu-24.04 in parallel"},
  {d:21,t:"WEEK 3 ASSESSMENT: Full Git workflow — branching, PRs, hooks, CI pipeline end-to-end",p:"Set up a repo with branch protection, required PR reviews, and a CI pipeline that must pass before merge"},
  // Week 4 — Cloud Fundamentals
  {d:22,t:"AWS core: regions, AZs, VPC, subnets (public/private), IGW, NAT Gateway, route tables",p:"Draw your AWS architecture: VPC with 2 public + 2 private subnets across 2 AZs. Explain every component"},
  {d:23,t:"EC2: instance types, AMIs, key pairs, security groups, user data, instance metadata service",p:"Launch EC2 via AWS CLI: custom VPC, security group (SSH+HTTP), user data installs nginx. Test with curl"},
  {d:24,t:"IAM: users, groups, roles, policies (identity vs resource). Principle of least privilege",p:"Create IAM role for EC2 with S3 read-only access. Launch instance with role. Verify via aws s3 ls"},
  {d:25,t:"S3: buckets, objects, versioning, lifecycle policies, bucket policies, ACLs, encryption",p:"Script: sync local /var/log directory to S3, enable versioning, set lifecycle to Glacier after 30 days"},
  {d:26,t:"CloudWatch: metrics, alarms, logs, dashboards, log insights queries, metric filters",p:"Create CloudWatch alarm: CPU > 80% for 5 min → SNS email notification. Test by stressing the CPU"},
  {d:27,t:"CloudFormation intro: template anatomy (Parameters, Resources, Outputs), YAML vs JSON",p:"CFN template: VPC + public subnet + EC2 + security group. Deploy stack, verify, delete stack"},
  {d:28,t:"MONTH 1 CAPSTONE: Linux + Git + AWS integrated project",p:"CAPSTONE: Deploy a self-healing web server — CFN provisions EC2, user data installs app, CloudWatch alarm auto-recovers on failure, logs ship to CloudWatch Logs"},
  // MONTH 2 — CONTAINERS (Days 29-56)
  // Week 5 — Docker Fundamentals
  {d:29,t:"Docker architecture: daemon, client, registry, images, containers. docker run, ps, stop, rm",p:"Run nginx:alpine, exec into it, modify the default HTML, curl to verify. Document what changed in the container layer"},
  {d:30,t:"Dockerfile: FROM, RUN, COPY, ADD, WORKDIR, ENV, EXPOSE, CMD vs ENTRYPOINT, .dockerignore",p:"Write a Dockerfile for a Node.js/Python app. Run it. Debug 3 intentional errors (wrong base, missing copy, wrong port)"},
  {d:31,t:"Docker layers & caching: how layer caching works, why order matters, layer optimization",p:"Compare two Dockerfiles — one optimized (deps first), one not. Measure rebuild times. Document the difference"},
  {d:32,t:"Multi-stage builds: separate build/runtime stages, reducing image size, production-ready images",p:"Multi-stage Dockerfile: build stage (full SDK) + runtime stage (alpine). Get image under 100MB"},
  {d:33,t:"Docker security: non-root user, read-only filesystem, capabilities, seccomp, --security-opt",p:"Audit a running container: check user, capabilities (docker inspect), add USER directive, re-run as non-root"},
  {d:34,t:"Docker networking: bridge, host, none, custom networks. DNS-based service discovery",p:"3-container app: nginx → node → postgres. All on custom network. Verify name resolution between containers"},
  {d:35,t:"WEEK 5 ASSESSMENT: Production-grade Dockerfile with full security hardening",p:"Deliverable: multi-stage Dockerfile, non-root, .dockerignore, trivy scan (0 HIGH/CRITICAL), size < 80MB"},
  // Week 6 — Docker Compose & Registries
  {d:36,t:"Docker Compose: services, networks, volumes, environment, depends_on, healthcheck",p:"Docker Compose for a 3-tier app (nginx + backend + postgres) with healthchecks and named volumes"},
  {d:37,t:"Compose advanced: profiles, override files, env_file, secrets, build context, replicas",p:"Create dev/prod compose override files. Dev has volume mounts for hot reload, prod uses built images"},
  {d:38,t:"Container registries: Docker Hub, AWS ECR. Push/pull images. Image tagging strategy",p:"Push your app image to ECR: create ECR repo via CLI, docker tag, aws ecr get-login-password, docker push"},
  {d:39,t:"Image scanning: Trivy, Docker Scout. CVE severity levels. Base image selection strategy",p:"Scan 3 different base images (ubuntu, debian-slim, alpine) with trivy. Create a comparison report"},
  {d:40,t:"Podman: rootless containers, daemonless, drop-in Docker replacement, pods concept",p:"Replicate your Docker Compose stack using podman-compose. Verify same network behavior. Note differences"},
  {d:41,t:"Container best practices: 12-factor app, stateless containers, config via environment",p:"Refactor a stateful app into a 12-factor container: externalize all config, make container ephemeral"},
  {d:42,t:"WEEK 6 ASSESSMENT: Full containerized application on ECR with scanning pipeline",p:"DELIVERABLE: App → GitHub Actions → Trivy scan → ECR push. Auto-fail if critical CVEs found"},
  // Week 7 — Kubernetes Foundations
  {d:43,t:"K8s architecture: control plane (API server, etcd, scheduler, controller-manager) + worker nodes",p:"Draw the K8s architecture. Explain what happens when you kubectl apply — step by step through every component"},
  {d:44,t:"Pods, ReplicaSets, Deployments: YAML manifests, kubectl apply/get/describe/delete/logs",p:"Deploy nginx with 3 replicas. Kill one pod manually. Watch ReplicaSet recreate it. Explain why"},
  {d:45,t:"Services: ClusterIP, NodePort, LoadBalancer. Service discovery via DNS (service.namespace.svc.cluster.local)",p:"Deploy a backend + frontend. Frontend calls backend by service name. Verify DNS resolution inside pod"},
  {d:46,t:"ConfigMaps & Secrets: create, reference as env vars and volume mounts. Secret encoding",p:"Refactor an app to read DB credentials from a Secret and app config from a ConfigMap"},
  {d:47,t:"Namespaces, resource limits (requests/limits), LimitRange, ResourceQuota",p:"Create dev/staging namespaces with ResourceQuota (max 4 CPUs, 8Gi RAM). Deploy apps to each"},
  {d:48,t:"Liveness, readiness, startup probes: HTTP, exec, TCP. Importance for rolling deployments",p:"Add all 3 probe types to a deployment. Simulate probe failure. Watch pod restart behavior"},
  {d:49,t:"WEEK 7 ASSESSMENT: Deploy a complete multi-service app on K8s with proper health checks",p:"3-tier app on K8s: each service has probes, resource limits, ConfigMap config, Secret for DB password"},
  // Week 8 — Kubernetes Advanced
  {d:50,t:"RBAC: Roles, ClusterRoles, RoleBindings, ServiceAccounts. Least privilege for pods",p:"Create a ServiceAccount with read-only pod access in one namespace. Verify it can't access other namespaces"},
  {d:51,t:"Persistent storage: PV, PVC, StorageClass, volume types. StatefulSets for databases",p:"Deploy PostgreSQL as a StatefulSet with PVC. Delete pod, verify data persists when pod restarts"},
  {d:52,t:"DaemonSets, Jobs, CronJobs: use cases, completion policies, parallelism",p:"DaemonSet for log collection (fluentd). CronJob for DB backup every hour. Monitor completion"},
  {d:53,t:"Ingress: controllers (nginx-ingress), rules, TLS termination, path-based routing",p:"Deploy 2 services behind one Ingress: /api → backend, / → frontend. Add TLS with self-signed cert"},
  {d:54,t:"HPA & VPA: horizontal/vertical pod autoscaling, custom metrics, KEDA basics",p:"Configure HPA on CPU (70%). Stress test with hey or k6. Watch pods scale up/down in real time"},
  {d:55,t:"Helm: charts, values.yaml, templates, install/upgrade/rollback, chart repositories",p:"Package your 3-tier app as a Helm chart. Deploy to dev and prod with different values files"},
  {d:56,t:"MONTH 2 CAPSTONE: Production K8s stack — RBAC, storage, Helm, autoscaling, Ingress",p:"CAPSTONE: Full production deploy — Helm chart, HPA, PVC for DB, Ingress with TLS, RBAC, all with proper resource limits"},
  // MONTH 3 — KUBERNETES PRODUCTION (Days 57-84)
  {d:57,t:"ArgoCD: GitOps principles, install, App CRD, sync policies, self-healing, drift detection",p:"Install ArgoCD. Create an Application pointing to your GitHub repo. Push a change, watch it auto-deploy"},
  {d:58,t:"ArgoCD: App of Apps pattern, ApplicationSets, multi-cluster management, RBAC",p:"App of Apps: one parent app manages 3 child apps. Modify a child via Git, verify only that child syncs"},
  {d:59,t:"Argo Rollouts: canary deployments, blue/green, analysis templates, traffic splitting",p:"Canary rollout: 10% → 50% → 100%. Add an AnalysisTemplate that checks error rate before promoting"},
  {d:60,t:"AWS EKS: managed control plane, node groups, Fargate profiles, eksctl, EKS add-ons",p:"Create EKS cluster with eksctl. Deploy your Helm chart. Access app via AWS LoadBalancer"},
  {d:61,t:"IRSA (IAM Roles for Service Accounts): OIDC federation, pod-level AWS permissions",p:"Configure IRSA for a pod to read from S3. Verify: pod can read S3 but EC2 node role cannot"},
  {d:62,t:"AWS Load Balancers: ALB Ingress Controller, NLB, target groups, health checks",p:"Deploy AWS Load Balancer Controller. Create Ingress with ALB annotations. Test path-based routing"},
  {d:63,t:"EKS networking: VPC CNI, security groups for pods, network policies, Calico",p:"Apply NetworkPolicy: frontend can reach backend, nothing can reach database directly except backend"},
  {d:64,t:"WEEK 9 REVIEW: EKS production checklist — IRSA, network policies, load balancing, monitoring",p:"Audit your EKS cluster against AWS EKS best practices checklist. Fix all gaps. Document findings"},
  {d:65,t:"Cluster Autoscaler vs Karpenter: node-level scaling, provisioners, spot instance handling",p:"Configure Karpenter provisioner for spot instances. Load test app. Watch nodes provision and deprovision"},
  {d:66,t:"K8s secrets management: Vault Agent Injector, External Secrets Operator, Sealed Secrets",p:"Deploy External Secrets Operator. Create ExternalSecret referencing AWS Secrets Manager. Rotate secret"},
  {d:67,t:"Kubernetes operators: CRDs, controllers, operator-sdk, kubebuilder concepts",p:"Use an existing operator (e.g., cert-manager). Create a Certificate CRD resource. Inspect how operator reacts"},
  {d:68,t:"cert-manager: automated TLS, Let's Encrypt, ClusterIssuer, Certificate, DNS01 challenges",p:"Install cert-manager. Create ClusterIssuer with Let's Encrypt staging. Auto-issue cert for your Ingress"},
  {d:69,t:"Policy enforcement: OPA Gatekeeper, Kyverno. Admission controllers, ConstraintTemplates",p:"Kyverno policy: require all pods to have resource limits. Deploy a pod without limits — it should be rejected"},
  {d:70,t:"K8s troubleshooting: systematic debugging (pod → node → network → storage), common errors",p:"Create and solve 5 K8s failures: ImagePullBackOff, CrashLoopBackOff, OOMKilled, Pending (no resources), NetworkPolicy block"},
  {d:71,t:"WEEK 10 ASSESSMENT: Advanced K8s — GitOps + policy + secrets + autoscaling",p:"DELIVERABLE: ArgoCD managing app + Kyverno enforcing policies + ESO for secrets + Karpenter scaling"},
  {d:72,t:"Istio service mesh: install, sidecar injection, DestinationRules, VirtualServices",p:"Install Istio. Deploy sample app. Verify Envoy sidecar injected. Traffic route: 90% v1, 10% v2"},
  {d:73,t:"Istio mTLS: PeerAuthentication, STRICT mode, certificate rotation, service identity",p:"Enable STRICT mTLS across all services. Verify with: istioctl x describe pod. Try to bypass — observe failure"},
  {d:74,t:"Istio observability: Kiali, Jaeger distributed tracing, Prometheus/Grafana integration",p:"Open Kiali dashboard. Trace a request through 3 services in Jaeger. Identify the slowest service hop"},
  {d:75,t:"Istio resilience: circuit breakers, retries, timeouts, fault injection, OutlierDetection",p:"Configure circuit breaker. Inject 50% failure. Observe circuit open/close in Kiali. Client gets fallback"},
  {d:76,t:"Istio security: AuthorizationPolicy (JWT auth), RequestAuthentication, RBAC at mesh level",p:"Protect /api/admin with JWT. Request without token → 403. Request with valid token → 200"},
  {d:77,t:"Service mesh alternatives: Linkerd, Cilium (eBPF-based), Consul Connect — tradeoffs",p:"Deploy Linkerd alongside Istio demo. Compare resource overhead, latency impact, configuration complexity"},
  {d:78,t:"WEEK 11 ASSESSMENT: Full Istio service mesh — mTLS + traffic management + observability",p:"DELIVERABLE: All services with mTLS, canary via VirtualService, JWT auth on admin endpoints, Jaeger traces"},
  {d:79,t:"AWS CodePipeline: stages, actions, artifacts, S3 artifact store, cross-region",p:"Build CodePipeline: CodeCommit → CodeBuild (test+build) → CodeDeploy (deploy to EC2/ECS)"},
  {d:80,t:"AWS CodeDeploy: appspec.yml, lifecycle hooks, Blue/Green on ECS, rolling on EC2",p:"Blue/Green ECS deployment: new task definition → CodeDeploy shifts traffic → rollback if error rate > 5%"},
  {d:81,t:"AWS CodeBuild: buildspec.yml, build environments, caching, ECR integration, reports",p:"CodeBuild pipeline: build Docker image → trivy scan → push to ECR → fail if critical CVE"},
  {d:82,t:"CloudFormation advanced: nested stacks, StackSets, change sets, drift detection, CDK intro",p:"Convert your monolithic CFN template into 3 nested stacks (networking, security, application)"},
  {d:83,t:"AWS SAM & Lambda: function, event sources, SAM template, local testing with sam local",p:"Lambda function triggered by S3 upload: process the file, write results to DynamoDB, log to CloudWatch"},
  {d:84,t:"MONTH 3 CAPSTONE: Full AWS CI/CD pipeline with EKS + GitOps + CodePipeline",p:"CAPSTONE: CodePipeline builds Docker → ECR → triggers ArgoCD sync → Argo Rollouts canary deploy → CloudWatch monitoring"},
  // MONTH 4 — DEVSECOPS CORE (Days 85-112)
  {d:85,t:"DevSecOps philosophy: shift-left security, SSDLC, threat modeling (STRIDE), attack surface",p:"STRIDE analysis on your app: identify 2 threats per category, document mitigations for each"},
  {d:86,t:"SAST tools: Semgrep, Bandit (Python), gosec (Go), ESLint security rules. CI integration",p:"Run Semgrep on your codebase. Fix top 5 findings. Add semgrep to GitHub Actions — fail on HIGH severity"},
  {d:87,t:"SCA (Software Composition Analysis): Snyk, Grype, OWASP Dependency-Check, SBOM",p:"Generate SBOM with syft. Scan with grype. Compare findings with trivy. Produce unified report"},
  {d:88,t:"Secrets scanning: git-secrets, trufflehog, gitleaks. Pre-commit hooks, CI enforcement",p:"Install gitleaks pre-commit hook. Create a test commit with a fake API key — verify it's blocked"},
  {d:89,t:"DAST: OWASP ZAP, nikto, nuclei. Scanning a running application for vulnerabilities",p:"Run ZAP baseline scan on a deliberately vulnerable app (DVWA/OWASP Juice Shop). Triage findings"},
  {d:90,t:"Container security: Image hardening, Falco runtime security, syscall monitoring",p:"Install Falco. Trigger alerts by exec-ing into a running container, reading sensitive files, spawning shell"},
  {d:91,t:"WEEK 13 ASSESSMENT: Full security pipeline — SAST + SCA + secrets scan + DAST",p:"DELIVERABLE: One PR triggers SAST (semgrep) + SCA (grype) + secrets (gitleaks) + container scan (trivy)"},
  {d:92,t:"HashiCorp Vault: install, KV secrets engine, AppRole auth, dynamic secrets (database)",p:"Vault AppRole: app authenticates with role_id+secret_id, reads DB creds, creds expire in 1 hour"},
  {d:93,t:"Vault PKI secrets engine: internal CA, issue certificates, auto-renewal with cert-manager",p:"Create internal PKI. Issue cert for your service. Auto-rotate via cert-manager Vault issuer"},
  {d:94,t:"Vault policies, audit logging, seal/unseal, KMS auto-unseal, high availability",p:"Configure AWS KMS auto-unseal. Simulate Vault pod restart. Verify it unseals automatically. Review audit logs"},
  {d:95,t:"AWS Secrets Manager, Parameter Store: rotation, cross-account access, Lambda rotation",p:"Store RDS password in Secrets Manager. Configure auto-rotation Lambda. Verify app picks up new password"},
  {d:96,t:"AWS IAM advanced: SCPs, permission boundaries, IAM conditions, cross-account roles",p:"Create SCP that prevents any account in an OU from launching instances outside us-east-1 or eu-west-1"},
  {d:97,t:"AWS security services: GuardDuty, Security Hub, Inspector, Macie, Detective",p:"Enable GuardDuty. Simulate threat (unusual API call from unknown IP). Observe finding in Security Hub"},
  {d:98,t:"WEEK 14 ASSESSMENT: Zero-trust security stack — Vault + GuardDuty + IRSA + Falco",p:"DELIVERABLE: App reads secrets from Vault via K8s auth, GuardDuty enabled, Falco alerting, network policies"},
  {d:99,t:"SLSA framework: supply chain security levels, provenance, build integrity, signing",p:"Add cosign image signing to CI pipeline. Verify signature before deployment. Set policy enforcement"},
  {d:100,t:"SOPS: secrets encryption in Git, age vs PGP, integration with ArgoCD, kustomize",p:"Encrypt all K8s secrets with SOPS+age. Commit encrypted secrets to Git. ArgoCD decrypts on deploy"},
  {d:101,t:"Compliance as Code: AWS Config rules, custom Config rules, remediation actions",p:"Config rule: all S3 buckets must have versioning. Auto-remediation Lambda enables versioning if not set"},
  {d:102,t:"GDPR, SOC2, HIPAA, PCI-DSS: what DevOps teams need to know. Controls mapping",p:"Map your current infrastructure against SOC2 CC6 (Logical Access) controls. Document gaps"},
  {d:103,t:"Incident response: runbooks, playbooks, blameless postmortems, RCA templates",p:"Write a runbook for: app is down, database is unreachable, certificate expired, secrets were leaked"},
  {d:104,t:"Chaos engineering: principles, Chaos Monkey, Chaos Mesh, LitmusChaos, blast radius",p:"Run 3 Chaos Mesh experiments: pod failure, network delay, CPU stress. Document system behavior"},
  {d:105,t:"WEEK 15 ASSESSMENT: Incident simulation + chaos engineering + security compliance",p:"Game day: run chaos experiments on production-like env, trigger incident response playbook, write postmortem"},
  {d:106,t:"SRE principles: SLOs, SLIs, SLAs, error budgets, toil reduction, reliability engineering",p:"Define SLOs for your app: availability (99.9%), latency (p95 < 200ms). Create Prometheus rules to track them"},
  {d:107,t:"Advanced monitoring: RED method (Rate/Errors/Duration), USE method, golden signals",p:"Implement all 4 golden signals for your app using Prometheus. Create Grafana dashboard with alerts"},
  {d:108,t:"Distributed tracing: OpenTelemetry, Jaeger, Zipkin, trace sampling, correlation IDs",p:"Instrument your app with OpenTelemetry SDK. View traces in Jaeger. Find the slowest database query"},
  {d:109,t:"Log management at scale: EFK stack, Loki+Grafana, log aggregation patterns, parsing",p:"Deploy Loki+Promtail. Query logs with LogQL. Create alert rule: > 10 errors/minute triggers notification"},
  {d:110,t:"Alerting best practices: alert fatigue, multi-window burn rates, PagerDuty/OpsGenie integration",p:"Implement multi-window SLO burn rate alert (5min + 1hr). Send to Slack. Tune to eliminate false positives"},
  {d:111,t:"Cost optimization: AWS Cost Explorer, right-sizing, spot instances, savings plans, FinOps",p:"Audit your AWS spend. Identify top 3 cost savings. Implement one: right-size an instance or use spot"},
  {d:112,t:"MONTH 4 CAPSTONE: Full DevSecOps platform — security + SRE + observability",p:"CAPSTONE: App with full observability (traces+logs+metrics), SLO alerts, Vault secrets, Falco runtime, chaos tested"},
  // MONTH 5 — MLOPS (Days 113-140)
  {d:113,t:"MLOps overview: ML lifecycle, model drift, reproducibility, Kubeflow vs MLflow vs Vertex",p:"Map ML lifecycle onto DevOps: data prep → train → evaluate → deploy → monitor. Identify automation points"},
  {d:114,t:"Python for DevOps: pandas, boto3, kubernetes client, requests, yaml/json parsing, CLI tools",p:"Python script: query CloudWatch metrics, identify instances with CPU > 80% for 1hr, tag them for review"},
  {d:115,t:"MLflow: experiment tracking, logging metrics/params/artifacts, model registry, stages",p:"Train 5 variants of a model with different hyperparams. Log all to MLflow. Promote best to Production stage"},
  {d:116,t:"MLflow model serving: mlflow models serve, REST API, batch scoring, containerization",p:"Serve your MLflow model as a Docker container. Call it with curl. Verify prediction response format"},
  {d:117,t:"Kubeflow: components, pipelines, notebooks, KFServing (KServe), experiments",p:"Install Kubeflow Pipelines. Build a 3-step pipeline: data prep → train → evaluate. Run via dashboard"},
  {d:118,t:"Feature stores: Feast, Tecton. Feature engineering, serving layer, point-in-time correctness",p:"Set up Feast. Define 3 feature views. Retrieve historical features for training, online features for serving"},
  {d:119,t:"WEEK 17 ASSESSMENT: End-to-end ML pipeline with tracking and serving",p:"DELIVERABLE: MLflow tracked training → best model registered → deployed as K8s service via KServe → tested"},
  {d:120,t:"Model deployment patterns: A/B testing, shadow mode, canary, champion/challenger",p:"Deploy 2 model versions: 90% traffic to v1 (champion), 10% to v2 (challenger). Compare prediction metrics"},
  {d:121,t:"Data versioning: DVC, data lineage, reproducible pipelines, Git + DVC workflow",p:"Use DVC to version a dataset and model artifacts. Roll back to previous version. Verify reproducibility"},
  {d:122,t:"ML model monitoring: data drift (evidently), model performance degradation, alerting",p:"Set up Evidently to monitor prediction drift. Simulate drift by shifting input data distribution. Fire alert"},
  {d:123,t:"ML security: adversarial attacks, model inversion, training data poisoning, securing APIs",p:"Test your model API against: null inputs, extreme values, injection attempts. Add input validation middleware"},
  {d:124,t:"Terraform for ML infrastructure: SageMaker, GPU instances, S3 data pipelines, Glue",p:"Terraform module: S3 data bucket + SageMaker notebook + IAM roles + CloudWatch monitoring. Deploy it"},
  {d:125,t:"Airflow: DAGs, operators, sensors, task dependencies, XCom, production deployment",p:"Airflow DAG: download data → validate → train model → evaluate → deploy if accuracy > 90%"},
  {d:126,t:"WEEK 18 ASSESSMENT: Production ML platform — DVC + Feast + monitoring + Airflow",p:"DELIVERABLE: Full ML pipeline with DVC versioning, Feast features, Evidently monitoring, Airflow orchestration"},
  {d:127,t:"Crossplane: K8s-native infrastructure, providers, composite resources, XRDs",p:"Crossplane: create XRD that provisions RDS + ElastiCache as a single 'database' composite resource"},
  {d:128,t:"eBPF & Cilium: kernel-level networking, observability without sidecars, L7 policies",p:"Install Cilium. Replace kube-proxy. Set L7 HTTP policy (only GET /api/public allowed). Verify with Hubble"},
  {d:129,t:"Platform engineering: Internal Developer Platform (IDP), Backstage, golden paths",p:"Deploy Backstage. Add your K8s cluster as a catalog entity. Create a Software Template for a new service"},
  {d:130,t:"GitOps at scale: Flux, multi-tenant ArgoCD, repo strategies (mono-repo vs poly-repo)",p:"Compare mono-repo vs poly-repo GitOps: set up both patterns, document pros/cons from experience"},
  {d:131,t:"Advanced Terraform: modules, workspaces, remote state, Terragrunt, Atlantis",p:"Refactor IaC into reusable modules (vpc, eks, rds). Use Terragrunt for DRY config across environments"},
  {d:132,t:"Ansible deep dive: roles, inventory, vault, dynamic inventory, molecule testing",p:"Ansible role to harden a Linux server: sshd config, fail2ban, unattended upgrades. Test with Molecule"},
  {d:133,t:"WEEK 19 ASSESSMENT: Platform engineering + advanced IaC + eBPF networking",p:"DELIVERABLE: Backstage with K8s catalog, Crossplane database XRD, Cilium L7 policy, Terragrunt modules"},
  {d:134,t:"Serverless DevOps: Lambda, API Gateway, SAM vs CDK, serverless observability, cold starts",p:"Serverless pipeline: API Gateway → Lambda → DynamoDB. Add X-Ray tracing. Optimize cold start to < 500ms"},
  {d:135,t:"Multi-cloud: Azure AKS vs AWS EKS, GCP GKE. Cloud-agnostic tooling (Terraform, K8s)",p:"Deploy same Helm chart to EKS and local kind cluster. Document what changed and what was portable"},
  {d:136,t:"Edge computing: CloudFront, Lambda@Edge, Cloudflare Workers, K3s for edge",p:"Lambda@Edge: add security headers + JWT validation at CloudFront edge. Measure latency improvement"},
  {d:137,t:"Disaster recovery: RTO/RPO, backup strategies, cross-region failover, GameDay exercises",p:"Design and test DR: simulate region failure, failover database to read replica, update DNS. Measure RTO"},
  {d:138,t:"Finops & cloud cost engineering: tagging strategy, showback/chargeback, cost anomaly alerts",p:"Implement full tagging strategy (env/team/project). Set up Cost Anomaly Detection with $50 threshold alert"},
  {d:139,t:"Interview preparation intensive: system design, behavioral questions, live coding practice",p:"Mock system design: design a URL shortener at 100K req/sec. Draw architecture, justify every choice"},
  {d:140,t:"MONTH 5 CAPSTONE: MLOps platform on K8s with full DevSecOps toolchain",p:"CAPSTONE: Airflow orchestrates ML pipeline → MLflow tracks → KServe deploys → Evidently monitors → Backstage catalogs"},
  // MONTH 6 — CAPSTONE (Days 141-168)
  {d:141,t:"Capstone planning: architecture design, tech stack decisions, project scope definition",p:"Write a 1-page architecture decision record (ADR) for your capstone platform. Justify every tool choice"},
  {d:142,t:"Infrastructure: Terraform/Crossplane provisions EKS cluster, VPC, RDS, ElastiCache",p:"Provision full infrastructure with Terraform. Use remote state in S3 with DynamoDB locking. Test plan/apply/destroy"},
  {d:143,t:"Platform layer: ArgoCD + Istio + Vault + cert-manager + External Secrets Operator",p:"Bootstrap all platform components via App of Apps pattern. Document bootstrap order and dependencies"},
  {d:144,t:"CI/CD: GitHub Actions multi-stage pipeline with SAST, SCA, secrets scan, image signing",p:"Complete pipeline: lint→SAST(semgrep)→SCA(grype)→test→build→sign(cosign)→push ECR→ArgoCD sync"},
  {d:145,t:"Security hardening: Kyverno policies, Falco rules, network policies, SOPS secrets",p:"Security audit: run kube-score on all manifests. Fix all CRITICAL findings. Add missing policies"},
  {d:146,t:"Observability: Prometheus+Grafana+Loki+Jaeger full stack with SLO dashboards",p:"Create SLO dashboard in Grafana: availability, p95 latency, error rate. Set up multi-window burn alerts"},
  {d:147,t:"MLOps integration: Airflow DAG + MLflow + KServe serving model via Istio",p:"ML prediction service behind Istio VirtualService with JWT auth, circuit breaker, 10% canary for new model"},
  {d:148,t:"Documentation: runbooks, architecture diagrams, ADRs, onboarding guide",p:"Write a runbook for each component. Create architecture diagram with draw.io. Write 30-min onboarding guide"},
  {d:149,t:"Chaos testing: LitmusChaos experiments across all services. GameDay simulation",p:"Run 5 chaos experiments. Document system behavior. Update runbooks based on findings"},
  {d:150,t:"Performance testing: k6 load tests, identifying bottlenecks, HPA validation",p:"k6 test: 1000 req/sec for 5 minutes. Observe HPA scale-up. Find the bottleneck. Fix it"},
  {d:151,t:"Security penetration test: OWASP ZAP full scan, kubescape, kube-bench",p:"Full security audit: kube-bench (CIS benchmark), kubescape, ZAP scan. Fix all HIGH findings"},
  {d:152,t:"DR testing: simulate zone failure, test failover, validate RTO/RPO targets",p:"Simulate AZ failure by draining nodes in one AZ. Measure recovery time. Verify traffic reroutes"},
  {d:153,t:"Cost analysis: tag everything, generate cost report by service/team, optimize top 3 items",p:"AWS Cost Explorer: identify top 3 cost centers. Implement: right-size, spot, or reserved for each"},
  {d:154,t:"Resume + portfolio: GitHub profile, architecture write-up, technical blog post",p:"Write a technical blog post explaining one complex topic you learned (Istio mTLS, GitOps, etc.)"},
  {d:155,t:"Mock interviews: 2x technical, 1x HR, 1x system design (record yourself)",p:"Mock system design: design a real-time notifications system for 10M users. 45-minute session"},
  {d:156,t:"LinkedIn optimization: headline, about, experience, skills endorsements, connections",p:"Update LinkedIn with all certifications, projects, and a DevSecOps headline that reflects your skills"},
  {d:157,t:"Job applications: tailor resume per job, cover letter template, tracking spreadsheet",p:"Apply to 10 DevSecOps roles. Customize each application. Track in spreadsheet: company/role/date/status"},
  {d:158,t:"Technical assessment prep: take-home projects, whiteboard coding, system design patterns",p:"Complete one real take-home project from GitHub awesome-interviews list in < 3 hours"},
  {d:159,t:"Certification study: CKA/CKS/AWS DevOps Pro — review weak areas, practice exams",p:"Take one full practice exam (Killer.sh for CKA or AWS official practice). Score and review mistakes"},
  {d:160,t:"Final review: all 6 months. Document top 10 things you learned and 3 remaining gaps",p:"Write a technical retrospective: what you built, what surprised you, what you'd do differently"},
  {d:161,t:"Contribute to open source: find a beginner-friendly issue in a DevOps tool",p:"Submit one PR to an open source project (k8s docs, ArgoCD, Helm charts, etc.)"},
  {d:162,t:"Community: write a Twitter/LinkedIn thread about one topic. Share knowledge",p:"Publish a technical thread about a lesson learned on your journey (minimum 5 tweets/posts)"},
  {d:163,t:"Capstone code review: get feedback from community (r/devops, CNCF Slack, Twitter)",p:"Post your capstone architecture to CNCF Slack #general for feedback. Respond to all comments"},
  {d:164,t:"Refine based on feedback: implement top 3 suggestions from code review",p:"Implement the 3 most valuable pieces of feedback. Document what changed and why"},
  {d:165,t:"Capstone demo recording: 5-minute walkthrough of the entire platform end-to-end",p:"Record a 5-minute Loom/screen recording deploying your platform from scratch"},
  {d:166,t:"Final capstone presentation: present to peers, mentors, or record and post",p:"Present architecture + live demo to at least one other engineer. Get feedback"},
  {d:167,t:"Graduation prep: all 168 tasks done, LinkedIn updated, GitHub polished, applications out",p:"Final checklist: GitHub README updated, all repos public, resume sent, certifications scheduled"},
  {d:168,t:"🎓 GRADUATION DAY: You have built a production-grade DevSecOps+MLOps platform from scratch",p:"FINAL: Write a 500-word reflection — what you learned, who you became, what's next. Post it publicly"},
];

/* ── INTERVIEW DATA (abbreviated for space) ─────────────────────────── */
const INTERVIEW_CATS = [
  {id:"linux",name:"Linux & OS",icon:"🐧",col:"#f59e0b"},
  {id:"docker",name:"Containers",icon:"🐳",col:"#3b82f6"},
  {id:"k8s",name:"Kubernetes",icon:"☸️",col:"#06b6d4"},
  {id:"cicd",name:"CI/CD",icon:"🚀",col:"#10b981"},
  {id:"codedeploy",name:"CodeDeploy & EB",icon:"📦",col:"#f97316"},
  {id:"cfn",name:"CloudFormation",icon:"📋",col:"#8b5cf6"},
  {id:"autoscale",name:"Auto Scaling",icon:"⚖️",col:"#3b82f6"},
  {id:"monitoring",name:"CloudWatch",icon:"📊",col:"#06b6d4"},
  {id:"security",name:"Security & IAM",icon:"🔒",col:"#f43f5e"},
  {id:"cloud",name:"AWS Architecture",icon:"☁️",col:"#8b5cf6"},
  {id:"behav",name:"Behavioral",icon:"💬",col:"#3b82f6"},
  {id:"hr",name:"HR Interview",icon:"🤝",col:"#ec4899"},
];
const QUESTIONS={linux:[{q:"Explain the Linux boot process from BIOS/UEFI to systemd.",level:"Mid",hint:"BIOS→bootloader→kernel→initramfs→systemd→target"},{q:"What causes a zombie process?",level:"Mid",hint:"wait() syscall not called, reparenting to init"},{q:"How do you find files >1MB modified in last 7 days?",level:"Junior",hint:"find / -size +1M -mtime -7"},{q:"Explain iptables tables, chains, and rule-matching order.",level:"Mid",hint:"filter/nat/mangle, PREROUTING→INPUT→OUTPUT"}],docker:[{q:"What Linux kernel features make containers possible? Name 4.",level:"Mid",hint:"namespaces, cgroups, overlayfs, seccomp"},{q:"Difference between CMD and ENTRYPOINT?",level:"Junior",hint:"CMD is overridable, ENTRYPOINT is the fixed command"},{q:"How do you build AMIs cheaply for CI?",level:"Mid",hint:"Spot instances, bid above asking price, create AMI from instance"},{q:"What file is required for multi-container Docker on Elastic Beanstalk?",level:"Mid",hint:"Dockerrun.aws.json"}],k8s:[{q:"Walk through what happens when you kubectl apply -f deploy.yaml.",level:"Mid",hint:"API server→etcd→controller→scheduler→kubelet"},{q:"A pod is stuck in CrashLoopBackOff. Debug it.",level:"Mid",hint:"kubectl describe pod, logs --previous, exec into image"},{q:"StatefulSet vs Deployment — when do you use each?",level:"Mid",hint:"StatefulSet: stable identity, ordered scaling, persistent storage"},{q:"How does HPA work? What are its limitations?",level:"Mid",hint:"metrics-server, cooldown periods, custom metrics"}],cicd:[{q:"Which 2 AWS services are used for a CI/CD pipeline?",level:"Junior",hint:"AWS CodePipeline + CodeDeploy"},{q:"How do you manage AWS credentials in GitHub Actions securely?",level:"Mid",hint:"OIDC federation — no static keys, IAM role assumed via GitHub OIDC"},{q:"What are the 3 basic CI/CD pipeline stages?",level:"Junior",hint:"Source Control, Build, Production/Deploy"},{q:"What is buildspec.yml used for?",level:"Junior",hint:"Specifies build commands used by CodeBuild during the build process"}],codedeploy:[{q:"What are the 2 deployment types in AWS CodeDeploy?",level:"Junior",hint:"Blue/Green and In-place — NOT rolling or immutable"},{q:"What file must be included with source code for CodeDeploy?",level:"Junior",hint:"appspec.yml"},{q:"Which deployment mechanism provides the fastest rollback?",level:"Mid",hint:"Blue/Green — instant CNAME swap, no instance rebuild"},{q:"You manually added a hotfix; next deployment removes it. How do you prevent this?",level:"Mid",hint:"Use 'Retain the content' option in CodeDeploy deployment config"},{q:"What are the 3 options for handling pre-existing files in CodeDeploy?",level:"Mid",hint:"Fail the deployment / Overwrite the content / Retain the content"},{q:"How do you auto-run security scan on every CodeDeploy deployment?",level:"Mid",hint:"CloudWatch Event monitors CodeDeploy notifications → triggers Amazon Inspector"}],cfn:[{q:"Which CFN section returns the load balancer DNS upon stack creation?",level:"Junior",hint:"Outputs section"},{q:"Default behavior when a CloudFormation stack fails?",level:"Junior",hint:"Rollback all resources created up to the failure point"},{q:"How do you ensure web server is created AFTER database in same stack?",level:"Junior",hint:"DependsOn attribute on the web server resource"},{q:"How do you make resources conditional (e.g. only in dev)?",level:"Mid",hint:"Parameter + Condition clause on the resource"},{q:"How do you prevent stack deletion from deleting the RDS database?",level:"Mid",hint:"DeletionPolicy: Snapshot or Retain on the AWS::RDS::DBInstance resource"},{q:"How do you hide a password parameter from stack describe output?",level:"Junior",hint:"Set NoEcho: true on the parameter"}],autoscale:[{q:"One AZ in a multi-AZ ASG is not receiving traffic. What's wrong?",level:"Junior",hint:"The AZ has not been added to the Elastic Load Balancer"},{q:"How do you stop an ASG from launching new instances for 1 hour? (2 ways)",level:"Mid",hint:"Suspend Launch process OR change Maximum capacity to current count"},{q:"Lifecycle hook wait states during scale-in and scale-out?",level:"Mid",hint:"Terminating:Wait (scale-in) and Pending:Wait (scale-out)"},{q:"ASG instances bootstrapping 15min but reported InService too early. Fix?",level:"Mid",hint:"Lifecycle hook: hold instance in Pending:Wait until bootstrapping complete, then signal proceed"}],monitoring:[{q:"Easiest way to automate daily EBS snapshots?",level:"Junior",hint:"CloudWatch Events rule → EC2 CreateSnapshot API as direct target"},{q:"ELB access logs are empty. Why?",level:"Junior",hint:"Access logging is disabled by default — must be explicitly enabled"},{q:"How do you alert on S3 bucket policy changes?",level:"Mid",hint:"CloudTrail → CloudWatch Log Group → Metric Filter → Alarm → SNS"},{q:"Best way to collect and analyze logs from 100+ EC2 instances?",level:"Mid",hint:"Unified CloudWatch Logs agent → CloudWatch Logs → CloudWatch Logs Insights"},{q:"3 services used with CloudWatch Logs for processing?",level:"Junior",hint:"Amazon S3, AWS Lambda, Amazon Kinesis"}],security:[{q:"SaaS vendor needs to call EC2 APIs in your account. Most secure approach?",level:"Mid",hint:"Cross-account IAM Role — vendor assumes role; prevents sharing credentials"},{q:"For mobile app with Facebook/Google login needing AWS resources?",level:"Mid",hint:"Web Identity Federation (STS AssumeRoleWithWebIdentity) or Amazon Cognito"},{q:"Your AWS account may have been hacked. How do you prove it definitively?",level:"Senior",hint:"CloudTrail Log File Integrity Validation — detects tampered log files"},{q:"What 3 things constitute storing data securely on AWS?",level:"Junior",hint:"EBS encryption, S3 server-side encryption, EBS filesystem encryption with Linux tools"}],cloud:[{q:"RDS Multi-AZ — how does it work?",level:"Junior",hint:"Second standby DB in different AZ using SYNCHRONOUS replication"},{q:"Can you run Oracle RAC on RDS?",level:"Senior",hint:"NO — Oracle RAC is NOT supported by RDS. Must use EC2"},{q:"10% writes / 90% reads hitting 100% CPU on RDS. 3 scaling strategies?",level:"Mid",hint:"ElastiCache in front; Add RDS read replicas; Shard data across multiple RDS instances"},{q:"For 100% fault tolerance with 6 required instances across 3 AZs?",level:"Mid",hint:"3 per AZ (9 total) — losing 1 AZ leaves 6 running"}],behav:[{q:"Tell me about a production incident you owned. Timeline and outcome?",level:"All",hint:"STAR format: Situation→Task→Action→Result. Include blameless postmortem"},{q:"How do you convince a team resistant to DevSecOps?",level:"Mid",hint:"Business value framing, quick wins, automate friction away"},{q:"Describe balancing shipping speed with security requirements.",level:"Mid",hint:"Risk-based approach, shift-left automation"},{q:"Walk through designing secrets management for GitHub Actions + EKS.",level:"Senior",hint:"Vault + ESO + IRSA + OIDC full stack"}],hr:[{q:"Tell me about yourself and why DevSecOps?",level:"All",hint:"Background → relevant skills → specific interest → goal alignment with company"},{q:"Where do you see yourself in 5 years?",level:"All",hint:"Show growth mindset, specific certifications (CKS/CKA), leadership aspirations"},{q:"What is your greatest professional strength with an example?",level:"All",hint:"Pick DevOps-relevant strength: automation mindset, debugging under pressure, collaboration"},{q:"Describe a time you quickly learned a new technology.",level:"All",hint:"STAR: specific tech, hands-on approach, result delivered"},{q:"How do you handle multiple high-priority tasks with competing deadlines?",level:"All",hint:"Prioritization framework (impact/urgency), stakeholder communication"},{q:"Tell me about a professional mistake and how you handled it.",level:"All",hint:"Own it quickly, root cause, fix, prevention, growth shown"},{q:"How do you stay current with rapidly changing DevOps technologies?",level:"All",hint:"Specific resources: AWS blog, CNCF, KubeCon, hands-on labs, certs roadmap"},{q:"Why are you leaving your current/last job?",level:"All",hint:"Focus on growth and new challenges — never speak negatively about previous employer"},{q:"What are your salary expectations?",level:"All",hint:"Research market rate, give a range, express flexibility based on full package"},{q:"Do you have questions for us?",level:"All",hint:"Ask: team structure, biggest infrastructure challenges, on-call culture, growth path"}]};

/* ── LABS ──────────────────────────────────────────────────────────── */
const LABS=[
  {id:"lab1",dayRange:[1,7],title:"Linux Foundation",difficulty:"Junior",duration:"45 min",tags:["linux","bash"],objective:"Master Linux filesystem navigation, permissions, and text processing.",
   steps:["SSH into your VM: ssh user@localhost or open WSL2 terminal","Navigate filesystem: ls -la /etc | head -20 then explore /var/log, /proc, /sys","File permissions: create a file, chmod 750 myfile, explain each digit: 7=rwx, 5=r-x, 0=---","Process management: ps aux | grep nginx, kill a process by PID, then use pkill","Text pipeline: cat /var/log/auth.log | grep 'Failed password' | awk '{print $11}' | sort | uniq -c | sort -nr | head -10","Write health_check.sh: check disk (df -h), memory (free -m), top 5 CPU processes (ps aux --sort=-%cpu | head -6)","Schedule it: crontab -e, add: 0 2 * * * /home/user/health_check.sh >> /var/log/health.log 2>&1","CHALLENGE: Add email notification using mail command when disk > 80%"],
   deliverable:"health_check.sh committed to GitHub with crontab -l output in README"},

  {id:"lab2",dayRange:[8,14],title:"SSH Hardening & Networking",difficulty:"Junior",duration:"60 min",tags:["ssh","networking","iptables"],objective:"Harden SSH access and configure basic firewall rules.",
   steps:["Generate SSH key: ssh-keygen -t ed25519 -C 'devops-lab' -f ~/.ssh/devops_ed25519","Copy to server: ssh-copy-id -i ~/.ssh/devops_ed25519.pub user@server","Edit /etc/ssh/sshd_config: set PasswordAuthentication no, PermitRootLogin no, AllowUsers youruser","Reload SSH: sudo systemctl reload sshd — test login with key, verify password login fails","Install fail2ban: sudo apt install fail2ban, configure /etc/fail2ban/jail.local with maxretry=3","Test fail2ban: attempt 4 wrong logins, run: sudo fail2ban-client status sshd — verify ban","iptables rules: allow 22,80,443 inbound, block everything else: sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT","Save rules: sudo iptables-save > /etc/iptables/rules.v4","CHALLENGE: Set up port knocking — only open port 22 after knocking 1111→2222→3333"],
   deliverable:"Hardened sshd_config + iptables rules + fail2ban config in GitHub"},

  {id:"lab3",dayRange:[15,28],title:"Docker Deep Dive",difficulty:"Junior",duration:"90 min",tags:["docker","security","multi-stage"],objective:"Build production-grade Docker images with security hardening.",
   steps:["Write a Dockerfile for any app (Node.js/Python): pick a base image, copy code, install deps","Build: docker build -t myapp:v1 . — note the size: docker images | grep myapp","Convert to multi-stage: builder stage (full SDK) + final stage (alpine/distroless)","Add non-root user: RUN adduser -D appuser && USER appuser in final stage","Create .dockerignore: exclude node_modules/, .git/, *.md, tests/","Scan with Trivy: docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image myapp:v2","Fix any HIGH/CRITICAL CVEs by upgrading base image or removing vulnerable packages","Docker Compose: write docker-compose.yml for app + postgres with healthchecks and named volumes","Test: docker compose up -d, docker compose ps (verify healthy), docker compose logs","CHALLENGE: Get your image size under 100MB using multi-stage + alpine"],
   deliverable:"Optimized Dockerfile + docker-compose.yml in GitHub. Trivy scan showing 0 CRITICAL"},

  {id:"lab4",dayRange:[29,42],title:"CI/CD with GitHub Actions + OIDC",difficulty:"Junior",duration:"120 min",tags:["github-actions","aws","oidc","ecr"],objective:"Build a full CI/CD pipeline with secure AWS authentication.",
   steps:["Create GitHub repo with a simple app (any language — even a hello world web server)","Create .github/workflows/ci.yml with trigger: push to main branch","Add job: lint (shellcheck or eslint), then job: test (unit tests)","Add Docker build job: docker build -t myapp:${{ github.sha }} .","Set up OIDC in AWS: create IAM role with trust policy for GitHub Actions (no static keys!)","Trust policy must allow: token.actions.githubusercontent.com as federated provider","Add ECR push: aws ecr get-login-password | docker login, docker tag, docker push","Add Trivy scan before push: fail workflow if CRITICAL CVEs found","Test: push a commit, watch all jobs pass. Verify image appears in ECR console","CHALLENGE: Add manual approval environment before production deploy"],
   deliverable:"Working GitHub Actions pipeline. Screenshot of green run. Image in ECR"},

  {id:"lab5",dayRange:[43,56],title:"Kubernetes Fundamentals",difficulty:"Mid",duration:"120 min",tags:["kubernetes","kubectl","yaml","helm"],objective:"Deploy and manage a multi-tier app on Kubernetes with RBAC.",
   steps:["Start cluster: minikube start OR kind create cluster OR connect to EKS","Create namespace: kubectl create namespace myapp","Write deployment.yaml for a web app with 3 replicas, resource limits, liveness+readiness probes","Apply: kubectl apply -f deployment.yaml — watch: kubectl get pods -n myapp -w","Write service.yaml (ClusterIP), apply it. Verify DNS from inside cluster: kubectl exec -it podname -- nslookup service-name","Write a second deployment (database/redis). Connect the two using service name","Create RBAC: ServiceAccount + Role (get/list/watch pods only) + RoleBinding. Verify access is limited","Write ConfigMap for app config, Secret for DB password. Reference in deployment as env vars","Add liveness probe (HTTP /health) and readiness probe (HTTP /ready). Kill the /health endpoint — watch pod restart","Package everything as a Helm chart: helm create myapp, fill in templates/","Deploy with Helm: helm install myapp ./myapp --namespace myapp","CHALLENGE: Configure HPA: kubectl autoscale deployment myapp --min=2 --max=10 --cpu-percent=70"],
   deliverable:"K8s manifests + Helm chart in GitHub. Deployed and verified with kubectl"},

  {id:"lab6",dayRange:[57,70],title:"Vault Secrets Management",difficulty:"Mid",duration:"90 min",tags:["vault","kubernetes","secrets"],objective:"Deploy Vault, configure auth methods, integrate with Kubernetes.",
   steps:["Run Vault in dev mode: vault server -dev 2>&1 | tee vault.log &","Set env: export VAULT_ADDR='http://127.0.0.1:8200' export VAULT_TOKEN='root'","Write secrets: vault kv put secret/myapp db_password=SuperSecret123 db_user=appuser","Read back: vault kv get secret/myapp — verify output","Create policy file: cat > myapp-policy.hcl << 'EOF'\npath \"secret/data/myapp\" { capabilities = [\"read\"] }\nEOF","Apply policy: vault policy write myapp-policy myapp-policy.hcl","Enable AppRole: vault auth enable approle","Create role: vault write auth/approle/role/myapp token_policies=myapp-policy token_ttl=1h","Get credentials: vault read auth/approle/role/myapp/role-id then vault write -f auth/approle/role/myapp/secret-id","Authenticate with AppRole: vault write auth/approle/login role_id=<id> secret_id=<id>","Enable K8s auth: vault auth enable kubernetes (configure with cluster token)","CHALLENGE: Deploy Vault Agent Injector. Pod reads secrets via annotations — no SDK needed"],
   deliverable:"Vault policy + AppRole demo working. K8s auth configured. Secrets injected into test pod"},

  {id:"lab7",dayRange:[71,84],title:"AWS CloudFormation Nested Stacks",difficulty:"Mid",duration:"90 min",tags:["cloudformation","aws","iac"],objective:"Build a multi-tier architecture using nested CloudFormation stacks.",
   steps:["Create networking.yaml: VPC, 2 public subnets, 2 private subnets, IGW, NAT GW, route tables","Create security.yaml: security groups for web tier (80/443), app tier (8080), db tier (5432)","Create application.yaml: ALB, ASG, Launch Template referencing outputs from networking+security stacks","Use !ImportValue to reference outputs: VpcId, PublicSubnetIds, SecurityGroupId","Add CreationPolicy on EC2 ASG: WaitOnResourceSignals: true so stack waits for app to be ready","Add cfn-signal to user data: /opt/aws/bin/cfn-signal -e $? --stack ... --resource AutoScalingGroup","Add Parameter: Environment (dev/prod). Use Condition: IsProduction to enable Multi-AZ RDS only in prod","Set RDS DeletionPolicy: Snapshot so DB snapshot is created on stack delete","Deploy: aws cloudformation deploy --template-file main.yaml --stack-name myapp-dev --capabilities CAPABILITY_IAM","Verify in AWS console: all resources created, outputs available","CHALLENGE: Use StackSets to deploy to 2 regions simultaneously"],
   deliverable:"3 nested CFN templates in GitHub. Screenshot of successful deploy in AWS console"},

  {id:"lab8",dayRange:[85,98],title:"AWS Security & Monitoring Stack",difficulty:"Mid",duration:"120 min",tags:["cloudtrail","guardduty","cloudwatch","config"],objective:"Set up comprehensive AWS security monitoring.",
   steps:["Enable GuardDuty: aws guardduty create-detector --enable -- note the detector ID","Review sample findings: in console, click 'Generate sample findings' to see what GuardDuty detects","Create CloudTrail: multi-region trail sending to S3 bucket","Configure S3 bucket: enable versioning, add bucket policy blocking non-CloudTrail access, enable MFA delete","Create CloudWatch Log Group for CloudTrail. Connect trail to log group","Create metric filter: filter for S3 bucket policy changes (eventName = PutBucketPolicy)","Create CloudWatch Alarm on that metric: threshold >= 1, period 300 seconds","Alarm action: SNS topic → email subscription to you. Test: change an S3 bucket policy","Enable AWS Config: set up recorder, delivery channel to S3","Create Config rule: s3-bucket-versioning-enabled. Check compliance in Config dashboard","Create billing alarm: threshold $10 (or your limit). Connect to SNS → email","CHALLENGE: Create custom Config rule using Lambda that checks EC2 instances have required tags"],
   deliverable:"Screenshot: GuardDuty enabled, CloudTrail active, CloudWatch alarm triggered, Config rules compliant"},

  {id:"lab9",dayRange:[99,112],title:"ArgoCD GitOps",difficulty:"Senior",duration:"120 min",tags:["argocd","gitops","kubernetes"],objective:"Implement GitOps with ArgoCD and progressive delivery with Argo Rollouts.",
   steps:["Install ArgoCD: kubectl create namespace argocd && kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml","Wait for pods: kubectl wait --for=condition=ready pod -l app.kubernetes.io/name=argocd-server -n argocd --timeout=300s","Port forward: kubectl port-forward svc/argocd-server -n argocd 8080:443","Get password: kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath='{.data.password}' | base64 -d","Login: argocd login localhost:8080 --username admin --password <password> --insecure","Create Application pointing to your K8s manifests GitHub repo","argocd app create myapp --repo https://github.com/youruser/k8s-manifests --path . --dest-server https://kubernetes.default.svc --dest-namespace default","Sync: argocd app sync myapp — watch it deploy","Enable auto-sync: argocd app set myapp --sync-policy automated --self-heal","DRIFT TEST: kubectl delete deployment myapp — watch ArgoCD automatically recreate it within 3 minutes","Install Argo Rollouts: kubectl create namespace argo-rollouts && kubectl apply -n argo-rollouts -f https://github.com/argoproj/argo-rollouts/releases/latest/download/install.yaml","Convert your Deployment to a Rollout with canary strategy: 25% → 50% → 100% with 30s pauses","CHALLENGE: Add AnalysisTemplate that checks error rate — auto-rollback if > 5% errors"],
   deliverable:"ArgoCD managing your app. Demo drift detection auto-fix. Canary rollout with analysis"},

  {id:"lab10",dayRange:[113,126],title:"MLflow Experiment Tracking & Serving",difficulty:"Senior",duration:"120 min",tags:["mlops","mlflow","python"],objective:"Set up end-to-end ML experiment tracking, registry, and serving.",
   steps:["Install: pip install mlflow scikit-learn pandas numpy","Start MLflow UI: mlflow ui --port 5000 — open http://localhost:5000","Write train.py: train scikit-learn model, use mlflow.start_run(), log params, metrics, model artifact","Run 5 times with different hyperparams: for lr in 0.001 0.01 0.1 1.0; do python train.py --lr $lr; done","In MLflow UI: compare runs, identify best model by validation accuracy","Register best model: mlflow.register_model(model_uri, 'MyModel')","Transition to Production: in UI or via API: client.transition_model_version_stage('MyModel', version, 'Production')","Serve the model: mlflow models serve -m models:/MyModel/Production -p 1234 --no-conda","Test: curl -X POST http://localhost:1234/invocations -H 'Content-Type:application/json' -d '{\"instances\":[[1.0,2.0,3.0,4.0]]}'","Containerize: mlflow models build-docker -m models:/MyModel/Production -n mymodel:latest","Deploy to K8s: write deployment.yaml for the model container with /health and /invocations endpoints","CHALLENGE: Set up Evidently to detect data drift — compare training data distribution vs recent predictions"],
   deliverable:"MLflow UI with 5+ runs, model in registry, serving API responding, Docker image built"},

  {id:"lab11",dayRange:[127,140],title:"Advanced: Istio + Crossplane",difficulty:"Senior",duration:"150 min",tags:["istio","crossplane","service-mesh"],objective:"Deploy Istio service mesh and provision infrastructure with Crossplane.",
   steps:["Download istioctl: curl -L https://istio.io/downloadIstio | sh -","Install Istio: istioctl install --set profile=demo -y","Enable sidecar injection: kubectl label namespace default istio-injection=enabled","Deploy bookinfo sample: kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.20/samples/bookinfo/platform/kube/bookinfo.yaml","Verify 2 containers per pod: kubectl get pods (should show 2/2 READY — app + Envoy sidecar)","Enable mTLS STRICT mode: kubectl apply -f - <<EOF\napiVersion: security.istio.io/v1beta1\nkind: PeerAuthentication\nmetadata:\n  name: default\nspec:\n  mtls:\n    mode: STRICT\nEOF","Traffic split: create VirtualService routing 90% to reviews-v1, 10% to reviews-v2","Test 10 times: for i in {1..10}; do curl http://productpage:9080/productpage; done — verify split","Open Kiali: kubectl port-forward svc/kiali -n istio-system 20001:20001","Install Crossplane: kubectl apply -f https://charts.crossplane.io/stable/crossplane.yaml (or helm)","Install AWS provider: configure with IAM credentials","Create a Composite Resource Definition (XRD) for a 'Database' that provisions RDS + security group","CHALLENGE: Add JWT authentication to productpage service using RequestAuthentication + AuthorizationPolicy"],
   deliverable:"Istio with mTLS + traffic split + Kiali screenshot. Crossplane XRD deployed"},

  {id:"lab12",dayRange:[141,168],title:"🎓 Capstone Platform Build",difficulty:"Senior",duration:"Multi-week",tags:["capstone","everything","production"],objective:"Build a production-grade DevSecOps+MLOps platform integrating all skills.",
   steps:["WEEK 1: Infrastructure — Terraform provisions EKS, VPC (2 public+2 private subnets, 3 AZs), RDS, ElastiCache, S3. Enable GuardDuty, CloudTrail, Config","WEEK 2: Platform — Bootstrap via ArgoCD App of Apps: Istio + Vault + cert-manager + External Secrets Operator + Kyverno policies","WEEK 3: CI/CD — GitHub Actions: test → semgrep SAST → grype SCA → gitleaks secrets → docker build → cosign sign → ECR push → ArgoCD sync trigger","WEEK 4: Observability — kube-prometheus-stack (Prometheus+Grafana+Alertmanager) + Loki+Promtail + Jaeger. SLO dashboards. Multi-window burn rate alerts","WEEK 5: MLOps — Airflow DAG (data→train→evaluate→register) + MLflow tracking + KServe serving + Evidently monitoring. Expose via Istio with JWT auth","WEEK 6: Hardening + Docs — kube-bench CIS audit + kubescape + chaos testing (LitmusChaos) + k6 load tests + DR test + full documentation","FINAL DELIVERABLE: Public GitHub repo with: Terraform IaC, CI/CD pipeline, K8s manifests, Helm charts, runbooks, architecture diagram, demo video"],
   deliverable:"Public GitHub repo with everything. Architecture diagram. 5-min demo video. Technical blog post"},
];

/* ── COMPONENTS ─────────────────────────────────────────────────────── */
const LEVELS=["Complete Beginner","Some Linux experience","Junior DevOps (≤1yr)","Mid-level DevOps (~3yr)","Senior pivoting to DevSecOps"];
const GOALS=["Land my first DevSecOps job","Upskill in current role","Pass CKS / CKA","Build an MLOps platform","Freelance/consulting"];

const Badge=({children,color=DS.amber})=>(<span style={{display:"inline-flex",alignItems:"center",padding:"2px 8px",borderRadius:99,fontSize:10,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",background:`${color}18`,color,border:`1px solid ${color}30`}}>{children}</span>);
const ProgressBar=({value,color,height=4})=>(<div style={{height,background:DS.border,borderRadius:height,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.min(value,100)}%`,borderRadius:height,background:color,transition:"width .8s"}}/></div>);
const Card=({children,style={},onClick})=>(<div onClick={onClick} style={{background:DS.card,border:`1px solid ${DS.border}`,borderRadius:14,boxShadow:DS.shadowMd,...(onClick?{cursor:"pointer"}:{}),transition:"border-color .15s, transform .15s",...style}} onMouseEnter={onClick?e=>{e.currentTarget.style.borderColor=DS.borderHi;e.currentTarget.style.transform="translateY(-2px)"}:undefined} onMouseLeave={onClick?e=>{e.currentTarget.style.borderColor=DS.border;e.currentTarget.style.transform="translateY(0)"}:undefined}>{children}</div>);

const css=`
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  body,#root{background:${DS.bg};}
  ::-webkit-scrollbar{width:4px;height:4px;}
  ::-webkit-scrollbar-thumb{background:${DS.border};border-radius:4px;}
  input,select,textarea{font-family:'Outfit',sans-serif;}
  input:focus,select:focus,textarea:focus{outline:none;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
  @keyframes spin{to{transform:rotate(360deg);}}
  @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}
  .fade-up{animation:fadeUp .3s ease both;}
  .pulse0{animation:pulse 1.2s ease-in-out 0s infinite;}
  .pulse1{animation:pulse 1.2s ease-in-out .2s infinite;}
  .pulse2{animation:pulse 1.2s ease-in-out .4s infinite;}
  .btn-p:hover{filter:brightness(1.1);}
  .btn-p{transition:filter .15s;}
`;

const scoreColor={excellent:DS.emerald,good:DS.blue,partial:DS.amber,weak:DS.rose,missed:DS.rose};

export default function App(){
  const [user,setUser]=useState(null);
  const [loginMode,setLoginMode]=useState("login");
  const [form,setForm]=useState({username:"",level:"",goal:""});
  const [loginErr,setLoginErr]=useState("");
  const [tab,setTab]=useState("dashboard");
  const [doneDays,setDoneDays]=useState({});
  const [doneProj,setDoneProj]=useState({});
  const [streak,setStreak]=useState(0);
  const [currDay,setCurrDay]=useState(1);
  const [msgs,setMsgs]=useState([]);
  const [chatIn,setChatIn]=useState("");
  const [chatLoad,setChatLoad]=useState(false);
  const [iCat,setICat]=useState("linux");
  const [iQ,setIQ]=useState(null);
  const [iAns,setIAns]=useState("");
  const [iFb,setIFb]=useState(null);
  const [iLoad,setILoad]=useState(false);
  const [iHist,setIHist]=useState({});
  const [activeLab,setActiveLab]=useState(null);
  const [labSteps,setLabSteps]=useState({});
  const [labDone,setLabDone]=useState({});
  const [botMsgs,setBotMsgs]=useState([{role:"assistant",content:"👋 Hey! I'm your DevSecOps study assistant.\n\nAsk me anything — concepts, commands, debugging, exam tips, career advice.\n\nWhat are you stuck on right now?"}]);
  const [botIn,setBotIn]=useState("");
  const [botLoad,setBotLoad]=useState(false);
  const [curriculumMonth,setCurriculumMonth]=useState(1);
  const chatEnd=useRef(null);
  const botEnd=useRef(null);

  const sv=async(k,v)=>{try{await window.storage.set(k,typeof v==="string"?v:JSON.stringify(v));}catch{}};
  const gv=async k=>{try{const r=await window.storage.get(k);return r?r.value:null;}catch{return null;}};

  useEffect(()=>{
    (async()=>{
      const u=await gv("u_prof");
      if(u){
        const parsed=JSON.parse(u);
        setForm(f=>({...f,username:parsed.username,level:parsed.level||"",goal:parsed.goal||""}));
        setLoginMode("login");
      }
      const dd=await gv("u_dd");if(dd)setDoneDays(JSON.parse(dd));
      const dp=await gv("u_dp");if(dp)setDoneProj(JSON.parse(dp));
      const sk=await gv("u_sk");if(sk)setStreak(+sk);
      const cd=await gv("u_cd");if(cd)setCurrDay(+cd);
      const cm=await gv("u_cm");if(cm)setMsgs(JSON.parse(cm));
      const ih=await gv("u_ih");if(ih)setIHist(JSON.parse(ih));
      const ld=await gv("u_ld");if(ld)setLabDone(JSON.parse(ld));
      const ls=await gv("u_ls");if(ls)setLabSteps(JSON.parse(ls));
    })();
  },[]);

  useEffect(()=>{chatEnd.current?.scrollIntoView({behavior:"smooth"});},[msgs]);
  useEffect(()=>{botEnd.current?.scrollIntoView({behavior:"smooth"});},[botMsgs]);

  const totalDone=Object.values(doneDays).filter(Boolean).length;
  const totalPrj=Object.values(doneProj).filter(Boolean).length;
  const pct=Math.round((totalDone/168)*100);
  const iqDone=Object.values(iHist).flat().length;
  const totalLabDone=Object.values(labDone).filter(Boolean).length;
  const mPct=m=>{const s=(m-1)*28+1;const done=Array.from({length:28},(_,i)=>doneDays[s+i]).filter(Boolean).length;return Math.round((done/28)*100);};

  const callAI=async(system,userMsg,maxT=700)=>{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:maxT,system,messages:[{role:"user",content:userMsg}]})});
    const d=await r.json();return d.content?.[0]?.text||"";
  };

  const doLogin=async()=>{
    if(!form.username.trim()){setLoginErr("Username required.");return;}
    if(loginMode==="signup"){
      if(!form.level||!form.goal){setLoginErr("Select level and goal.");return;}
      const p={username:form.username.trim(),level:form.level,goal:form.goal,joined:Date.now()};
      await sv("u_prof",p);setUser(p);
      const init=[{role:"assistant",content:`⚡ Welcome, ${p.username}.\n\n168 days. Every day has a task AND a micro-project. The projects are non-negotiable — theory without practice is useless.\n\nGoal: ${p.goal}.\nLevel: ${p.level}.\n\nWhat's your biggest current gap? Be specific.`}];
      setMsgs(init);sv("u_cm",init);
    }else{
      const stored=await gv("u_prof");
      if(!stored){setLoginErr("No account found — create one.");return;}
      const p=JSON.parse(stored);
      if(p.username.toLowerCase()!==form.username.toLowerCase().trim()){setLoginErr("Username not found.");return;}
      setUser(p);
      const cm=await gv("u_cm");if(cm)setMsgs(JSON.parse(cm));
    }
    setLoginErr("");
  };

  const sendMsg=async()=>{
    if(!chatIn.trim()||chatLoad)return;
    const um={role:"user",content:chatIn};
    const nms=[...msgs,um];setMsgs(nms);setChatIn("");setChatLoad(true);
    const ns=streak+1;setStreak(ns);sv("u_sk",String(ns));
    try{
      const today=CURRICULUM[currDay-1];
      const reply=await callAI(`Strict DevSecOps+MLOps instructor for ${user?.username}. Day ${currDay}/168. Level: ${user?.level}. Today's task: "${today?.t}". Today's project: "${today?.p}". Progress: ${totalDone}/168 days, ${totalPrj} projects done. Be direct, demanding. Reference exact commands. End with ONE specific action to take right now. Max 160 words.`,chatIn);
      const final=[...nms,{role:"assistant",content:reply}];
      setMsgs(final);sv("u_cm",final);
    }catch{setMsgs([...nms,{role:"assistant",content:"⚠️ Network error."}]);}
    setChatLoad(false);
  };

  const sendBotMsg=async()=>{
    if(!botIn.trim()||botLoad)return;
    const um={role:"user",content:botIn};
    const nms=[...botMsgs,um];setBotMsgs(nms);setBotIn("");setBotLoad(true);
    try{
      const history=nms.slice(-8).map(m=>({role:m.role,content:m.content}));
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:500,system:`Helpful DevSecOps study assistant for ${user?.username||"student"} at level: ${user?.level||"learner"}. Be clear, use code examples, stay under 200 words. Encourage hands-on practice.`,messages:history})});
      const d=await r.json();
      setBotMsgs([...nms,{role:"assistant",content:d.content?.[0]?.text||"Try again!"}]);
    }catch{setBotMsgs([...nms,{role:"assistant",content:"⚠️ Network error. Try again."}]);}
    setBotLoad(false);
  };

  const pickQuestion=()=>{
    const qs=QUESTIONS[iCat]||[];
    const done=iHist[iCat]||[];
    const rem=qs.filter((_,i)=>!done.includes(i));
    if(!rem.length){setIQ({q:"All done in this category! Great work. Switch to another.",level:"",hint:""});setIFb(null);setIAns("");return;}
    setIQ({...rem[0],idx:qs.indexOf(rem[0])});setIFb(null);setIAns("");
  };

  const submitI=async()=>{
    if(!iAns.trim()||!iQ||iLoad)return;
    setILoad(true);
    try{
      const raw=await callAI("Senior DevSecOps interviewer. Evaluate answer technically and precisely.",`Q: "${iQ.q}"\nLevel: ${iQ.level}\nHint: "${iQ.hint}"\nAnswer: "${iAns}"\nJSON ONLY (no markdown): {"score":"excellent|good|partial|weak","stars":1-5,"feedback":"2 sentences","missing":"key gap if any","model":"ideal 3-sentence answer"}`);
      const fb=JSON.parse(raw.replace(/```json|```/g,"").trim());
      setIFb(fb);
      const nh={...iHist,[iCat]:[...(iHist[iCat]||[]),iQ.idx]};
      setIHist(nh);sv("u_ih",nh);
    }catch{setIFb({score:"good",stars:3,feedback:"Compare your answer with the model answer below.",missing:"",model:iQ.hint});}
    setILoad(false);
  };

  const toggleStep=(labId,stepIdx)=>{
    const key=`${labId}_${stepIdx}`;
    const u={...labSteps,[key]:!labSteps[key]};
    setLabSteps(u);sv("u_ls",u);
  };
  const toggleLabDone=(labId)=>{
    const u={...labDone,[labId]:!labDone[labId]};
    setLabDone(u);sv("u_ld",u);
  };
  const getLabProgress=(lab)=>{
    const done=lab.steps.filter((_,i)=>labSteps[`${lab.id}_${i}`]).length;
    return{done,total:lab.steps.length,pct:Math.round((done/lab.steps.length)*100)};
  };

  /* ── LOGIN ─────────────────────────────────────────────────────── */
  if(!user)return(
    <div style={{minHeight:"100vh",background:DS.bg,fontFamily:"'Outfit',sans-serif",display:"flex"}}>
      <style>{css}</style>
      <div style={{flex:1,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",padding:"60px 56px",borderRight:`1px solid ${DS.border}`}}>
        <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(${DS.borderHi} 1px,transparent 1px),linear-gradient(90deg,${DS.borderHi} 1px,transparent 1px)`,backgroundSize:"40px 40px",opacity:.35}}/>
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse 80% 60% at 30% 50%,${DS.amber}0a,transparent)`}}/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:40}}>
            <div style={{width:40,height:40,borderRadius:10,background:`linear-gradient(135deg,${DS.amber},#ea580c)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:`0 0 32px ${DS.amber}44`}}>⚡</div>
            <span style={{color:DS.text,fontWeight:700,fontSize:16}}>DevSecOps Academy</span>
          </div>
          <div style={{color:DS.amber,fontSize:11,fontFamily:"'Fira Code',monospace",fontWeight:600,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:12}}>// 168-Day Intensive</div>
          <h1 style={{color:DS.text,fontSize:46,fontWeight:900,lineHeight:1.1,letterSpacing:"-.04em",marginBottom:16}}>From Zero to<br/><span style={{color:DS.amber}}>DevSecOps</span><br/>Engineer</h1>
          <p style={{color:DS.textMid,fontSize:14,lineHeight:1.65,maxWidth:400,marginBottom:28}}>168 daily tasks + micro-projects · AWS exam prep · HR interviews · Hands-on labs · Study bot · Log Labs</p>
          {[{icon:"📅",l:"168 days — task + micro-project every single day"},{icon:"🎤",l:"Interview prep: AWS exam Q&A + HR behavioral"},{icon:"🔬",l:"12 hands-on labs with step-by-step tracking"},{icon:"🤖",l:"Study bot — ask anything, anytime"}].map(f=>(
            <div key={f.l} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <div style={{width:28,height:28,borderRadius:6,background:DS.card,border:`1px solid ${DS.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0}}>{f.icon}</div>
              <span style={{color:DS.textMid,fontSize:13}}>{f.l}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{width:460,display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 44px"}}>
        <div style={{width:"100%"}} className="fade-up">
          <h2 style={{color:DS.text,fontSize:26,fontWeight:800,letterSpacing:"-.03em",marginBottom:6}}>{loginMode==="login"?"Welcome back":"Create account"}</h2>
          <p style={{color:DS.textMid,fontSize:13,marginBottom:22}}>{loginMode==="login"?"Sign in to continue.":"Start your 168-day journey."}</p>
          <div style={{display:"flex",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:9,padding:3,marginBottom:22,gap:3}}>
            {["login","signup"].map(m=>(<button key={m} onClick={()=>{setLoginMode(m);setLoginErr("");}} style={{flex:1,padding:"8px",border:"none",borderRadius:7,cursor:"pointer",fontSize:13,fontWeight:600,fontFamily:"'Outfit',sans-serif",background:loginMode===m?DS.card:"transparent",color:loginMode===m?DS.text:DS.textMid,transition:"all .15s"}}>{m==="login"?"Sign In":"Sign Up"}</button>))}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:13}}>
            <div>
              <label style={{color:DS.textMid,fontSize:11,fontWeight:600,display:"block",marginBottom:5,letterSpacing:"0.05em",textTransform:"uppercase"}}>Username</label>
              <input value={form.username} onChange={e=>setForm(f=>({...f,username:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="your_username"
                style={{width:"100%",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:9,padding:"11px 14px",color:DS.text,fontSize:14,transition:"border-color .15s"}}
                onFocus={e=>e.target.style.borderColor=DS.amber} onBlur={e=>e.target.style.borderColor=DS.border}/>
            </div>
            {loginMode==="signup"&&(<>
              <div>
                <label style={{color:DS.textMid,fontSize:11,fontWeight:600,display:"block",marginBottom:5,letterSpacing:"0.05em",textTransform:"uppercase"}}>Experience Level</label>
                <select value={form.level} onChange={e=>setForm(f=>({...f,level:e.target.value}))} style={{width:"100%",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:9,padding:"11px 14px",color:form.level?DS.text:DS.textMid,fontSize:14,cursor:"pointer"}}>
                  <option value="">Select level...</option>
                  {LEVELS.map(l=><option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label style={{color:DS.textMid,fontSize:11,fontWeight:600,display:"block",marginBottom:5,letterSpacing:"0.05em",textTransform:"uppercase"}}>Primary Goal</label>
                <select value={form.goal} onChange={e=>setForm(f=>({...f,goal:e.target.value}))} style={{width:"100%",background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:9,padding:"11px 14px",color:form.goal?DS.text:DS.textMid,fontSize:14,cursor:"pointer"}}>
                  <option value="">Select goal...</option>
                  {GOALS.map(g=><option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            </>)}
            {loginErr&&<div style={{background:`${DS.rose}12`,border:`1px solid ${DS.rose}44`,borderRadius:7,padding:"9px 12px",color:DS.rose,fontSize:12}}>{loginErr}</div>}
            <button onClick={doLogin} className="btn-p" style={{padding:"13px",background:`linear-gradient(135deg,${DS.amber},#ea580c)`,border:"none",borderRadius:9,color:"#0c0d10",fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:14,cursor:"pointer",boxShadow:`0 4px 24px ${DS.amber}44`}}>
              {loginMode==="login"?"Continue →":"Start My Journey →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const TABS=[{id:"dashboard",label:"Dashboard"},{id:"tasks",label:"Tasks + Projects"},{id:"curriculum",label:"Curriculum"},{id:"interview",label:"Interview Prep"},{id:"labs",label:"Daily Labs"},{id:"teacher",label:"Teacher"},{id:"bot",label:"Study Bot"}];

  return(
    <div style={{minHeight:"100vh",background:DS.bg,color:DS.text,fontFamily:"'Outfit',sans-serif",fontSize:14}}>
      <style>{css}</style>
      {/* Top bar */}
      <div style={{position:"sticky",top:0,zIndex:200,background:`${DS.surface}ee`,backdropFilter:"blur(12px)",borderBottom:`1px solid ${DS.border}`,padding:"0 18px",display:"flex",alignItems:"center",justifyContent:"space-between",height:50}}>
        <div style={{display:"flex",alignItems:"center",gap:0}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginRight:18,paddingRight:18,borderRight:`1px solid ${DS.border}`}}>
            <div style={{width:22,height:22,borderRadius:5,background:`linear-gradient(135deg,${DS.amber},#ea580c)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11}}>⚡</div>
            <span style={{fontWeight:700,fontSize:12,color:DS.text}}>DevSecOps</span>
          </div>
          {TABS.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"0 11px",height:50,border:"none",background:"transparent",cursor:"pointer",fontSize:12,fontWeight:tab===t.id?700:500,color:tab===t.id?DS.text:DS.textMid,borderBottom:tab===t.id?`2px solid ${DS.amber}`:"2px solid transparent",transition:"color .1s",fontFamily:"'Outfit',sans-serif"}}>{t.label}</button>))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:70,height:3,background:DS.border,borderRadius:2}}><div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${DS.amber},${DS.rose})`,borderRadius:2}}/></div>
            <span style={{color:DS.amber,fontWeight:700,fontSize:11,fontFamily:"'Fira Code',monospace"}}>{pct}%</span>
          </div>
          <span style={{color:DS.amber,fontSize:12}}>🔥 {streak}</span>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:24,height:24,borderRadius:"50%",background:`linear-gradient(135deg,${DS.amber},${DS.rose})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:11,color:"#0c0d10"}}>{user.username[0].toUpperCase()}</div>
            <span style={{color:DS.textMid,fontSize:11}}>{user.username}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:3,paddingLeft:10,borderLeft:`1px solid ${DS.border}`}}>
            <span style={{color:DS.textDim,fontSize:10,fontFamily:"'Fira Code',monospace"}}>day</span>
            <input type="number" min="1" max="168" value={currDay} onChange={async e=>{const v=Math.min(168,Math.max(1,+e.target.value||1));setCurrDay(v);sv("u_cd",String(v));}}
              style={{width:38,background:DS.card,border:`1px solid ${DS.border}`,color:DS.amber,padding:"2px 5px",borderRadius:4,textAlign:"center",fontSize:11,fontFamily:"'Fira Code',monospace",fontWeight:700}}/>
            <span style={{color:DS.textDim,fontSize:10,fontFamily:"'Fira Code',monospace"}}>/168</span>
          </div>
        </div>
      </div>

      {/* ── DASHBOARD ── */}
      {tab==="dashboard"&&(
        <div style={{padding:"22px",maxWidth:1240,margin:"0 auto"}}>
          <div style={{marginBottom:20}}>
            <div style={{color:DS.amber,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:5}}>// DASHBOARD</div>
            <h1 style={{fontSize:24,fontWeight:800,letterSpacing:"-.04em"}}>{new Date().getHours()<12?"Good morning":new Date().getHours()<17?"Good afternoon":"Good evening"}, <span style={{color:DS.amber}}>{user.username}</span></h1>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10,marginBottom:14}}>
            {[{icon:"📅",label:"Days Done",value:totalDone,total:168,col:DS.amber},{icon:"🔨",label:"Projects Built",value:totalPrj,total:168,col:DS.blue},{icon:"🎤",label:"Interview Q's",value:iqDone,total:null,col:DS.violet},{icon:"🔬",label:"Labs Done",value:totalLabDone,total:LABS.length,col:DS.emerald},{icon:"🔥",label:"Day Streak",value:streak,total:null,col:DS.rose}].map(s=>(
              <Card key={s.label} style={{padding:"14px 16px"}}>
                <div style={{fontSize:18,marginBottom:7}}>{s.icon}</div>
                <div style={{color:s.col,fontSize:22,fontWeight:900,fontVariantNumeric:"tabular-nums"}}>{s.value}{s.total&&<span style={{color:DS.textDim,fontSize:13,fontWeight:400}}>/{s.total}</span>}</div>
                <div style={{color:DS.textMid,fontSize:11,marginTop:3}}>{s.label}</div>
                {s.total&&<div style={{marginTop:7}}><ProgressBar value={Math.round((s.value/s.total)*100)} color={s.col}/></div>}
              </Card>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 280px",gap:14}}>
            <Card style={{padding:"20px 22px"}}>
              <div style={{color:DS.textMid,fontSize:11,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:14}}>Monthly Progress</div>
              {[{m:1,title:"Foundations",col:DS.amber,icon:"⚡"},{m:2,title:"Containers",col:DS.blue,icon:"🐳"},{m:3,title:"K8s Production",col:DS.orange,icon:"☸️"},{m:4,title:"DevSecOps Core",col:DS.rose,icon:"🔒"},{m:5,title:"MLOps",col:DS.violet,icon:"🤖"},{m:6,title:"Capstone",col:DS.cyan,icon:"🚀"}].map(m=>{
                const p=mPct(m.m);
                return(<div key={m.m} style={{marginBottom:13,display:"flex",alignItems:"center",gap:12}}>
                  <div style={{fontSize:16,width:22,textAlign:"center"}}>{m.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                      <span style={{color:DS.text,fontSize:12,fontWeight:600}}>M{m.m}: {m.title}</span>
                      <span style={{color:m.col,fontSize:11,fontWeight:700,fontFamily:"'Fira Code',monospace"}}>{p}%</span>
                    </div>
                    <ProgressBar value={p} color={m.col} height={4}/>
                  </div>
                </div>);
              })}
            </Card>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              <Card style={{padding:"16px 18px",border:`1px solid ${DS.amber}33`}}>
                <div style={{color:DS.amber,fontSize:10,fontFamily:"'Fira Code',monospace",fontWeight:600,letterSpacing:"0.1em",marginBottom:8}}>TODAY — DAY {currDay}</div>
                {CURRICULUM[currDay-1]&&(<>
                  <div style={{color:DS.text,fontSize:12,lineHeight:1.65,marginBottom:10}}>{CURRICULUM[currDay-1].t}</div>
                  <div style={{background:`${DS.blue}0a`,border:`1px solid ${DS.blue}22`,borderRadius:7,padding:"10px 12px"}}>
                    <div style={{color:DS.blue,fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:5}}>🔨 MICRO-PROJECT</div>
                    <div style={{color:DS.text,fontSize:12,lineHeight:1.6}}>{CURRICULUM[currDay-1].p}</div>
                  </div>
                </>)}
              </Card>
              <Card style={{padding:"14px 16px"}}>
                <div style={{color:DS.textMid,fontSize:11,fontWeight:600,textTransform:"uppercase",marginBottom:10}}>Activity Heatmap</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:2}}>
                  {Array.from({length:168},(_,i)=>i+1).map(d=>{
                    const isDone=doneDays[d],hasPrj=doneProj[`day_${d}`],isToday=d===currDay;
                    const bg=isDone&&hasPrj?DS.amber:isDone?DS.blue:d<currDay?`${DS.rose}25`:DS.border;
                    return <div key={d} title={`Day ${d}${isDone?" ✓":""}${hasPrj?" 🔨":""}`} style={{width:9,height:9,borderRadius:1,background:bg,border:isToday?`1px solid ${DS.amber}`:"none",cursor:"pointer"}} onClick={()=>setTab("tasks")} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.5)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}/>;
                  })}
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* ── TASKS + PROJECTS ── */}
      {tab==="tasks"&&(
        <div style={{padding:"22px",maxWidth:940,margin:"0 auto"}}>
          <div style={{marginBottom:18}}>
            <div style={{color:DS.amber,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:5}}>// DAILY TASKS + MICRO-PROJECTS</div>
            <h2 style={{fontSize:22,fontWeight:800,letterSpacing:"-.03em"}}>168-Day Curriculum</h2>
            <p style={{color:DS.textMid,fontSize:13,marginTop:3}}>Every day has a task (learn it) and a micro-project (build it). Both are required.</p>
          </div>
          {/* Month selector */}
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:18}}>
            {[{m:1,title:"Foundations",col:DS.amber,icon:"⚡"},{m:2,title:"Containers",col:DS.blue,icon:"🐳"},{m:3,title:"K8s Prod",col:DS.orange,icon:"☸️"},{m:4,title:"DevSecOps",col:DS.rose,icon:"🔒"},{m:5,title:"MLOps",col:DS.violet,icon:"🤖"},{m:6,title:"Capstone",col:DS.cyan,icon:"🚀"}].map(m=>{
              const p=mPct(m.m);
              const month=Math.ceil(currDay/28);
              return(<button key={m.m} onClick={()=>setCurriculumMonth(m.m)}
                style={{padding:"5px 12px",borderRadius:7,border:`1px solid ${curriculumMonth===m.m?m.col:DS.border}`,background:curriculumMonth===m.m?`${m.col}15`:DS.card,color:curriculumMonth===m.m?m.col:DS.textMid,cursor:"pointer",fontSize:12,fontWeight:600,fontFamily:"'Outfit',sans-serif",display:"flex",alignItems:"center",gap:5}}>
                {m.icon} M{m.m} {m.title}
                {month===m.m&&<span style={{background:`${DS.amber}22`,color:DS.amber,padding:"1px 5px",borderRadius:3,fontSize:10}}>NOW</span>}
                <span style={{background:`${m.col}22`,color:m.col,padding:"1px 5px",borderRadius:3,fontSize:10,fontWeight:700}}>{p}%</span>
              </button>);
            })}
          </div>
          {/* Day cards */}
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {CURRICULUM.filter(d=>Math.ceil(d.d/28)===curriculumMonth).map(day=>{
              const done=doneDays[day.d];
              const prjDone=doneProj[`day_${day.d}`];
              const isToday=day.d===currDay;
              const monthIdx=Math.min(Math.ceil(day.d/28)-1,5);
              const monthColors=[DS.amber,DS.blue,DS.orange,DS.rose,DS.violet,DS.cyan];
              const mColor=monthColors[monthIdx];
              const isWeekAssessment=day.t.includes("ASSESSMENT")||day.t.includes("CAPSTONE");
              return(
                <Card key={day.d} style={{padding:"14px 18px",borderLeft:`3px solid ${isToday?mColor:done&&prjDone?DS.emerald:done?DS.blue:DS.border}`,background:isWeekAssessment?`${mColor}06`:isToday?`${mColor}08`:done?DS.surface:DS.card}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
                    {/* Task checkbox */}
                    <button onClick={()=>{const u={...doneDays,[day.d]:!doneDays[day.d]};setDoneDays(u);sv("u_dd",u);}}
                      style={{width:22,height:22,borderRadius:5,border:`2px solid ${done?DS.emerald:DS.borderHi}`,background:done?DS.emerald:"transparent",cursor:"pointer",color:"#0c0d10",fontSize:12,fontWeight:800,flexShrink:0,marginTop:2,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {done?"✓":""}
                    </button>
                    <div style={{flex:1}}>
                      {/* Day header */}
                      <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:5,flexWrap:"wrap"}}>
                        <span style={{color:isToday?mColor:done?DS.emerald:DS.textDim,fontFamily:"'Fira Code',monospace",fontSize:10,fontWeight:700}}>DAY {day.d}{isToday?" ← TODAY":""}</span>
                        {isWeekAssessment&&<Badge color={mColor}>{day.t.includes("CAPSTONE")?"🏆 CAPSTONE":"📋 ASSESSMENT"}</Badge>}
                        {!done&&day.d<currDay&&<Badge color={DS.rose}>Overdue</Badge>}
                        {done&&prjDone&&<Badge color={DS.emerald}>✓ Complete</Badge>}
                      </div>
                      {/* Task */}
                      <div style={{color:done?DS.textMid:DS.text,fontSize:13,lineHeight:1.65,marginBottom:10}}>{day.t}</div>
                      {/* Micro-project — always visible */}
                      <div style={{background:prjDone?`${DS.emerald}0a`:`${DS.blue}0a`,border:`1px solid ${prjDone?DS.emerald+"33":DS.blue+"22"}`,borderRadius:8,padding:"10px 12px",display:"flex",alignItems:"flex-start",gap:10}}>
                        <div style={{flex:1}}>
                          <div style={{color:prjDone?DS.emerald:DS.blue,fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4,fontFamily:"'Fira Code',monospace"}}>🔨 MICRO-PROJECT</div>
                          <div style={{color:prjDone?DS.textMid:DS.text,fontSize:12,lineHeight:1.65}}>{day.p}</div>
                        </div>
                        <button onClick={()=>{const u={...doneProj,[`day_${day.d}`]:!doneProj[`day_${day.d}`]};setDoneProj(u);sv("u_dp",u);}}
                          style={{padding:"5px 12px",border:`1px solid ${prjDone?DS.emerald:DS.blue}`,borderRadius:6,background:prjDone?`${DS.emerald}20`:`${DS.blue}10`,color:prjDone?DS.emerald:DS.blue,cursor:"pointer",fontSize:11,fontWeight:700,flexShrink:0,fontFamily:"'Outfit',sans-serif",whiteSpace:"nowrap"}}>
                          {prjDone?"✓ Built":"Mark Built"}
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ── CURRICULUM OVERVIEW ── */}
      {tab==="curriculum"&&(
        <div style={{padding:"22px",maxWidth:1100,margin:"0 auto"}}>
          <div style={{marginBottom:20}}>
            <div style={{color:DS.amber,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:5}}>// CURRICULUM OVERVIEW</div>
            <h2 style={{fontSize:22,fontWeight:800,letterSpacing:"-.03em"}}>What You Will Learn — Month by Month</h2>
            <p style={{color:DS.textMid,fontSize:13,marginTop:3}}>168 days · 6 months · 24 weeks · 168 micro-projects · Full DevSecOps+MLOps stack</p>
          </div>
          {[
            {m:1,col:DS.amber,icon:"⚡",title:"Foundations (Days 1-28)",weeks:[
              {w:"Week 1 (Days 1-7)",title:"Linux Core",topics:["Filesystem navigation & permissions","Process management & systemd","Package management","Text processing (grep/awk/sed)","Shell scripting fundamentals"]},
              {w:"Week 2 (Days 8-14)",title:"Networking & SSH Hardening",topics:["SSH key-based auth & hardening","iptables firewall rules","fail2ban intrusion prevention","DNS debugging & tools","Network troubleshooting"]},
              {w:"Week 3 (Days 15-21)",title:"Git & Version Control",topics:["Git fundamentals & branching strategies","GitFlow vs trunk-based development","GitHub Actions CI/CD basics","PR workflow & code review","Hooks & conventional commits"]},
              {w:"Week 4 (Days 22-28)",title:"AWS Cloud Foundations",topics:["VPC, subnets, IGW, NAT Gateway","EC2, AMIs, Security Groups","IAM users, roles, policies","S3 versioning & lifecycle","CloudWatch alarms & CloudFormation intro"]},
            ]},
            {m:2,col:DS.blue,icon:"🐳",title:"Containers (Days 29-56)",weeks:[
              {w:"Week 5 (Days 29-35)",title:"Docker Fundamentals",topics:["Docker architecture & layers","Dockerfile best practices","Multi-stage builds","Docker security (non-root, seccomp)","Docker networking"]},
              {w:"Week 6 (Days 36-42)",title:"Compose, Registries & Scanning",topics:["Docker Compose with healthchecks","Dev vs prod override files","AWS ECR push/pull","Trivy & Docker Scout image scanning","Podman rootless alternative"]},
              {w:"Week 7 (Days 43-49)",title:"Kubernetes Foundations",topics:["K8s architecture (control plane + workers)","Pods, ReplicaSets, Deployments","Services & DNS discovery","ConfigMaps, Secrets, Namespaces","Liveness & readiness probes"]},
              {w:"Week 8 (Days 50-56)",title:"Kubernetes Advanced",topics:["RBAC, ServiceAccounts","StatefulSets & persistent storage","Ingress with TLS termination","HPA & autoscaling","Helm charts & repositories"]},
            ]},
            {m:3,col:DS.orange,icon:"☸️",title:"Kubernetes Production (Days 57-84)",weeks:[
              {w:"Week 9 (Days 57-63)",title:"AWS EKS & GitOps",topics:["ArgoCD GitOps principles","Argo Rollouts canary deployments","AWS EKS managed cluster","IRSA pod-level AWS permissions","AWS Load Balancer Controller"]},
              {w:"Week 10 (Days 64-71)",title:"K8s Security & Policy",topics:["Cluster Autoscaler & Karpenter","Vault Agent Injector for secrets","cert-manager automated TLS","Kyverno policy enforcement","K8s troubleshooting deep dive"]},
              {w:"Week 11 (Days 72-78)",title:"Istio Service Mesh",topics:["Sidecar injection & Envoy proxy","Mutual TLS (mTLS) STRICT mode","Traffic splitting & canary","Circuit breakers & fault injection","Kiali, Jaeger, distributed tracing"]},
              {w:"Week 12 (Days 79-84)",title:"AWS CI/CD Pipeline",topics:["AWS CodePipeline stages","CodeDeploy Blue/Green on ECS","CodeBuild & buildspec.yml","CloudFormation nested stacks","AWS SAM & Lambda functions"]},
            ]},
            {m:4,col:DS.rose,icon:"🔒",title:"DevSecOps Core (Days 85-112)",weeks:[
              {w:"Week 13 (Days 85-91)",title:"Shift-Left Security",topics:["SAST with Semgrep & Bandit","SCA & SBOM generation (grype/syft)","Secrets scanning (gitleaks)","DAST with OWASP ZAP","Falco container runtime security"]},
              {w:"Week 14 (Days 92-98)",title:"Secrets & Identity",topics:["HashiCorp Vault AppRole & dynamic secrets","Vault PKI secrets engine","AWS Secrets Manager auto-rotation","IAM SCPs & permission boundaries","GuardDuty, Security Hub, Inspector"]},
              {w:"Week 15 (Days 99-105)",title:"Compliance & Chaos",topics:["SLSA supply chain security","SOPS secrets encryption in Git","Compliance as Code (AWS Config)","GDPR/SOC2/HIPAA controls mapping","Chaos engineering with LitmusChaos"]},
              {w:"Week 16 (Days 106-112)",title:"SRE & Observability",topics:["SLOs, SLIs, error budgets","RED/USE methods & golden signals","OpenTelemetry distributed tracing","Loki log aggregation with LogQL","Multi-window SLO burn rate alerts"]},
            ]},
            {m:5,col:DS.violet,icon:"🤖",title:"MLOps (Days 113-140)",weeks:[
              {w:"Week 17 (Days 113-119)",title:"ML Lifecycle & MLflow",topics:["MLOps overview vs DevOps","Python for DevOps (boto3, k8s client)","MLflow experiment tracking","Model registry & staging/production","MLflow model serving via REST API"]},
              {w:"Week 18 (Days 120-126)",title:"Production ML Platform",topics:["A/B testing & champion/challenger","DVC data versioning","Evidently model drift monitoring","ML API security hardening","Airflow DAG orchestration"]},
              {w:"Week 19 (Days 127-133)",title:"Advanced Platform Engineering",topics:["Crossplane K8s-native infrastructure","eBPF & Cilium networking","Backstage Internal Developer Platform","GitOps at scale (Flux, multi-tenant ArgoCD)","Terragrunt + Atlantis for IaC"]},
              {w:"Week 20 (Days 134-140)",title:"Serverless, Multi-cloud & DR",topics:["Lambda@Edge & API Gateway","Multi-cloud portability strategy","Disaster recovery (RTO/RPO)","FinOps & cost engineering","System design interview prep"]},
            ]},
            {m:6,col:DS.cyan,icon:"🚀",title:"Capstone (Days 141-168)",weeks:[
              {w:"Week 21 (Days 141-147)",title:"Platform Build",topics:["Terraform provisions EKS + VPC + RDS","ArgoCD App of Apps bootstrap","Full CI/CD with cosign image signing","Prometheus+Grafana+Loki+Jaeger","MLflow+KServe+Airflow integration"]},
              {w:"Week 22 (Days 148-154)",title:"Hardening & Documentation",topics:["kube-bench CIS benchmark audit","LitmusChaos game day testing","k6 load testing & HPA validation","DR simulation & RTO validation","Technical blog post & portfolio"]},
              {w:"Week 23 (Days 155-161)",title:"Job Readiness",topics:["Mock interviews (tech + HR + system design)","LinkedIn & GitHub portfolio polish","10+ tailored job applications","Certification practice exams","Open source contribution"]},
              {w:"Week 24 (Days 162-168)",title:"Graduation",topics:["Community sharing & feedback","Capstone demo recording","Final platform security audit","168-day retrospective","🎓 You are a DevSecOps Engineer"]},
            ]},
          ].map(month=>(
            <div key={month.m} style={{marginBottom:24}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14,paddingBottom:10,borderBottom:`1px solid ${DS.border}`}}>
                <div style={{fontSize:22}}>{month.icon}</div>
                <div>
                  <h3 style={{color:month.col,fontSize:17,fontWeight:800,letterSpacing:"-.03em"}}>{month.title}</h3>
                  <div style={{color:DS.textMid,fontSize:12,marginTop:2}}>Month {month.m} · Progress: {mPct(month.m)}%</div>
                </div>
                <div style={{flex:1,maxWidth:200}}><ProgressBar value={mPct(month.m)} color={month.col} height={5}/></div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
                {month.weeks.map(week=>(
                  <Card key={week.w} style={{padding:"14px 16px"}}>
                    <div style={{color:month.col,fontSize:10,fontFamily:"'Fira Code',monospace",fontWeight:600,letterSpacing:"0.06em",marginBottom:4}}>{week.w}</div>
                    <div style={{color:DS.text,fontSize:13,fontWeight:700,marginBottom:10}}>{week.title}</div>
                    {week.topics.map((t,i)=>(
                      <div key={i} style={{display:"flex",gap:7,alignItems:"flex-start",padding:"3px 0",borderBottom:i<week.topics.length-1?`1px solid #1e2030`:"none"}}>
                        <span style={{color:month.col,fontSize:11,flexShrink:0,marginTop:1}}>→</span>
                        <span style={{color:DS.textMid,fontSize:12,lineHeight:1.5}}>{t}</span>
                      </div>
                    ))}
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── INTERVIEW PREP ── */}
      {tab==="interview"&&(
        <div style={{padding:"22px",maxWidth:1100,margin:"0 auto"}}>
          <div style={{marginBottom:18}}>
            <div style={{color:DS.amber,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:5}}>// INTERVIEW PREPARATION</div>
            <h2 style={{fontSize:22,fontWeight:800,letterSpacing:"-.03em"}}>Daily Interview Practice</h2>
            <p style={{color:DS.textMid,fontSize:13,marginTop:3}}>AI evaluates every answer. {iqDone} answered. AWS exam Q&A + HR interview prep.</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"220px 1fr",gap:16}}>
            <div style={{display:"flex",flexDirection:"column",gap:5}}>
              {INTERVIEW_CATS.map(cat=>{
                const done=(iHist[cat.id]||[]).length;
                const total=(QUESTIONS[cat.id]||[]).length;
                const active=iCat===cat.id;
                return(<button key={cat.id} onClick={()=>{setICat(cat.id);setIQ(null);setIFb(null);setIAns("");}}
                  style={{width:"100%",padding:"9px 11px",borderRadius:8,border:`1px solid ${active?cat.col:DS.border}`,background:active?`${cat.col}12`:DS.card,cursor:"pointer",textAlign:"left",fontFamily:"'Outfit',sans-serif",transition:"all .15s"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
                    <span style={{fontSize:13}}>{cat.icon}</span>
                    <span style={{color:active?cat.col:DS.text,fontSize:12,fontWeight:600}}>{cat.name}</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    <div style={{flex:1}}><ProgressBar value={total?Math.round((done/total)*100):0} color={cat.col} height={3}/></div>
                    <span style={{color:DS.textMid,fontSize:10,fontFamily:"'Fira Code',monospace"}}>{done}/{total}</span>
                  </div>
                </button>);
              })}
            </div>
            <div>
              {!iQ?(
                <Card style={{padding:32,textAlign:"center"}}>
                  <div style={{fontSize:40,marginBottom:10}}>{INTERVIEW_CATS.find(c=>c.id===iCat)?.icon}</div>
                  <h3 style={{fontSize:18,fontWeight:800,marginBottom:6}}>{INTERVIEW_CATS.find(c=>c.id===iCat)?.name}</h3>
                  {iCat==="hr"&&<p style={{color:DS.textMid,fontSize:13,marginBottom:14}}>Practice behavioral questions with AI evaluation. Use STAR format (Situation→Task→Action→Result).</p>}
                  <p style={{color:DS.textMid,fontSize:13,marginBottom:20}}>{(QUESTIONS[iCat]||[]).length} questions · AI evaluates every answer</p>
                  <button onClick={pickQuestion} className="btn-p" style={{padding:"10px 24px",background:`linear-gradient(135deg,${DS.amber},#ea580c)`,border:"none",borderRadius:8,color:"#0c0d10",fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>Start Practice →</button>
                </Card>
              ):(
                <div className="fade-up">
                  {!iFb?(
                    <Card style={{padding:"22px 26px"}}>
                      <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:14}}>
                        {iQ.level&&<Badge color={iQ.level==="Junior"?DS.emerald:iQ.level==="Mid"?DS.blue:iQ.level==="Senior"?DS.amber:DS.cyan}>{iQ.level}</Badge>}
                        <span style={{color:DS.textMid,fontSize:12}}>{INTERVIEW_CATS.find(c=>c.id===iCat)?.name}</span>
                        {iCat==="hr"&&<Badge color={DS.pink}>HR</Badge>}
                      </div>
                      <div style={{color:DS.text,fontSize:16,fontWeight:700,lineHeight:1.55,letterSpacing:"-.02em",marginBottom:12}}>{iQ.q}</div>
                      {iQ.hint&&<div style={{background:`${DS.amber}10`,border:`1px solid ${DS.amber}30`,borderRadius:7,padding:"8px 12px",marginBottom:16,display:"flex",gap:7}}><span style={{color:DS.amber,fontSize:13,flexShrink:0}}>💡</span><span style={{color:DS.textMid,fontSize:12}}>Think about: {iQ.hint}</span></div>}
                      <textarea value={iAns} onChange={e=>setIAns(e.target.value)} rows={5}
                        placeholder={iCat==="hr"?"Use STAR format: Situation → Task → Action → Result. Be specific and authentic...":"Be specific — exact commands, tool names, AWS service names, real examples..."}
                        style={{width:"100%",background:DS.surface,border:`1px solid ${DS.border}`,color:DS.text,padding:"11px 13px",borderRadius:8,fontSize:13,lineHeight:1.65,fontFamily:"'Outfit',sans-serif",marginBottom:12,resize:"none",transition:"border-color .15s"}}
                        onFocus={e=>e.target.style.borderColor=DS.blue} onBlur={e=>e.target.style.borderColor=DS.border}/>
                      <div style={{display:"flex",gap:7}}>
                        <button onClick={submitI} disabled={iLoad||!iAns.trim()} className="btn-p"
                          style={{padding:"9px 18px",background:DS.blue,border:"none",borderRadius:7,color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif",opacity:iLoad||!iAns.trim()?0.4:1,display:"flex",alignItems:"center",gap:6}}>
                          {iLoad?<><span style={{width:12,height:12,border:`2px solid #fff3`,borderTopColor:"#fff",borderRadius:"50%",animation:"spin 1s linear infinite",display:"inline-block"}}/> Evaluating...</>:"Submit →"}
                        </button>
                        <button onClick={pickQuestion} style={{padding:"9px 14px",background:"transparent",border:`1px solid ${DS.border}`,borderRadius:7,color:DS.textMid,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>Skip</button>
                      </div>
                    </Card>
                  ):(
                    <Card style={{padding:"22px 26px"}}>
                      <div style={{display:"flex",gap:9,alignItems:"center",marginBottom:14}}>
                        <div style={{padding:"4px 12px",borderRadius:6,background:`${scoreColor[iFb.score]}18`,border:`1px solid ${scoreColor[iFb.score]}44`,color:scoreColor[iFb.score],fontWeight:800,fontSize:12,letterSpacing:"0.05em"}}>{(iFb.score||"").toUpperCase()}</div>
                        <div style={{display:"flex",gap:2}}>{Array.from({length:5},(_,i)=><span key={i} style={{color:i<iFb.stars?DS.amber:DS.textDim,fontSize:16}}>★</span>)}</div>
                      </div>
                      <div style={{color:DS.text,fontSize:13,lineHeight:1.7,marginBottom:10}}>{iFb.feedback}</div>
                      {iFb.missing&&<div style={{color:DS.amber,fontSize:12,marginBottom:12,display:"flex",gap:6}}><span>⚠️</span><span>Missing: {iFb.missing}</span></div>}
                      <div style={{background:DS.surface,border:`1px solid ${DS.border}`,borderRadius:8,padding:"12px 16px",marginBottom:14}}>
                        <div style={{color:DS.textMid,fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:5}}>Model Answer</div>
                        <div style={{color:DS.text,fontSize:13,lineHeight:1.7}}>{iFb.model}</div>
                      </div>
                      <button onClick={()=>{setIFb(null);setIAns("");setIQ(null);pickQuestion();}} className="btn-p" style={{padding:"9px 18px",background:`linear-gradient(135deg,${DS.amber},#ea580c)`,border:"none",borderRadius:7,color:"#0c0d10",fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>Next Question →</button>
                    </Card>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── DAILY LABS ── */}
      {tab==="labs"&&(
        <div style={{padding:"22px",maxWidth:1080,margin:"0 auto"}}>
          <div style={{marginBottom:18}}>
            <div style={{color:DS.emerald,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:5}}>// HANDS-ON DAILY LABS</div>
            <h2 style={{fontSize:22,fontWeight:800,letterSpacing:"-.03em"}}>Build Real Skills, Step by Step</h2>
            <p style={{color:DS.textMid,fontSize:13,marginTop:3}}>{totalLabDone}/{LABS.length} labs complete · Tick off each step as you do it</p>
          </div>
          {!activeLab?(
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:10}}>
              {LABS.map(lab=>{
                const{done,total,pct:lp}=getLabProgress(lab);
                const labCompleted=labDone[lab.id];
                const current=currDay>=lab.dayRange[0]&&currDay<=lab.dayRange[1];
                const diffCol=lab.difficulty==="Junior"?DS.emerald:lab.difficulty==="Mid"?DS.blue:DS.orange;
                return(
                  <Card key={lab.id} onClick={()=>setActiveLab(lab)} style={{padding:"16px 18px",borderLeft:`3px solid ${labCompleted?DS.emerald:current?diffCol:DS.border}`}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                      <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                        <Badge color={diffCol}>{lab.difficulty}</Badge>
                        {current&&<Badge color={DS.amber}>NOW</Badge>}
                        {labCompleted&&<Badge color={DS.emerald}>✓</Badge>}
                      </div>
                      <span style={{color:DS.textDim,fontSize:10,fontFamily:"'Fira Code',monospace"}}>D{lab.dayRange[0]}-{lab.dayRange[1]}</span>
                    </div>
                    <div style={{color:DS.text,fontSize:14,fontWeight:700,marginBottom:3}}>{lab.title}</div>
                    <div style={{color:DS.textMid,fontSize:12,marginBottom:10,lineHeight:1.5}}>{lab.objective}</div>
                    <div style={{marginBottom:8}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                        <span style={{color:DS.textMid,fontSize:11}}>Progress</span>
                        <span style={{color:diffCol,fontSize:11,fontFamily:"'Fira Code',monospace",fontWeight:600}}>{done}/{total} steps</span>
                      </div>
                      <ProgressBar value={lp} color={diffCol} height={3}/>
                    </div>
                    <div style={{color:DS.amber,fontSize:12,fontWeight:600,fontFamily:"'Fira Code',monospace"}}>⏱ {lab.duration}</div>
                  </Card>
                );
              })}
            </div>
          ):(
            <div className="fade-up">
              <button onClick={()=>setActiveLab(null)} style={{background:"transparent",border:`1px solid ${DS.border}`,borderRadius:6,padding:"5px 12px",cursor:"pointer",color:DS.textMid,fontSize:12,marginBottom:16,fontFamily:"'Outfit',sans-serif"}}>← All Labs</button>
              <div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:14}}>
                {/* Steps panel */}
                <Card style={{padding:"22px 24px"}}>
                  <div style={{marginBottom:16}}>
                    <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:8}}>
                      <Badge color={activeLab.difficulty==="Junior"?DS.emerald:activeLab.difficulty==="Mid"?DS.blue:DS.orange}>{activeLab.difficulty}</Badge>
                      <span style={{color:DS.textMid,fontSize:12}}>Day {activeLab.dayRange[0]}-{activeLab.dayRange[1]} · {activeLab.duration}</span>
                    </div>
                    <h3 style={{fontSize:19,fontWeight:800,letterSpacing:"-.03em",marginBottom:6}}>{activeLab.title}</h3>
                    <p style={{color:DS.textMid,fontSize:13,lineHeight:1.6,marginBottom:12}}>{activeLab.objective}</p>
                    <div style={{marginBottom:4}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                        <span style={{color:DS.textMid,fontSize:12}}>Steps completed</span>
                        <span style={{color:DS.amber,fontSize:12,fontWeight:700,fontFamily:"'Fira Code',monospace"}}>{getLabProgress(activeLab).done}/{getLabProgress(activeLab).total}</span>
                      </div>
                      <ProgressBar value={getLabProgress(activeLab).pct} color={DS.amber} height={5}/>
                    </div>
                  </div>
                  <div style={{color:DS.text,fontSize:12,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:14}}>Lab Steps — Tick each one as you complete it</div>
                  <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    {activeLab.steps.map((step,i)=>{
                      const done=labSteps[`${activeLab.id}_${i}`];
                      const isChallenge=step.startsWith("CHALLENGE")||step.startsWith("WEEK")||step.startsWith("FINAL");
                      return(
                        <div key={i} onClick={()=>toggleStep(activeLab.id,i)}
                          style={{display:"flex",gap:10,alignItems:"flex-start",padding:"10px 12px",borderRadius:9,background:done?`${DS.emerald}08`:isChallenge?`${DS.amber}06`:DS.surface,border:`1px solid ${done?DS.emerald+"33":isChallenge?DS.amber+"22":DS.border}`,cursor:"pointer",transition:"all .15s"}}
                          onMouseEnter={e=>e.currentTarget.style.borderColor=done?DS.emerald:DS.borderHi}
                          onMouseLeave={e=>e.currentTarget.style.borderColor=done?DS.emerald+"33":isChallenge?DS.amber+"22":DS.border}>
                          <div style={{width:22,height:22,borderRadius:5,border:`2px solid ${done?DS.emerald:isChallenge?DS.amber:DS.borderHi}`,background:done?DS.emerald:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:12,fontWeight:800,color:"#0c0d10",marginTop:1}}>
                            {done?"✓":""}
                          </div>
                          <div style={{flex:1}}>
                            {isChallenge&&<div style={{color:DS.amber,fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:3}}>⭐ CHALLENGE</div>}
                            <div style={{color:done?DS.textMid:DS.text,fontSize:13,lineHeight:1.65,fontFamily:step.includes("kubectl")||step.includes("docker")||step.includes("vault")||step.includes("aws")||step.includes("git")||step.startsWith("export")||step.startsWith("curl")||step.includes("helm")?`'Fira Code',monospace`:"'Outfit',sans-serif",textDecoration:done?"line-through":"none"}}>{step}</div>
                          </div>
                          <div style={{color:done?DS.emerald:DS.textDim,fontSize:13,flexShrink:0,marginTop:3}}>{done?"✓":"○"}</div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
                {/* Sidebar */}
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  <Card style={{padding:"16px 18px"}}>
                    <div style={{color:DS.textMid,fontSize:11,fontWeight:700,textTransform:"uppercase",marginBottom:10}}>📦 Deliverable</div>
                    <div style={{color:DS.text,fontSize:13,lineHeight:1.65}}>{activeLab.deliverable}</div>
                  </Card>
                  <Card style={{padding:"16px 18px"}}>
                    <div style={{color:DS.textMid,fontSize:11,fontWeight:700,textTransform:"uppercase",marginBottom:10}}>Resources</div>
                    {(activeLab.resources||["Official docs for tools used","AWS documentation","GitHub: search 'awesome-devsecops'"]).map((r,i,arr)=>(
                      <div key={i} style={{display:"flex",gap:7,padding:"5px 0",borderBottom:i<arr.length-1?`1px solid ${DS.border}`:"none"}}>
                        <span style={{color:DS.cyan,fontSize:11}}>→</span>
                        <span style={{color:DS.text,fontSize:12,fontFamily:"'Fira Code',monospace"}}>{r}</span>
                      </div>
                    ))}
                  </Card>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={()=>toggleLabDone(activeLab.id)}
                      style={{flex:1,padding:"12px",background:labDone[activeLab.id]?`${DS.emerald}20`:`linear-gradient(135deg,${DS.emerald},#059669)`,border:`1px solid ${labDone[activeLab.id]?DS.emerald:DS.emerald}`,borderRadius:9,color:labDone[activeLab.id]?DS.emerald:"#0c0d10",fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>
                      {labDone[activeLab.id]?"✓ Completed":"Mark Complete"}
                    </button>
                  </div>
                  <Card style={{padding:"14px 16px",border:`1px solid ${DS.blue}33`}}>
                    <div style={{color:DS.blue,fontSize:11,fontWeight:700,textTransform:"uppercase",marginBottom:6}}>💡 Stuck?</div>
                    <p style={{color:DS.textMid,fontSize:12,lineHeight:1.6,marginBottom:8}}>Open the Study Bot and paste the step you're stuck on. It'll help you debug.</p>
                    <button onClick={()=>setTab("bot")} style={{padding:"5px 12px",background:`${DS.blue}15`,border:`1px solid ${DS.blue}33`,borderRadius:6,color:DS.blue,fontSize:11,cursor:"pointer",fontFamily:"'Outfit',sans-serif",fontWeight:600}}>Open Study Bot →</button>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── TEACHER ── */}
      {tab==="teacher"&&(
        <div style={{padding:"22px",maxWidth:780,margin:"0 auto",height:"calc(100vh - 98px)",display:"flex",flexDirection:"column"}}>
          <div style={{marginBottom:14}}>
            <div style={{color:DS.rose,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:4}}>// STRICT TEACHER</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h2 style={{fontSize:20,fontWeight:800}}>Daily Check-In</h2>
              <div style={{display:"flex",gap:7}}>
                <Badge color={DS.rose}>Strict Mode</Badge>
                <span style={{color:DS.amber,fontSize:13}}>🔥 {streak}</span>
              </div>
            </div>
            {CURRICULUM[currDay-1]&&(
              <div style={{marginTop:8,background:`${DS.amber}08`,border:`1px solid ${DS.amber}22`,borderRadius:7,padding:"8px 12px",fontSize:12}}>
                <span style={{color:DS.amber,fontWeight:600}}>Day {currDay} task: </span>
                <span style={{color:DS.textMid}}>{CURRICULUM[currDay-1].t}</span>
                <span style={{color:DS.amber}}> · Project: </span>
                <span style={{color:DS.textMid}}>{CURRICULUM[currDay-1].p}</span>
              </div>
            )}
          </div>
          <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:9,marginBottom:12,minHeight:0}}>
            {msgs.map((msg,i)=>(
              <div key={i} style={{display:"flex",justifyContent:msg.role==="user"?"flex-end":"flex-start"}} className="fade-up">
                {msg.role==="assistant"&&<div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${DS.rose},${DS.amber})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0,marginRight:7,alignSelf:"flex-end"}}>⚡</div>}
                <div style={{maxWidth:"80%",padding:"10px 14px",borderRadius:msg.role==="user"?"12px 12px 3px 12px":"12px 12px 12px 3px",background:msg.role==="user"?DS.cardHi:DS.card,border:`1px solid ${msg.role==="user"?DS.borderHi:DS.border}`,fontSize:13,lineHeight:1.7,color:DS.text,whiteSpace:"pre-wrap"}}>
                  {msg.role==="assistant"&&<div style={{color:DS.rose,fontFamily:"'Fira Code',monospace",fontSize:9,fontWeight:600,letterSpacing:"0.1em",marginBottom:4}}>INSTRUCTOR ⚡</div>}
                  {msg.content}
                </div>
              </div>
            ))}
            {chatLoad&&<div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${DS.rose},${DS.amber})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>⚡</div>
              <div style={{padding:"10px 16px",background:DS.card,border:`1px solid ${DS.border}`,borderRadius:"12px 12px 12px 3px",display:"flex",gap:4}}>
                {[0,1,2].map(n=><div key={n} style={{width:5,height:5,borderRadius:"50%",background:DS.rose,opacity:.7}} className={`pulse${n}`}/>)}
              </div>
            </div>}
            <div ref={chatEnd}/>
          </div>
          <div style={{background:DS.card,border:`1px solid ${DS.border}`,borderRadius:12,padding:"10px 12px"}}>
            <div style={{color:DS.textDim,fontFamily:"'Fira Code',monospace",fontSize:10,marginBottom:5}}>Report: task done ✓ · project built 🔨 · what you learned · where you're stuck</div>
            <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
              <textarea value={chatIn} onChange={e=>setChatIn(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMsg();}}} placeholder="Be specific. No vague answers." rows={2}
                style={{flex:1,background:"transparent",border:"none",color:DS.text,fontSize:13,lineHeight:1.65,fontFamily:"'Outfit',sans-serif",resize:"none"}}/>
              <button onClick={sendMsg} disabled={chatLoad||!chatIn.trim()} className="btn-p"
                style={{padding:"8px 14px",background:`linear-gradient(135deg,${DS.rose},${DS.amber})`,border:"none",borderRadius:7,color:"#0c0d10",fontWeight:800,fontSize:11,cursor:"pointer",flexShrink:0,opacity:chatLoad||!chatIn.trim()?0.3:1,fontFamily:"'Outfit',sans-serif",lineHeight:1.4}}>SUBMIT</button>
            </div>
          </div>
        </div>
      )}

      {/* ── STUDY BOT ── */}
      {tab==="bot"&&(
        <div style={{padding:"22px",maxWidth:780,margin:"0 auto",height:"calc(100vh - 98px)",display:"flex",flexDirection:"column"}}>
          <div style={{marginBottom:14}}>
            <div style={{color:DS.blue,fontSize:11,fontFamily:"'Fira Code',monospace",marginBottom:4}}>// STUDY BOT</div>
            <h2 style={{fontSize:20,fontWeight:800}}>Study Helper — Ask Anything</h2>
            <p style={{color:DS.textMid,fontSize:13,marginTop:3}}>No judgment. Just answers. Paste error messages, ask concepts, request examples.</p>
          </div>
          <div style={{background:`${DS.blue}08`,border:`1px solid ${DS.blue}22`,borderRadius:8,padding:"10px 14px",marginBottom:12,display:"flex",flexWrap:"wrap",gap:6}}>
            <span style={{color:DS.textDim,fontSize:11,marginRight:4}}>Try:</span>
            {["Explain K8s RBAC","kubectl apply vs create?","Vault AppRole auth flow","DependsOn in CloudFormation","Debug CrashLoopBackOff","STAR format for HR?","Blue/Green vs Canary"].map(q=>(
              <button key={q} onClick={()=>setBotIn(q)} style={{padding:"2px 9px",background:`${DS.blue}15`,border:`1px solid ${DS.blue}33`,borderRadius:20,color:DS.blue,fontSize:11,cursor:"pointer",fontFamily:"'Outfit',sans-serif"}}>{q}</button>
            ))}
          </div>
          <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:9,marginBottom:12,minHeight:0}}>
            {botMsgs.map((msg,i)=>(
              <div key={i} style={{display:"flex",justifyContent:msg.role==="user"?"flex-end":"flex-start"}} className="fade-up">
                {msg.role==="assistant"&&<div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${DS.blue},${DS.violet})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0,marginRight:7,alignSelf:"flex-end"}}>🤖</div>}
                <div style={{maxWidth:"85%",padding:"10px 14px",borderRadius:msg.role==="user"?"12px 12px 3px 12px":"12px 12px 12px 3px",background:msg.role==="user"?DS.cardHi:DS.card,border:`1px solid ${msg.role==="user"?DS.borderHi:DS.border}`,fontSize:13,lineHeight:1.75,color:DS.text,whiteSpace:"pre-wrap"}}>
                  {msg.role==="assistant"&&<div style={{color:DS.blue,fontFamily:"'Fira Code',monospace",fontSize:9,fontWeight:600,letterSpacing:"0.1em",marginBottom:4}}>STUDY BOT 🤖</div>}
                  {msg.content}
                </div>
              </div>
            ))}
            {botLoad&&<div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
              <div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${DS.blue},${DS.violet})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>🤖</div>
              <div style={{padding:"10px 16px",background:DS.card,border:`1px solid ${DS.border}`,borderRadius:"12px 12px 12px 3px",display:"flex",gap:4}}>
                {[0,1,2].map(n=><div key={n} style={{width:5,height:5,borderRadius:"50%",background:DS.blue,opacity:.7}} className={`pulse${n}`}/>)}
              </div>
            </div>}
            <div ref={botEnd}/>
          </div>
          <div style={{background:DS.card,border:`1px solid ${DS.border}`,borderRadius:12,padding:"10px 12px"}}>
            <div style={{color:DS.textDim,fontFamily:"'Fira Code',monospace",fontSize:10,marginBottom:5}}>Paste error messages, ask concepts, request command examples</div>
            <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
              <textarea value={botIn} onChange={e=>setBotIn(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendBotMsg();}}} placeholder="What are you stuck on?" rows={2}
                style={{flex:1,background:"transparent",border:"none",color:DS.text,fontSize:13,lineHeight:1.65,fontFamily:"'Outfit',sans-serif",resize:"none"}}/>
              <button onClick={sendBotMsg} disabled={botLoad||!botIn.trim()} className="btn-p"
                style={{padding:"8px 14px",background:`linear-gradient(135deg,${DS.blue},${DS.violet})`,border:"none",borderRadius:7,color:"#fff",fontWeight:800,fontSize:11,cursor:"pointer",flexShrink:0,opacity:botLoad||!botIn.trim()?0.3:1,fontFamily:"'Outfit',sans-serif"}}>ASK</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}