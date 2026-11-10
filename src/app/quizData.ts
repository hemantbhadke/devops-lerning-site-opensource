export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  bookReference?: string;
};

export const QUIZ_DATABASE: Record<number, QuizQuestion[]> = {
  // Day 1: Linux Filesystem & Navigation
  1: [
    {
      id: "d1-q1",
      question: "According to 'How Linux Works' by Brian Ward, why does Linux treat devices and process states as files under /dev and /proc?",
      options: [
        "To make file sharing easier across local network protocols",
        "Because Unix philosophy uses 'everything is a file' so programs can read devices with the standard VFS system calls (read, write, open)",
        "To save hard drive storage space by caching device drivers",
        "It is a legacy compatibility requirement from MS-DOS"
      ],
      correctIndex: 1,
      explanation: "In Unix and Linux, the Virtual Filesystem (VFS) provides a unified abstraction. By exposing devices (/dev) and kernel telemetry (/proc) as file nodes, any tool like cat, head, or grep can inspect system state using standard system calls.",
      bookReference: "How Linux Works (2nd Edition), Chapter 1: The Big Picture"
    },
    {
      id: "d1-q2",
      question: "What is the key functional difference between /etc and /var?",
      options: [
        "/etc holds static host configuration files, while /var holds variable runtime data such as logs, caches, and spoolers",
        "/etc is encrypted while /var is public",
        "/etc is stored in RAM while /var is stored on NVMe storage",
        "/etc is for user binaries and /var is for system binaries"
      ],
      correctIndex: 0,
      explanation: "/etc (Editable Text Configuration) contains system-wide configuration files that rarely change automatically. /var (Variable) contains data that continually fluctuates during system operation, including logs in /var/log and package caches.",
      bookReference: "Filesystem Hierarchy Standard (FHS 3.0) & How Linux Works"
    }
  ],

  // Day 2: Linux Permissions & Security
  2: [
    {
      id: "d2-q1",
      question: "In standard Linux permission octal notation, what exact access does 'chmod 750 /opt/app' grant?",
      options: [
        "Owner: Read/Write; Group: Read; Others: None",
        "Owner: Read/Write/Execute (7); Group: Read/Execute (5); Others: No access (0)",
        "Owner: Full access (7); Group: Full access (7); Others: Read only (4)",
        "Owner: Read only; Group: Execute only; Others: Write only"
      ],
      correctIndex: 1,
      explanation: "In octal: 4=Read, 2=Write, 1=Execute. Therefore 7 (4+2+1) grants rwx to owner; 5 (4+1) grants r-x to group; and 0 grants no permissions to others. On directories, 'x' is required to traverse (cd into) the directory.",
      bookReference: "GNU Linux Advanced Administration & How Linux Works"
    },
    {
      id: "d2-q2",
      question: "Why is 'chmod 777' considered a catastrophic operational anti-pattern in production environments?",
      options: [
        "It consumes too much CPU memory",
        "It breaks the principle of least privilege, allowing any unprivileged process, compromised container, or local user to overwrite or inject malicious code",
        "Linux kernel ignores mode 777 and causes a kernel panic",
        "It prevents root from deleting the file"
      ],
      correctIndex: 1,
      explanation: "Mode 777 grants universal write permissions. If an application or web daemon has a Remote Code Execution (RCE) flaw, an attacker can modify files, plant backdoors, or tamper with application binaries.",
      bookReference: "DevSecOps Bootcamp & Linux Server Security Cookbook"
    }
  ],

  // Day 3: Processes & Signals
  3: [
    {
      id: "d3-q1",
      question: "When terminating a misbehaving service, why should SREs always issue SIGTERM (kill -15) before SIGKILL (kill -9)?",
      options: [
        "SIGTERM cannot be blocked by processes",
        "SIGTERM gives the process an opportunity to execute cleanup handlers, flush database transactions, close sockets, and delete lock files",
        "SIGKILL is slower than SIGTERM",
        "SIGTERM automatically restarts the application"
      ],
      correctIndex: 1,
      explanation: "SIGTERM (signal 15) allows the application to trap the signal and run graceful shutdown hooks. SIGKILL (signal 9) immediately unmaps the process from the kernel memory tables without letting the process clean up, which can cause database corruption and orphan socket locks.",
      bookReference: "Advanced Bash-Scripting Guide & Site Reliability Engineering (Google)"
    },
    {
      id: "d3-q2",
      question: "What causes a process state to show as 'Z' (Zombie) in 'ps aux'?",
      options: [
        "The process is consuming 100% of the CPU",
        "The process has terminated execution, but its parent process has not yet read its exit status code via the wait() system call",
        "The process was frozen by the Linux OOM killer",
        "The process has no network interface allocated"
      ],
      correctIndex: 1,
      explanation: "A zombie process has already finished executing and released its memory, but its entry remains in the process table so its parent process can read its termination status code. If the parent terminates without waiting, init/systemd (PID 1) adopts the zombie and reaps it.",
      bookReference: "How Linux Works, Chapter 3: Processes"
    }
  ],

  // Day 4: Systemd Deep Dive
  4: [
    {
      id: "d4-q1",
      question: "What is the critical functional difference between 'systemctl start foo' and 'systemctl enable foo'?",
      options: [
        "'start' runs the service immediately in the current session; 'enable' creates symlinks in systemd targets so it starts automatically on next boot",
        "'start' boots the service on reboot; 'enable' runs it now",
        "'enable' grants root privileges; 'start' runs as guest",
        "There is no difference; they are aliases"
      ],
      correctIndex: 0,
      explanation: "'systemctl start' controls the immediate runtime state. 'systemctl enable' reads the [Install] section of the unit file and creates symlinks in target directories (such as /etc/systemd/system/multi-user.target.wants/) so systemd starts it upon future system boots.",
      bookReference: "Linux Server Administration Cookbook"
    }
  ],

  // Day 6: Text Processing & Log Parsing
  6: [
    {
      id: "d6-q1",
      question: "In the pipeline 'grep \"Failed password\" /var/log/auth.log | awk \"{print \\$11}\" | sort | uniq -c | sort -nr', why is 'sort' required before 'uniq -c'?",
      options: [
        "'uniq' only detects adjacent duplicate lines in the stream; without prior sorting, duplicate lines scattered throughout the file will not be counted together",
        "'uniq' fails with an error if input is unsorted",
        "'sort' compresses the log file in memory",
        "'awk' cannot output strings without sorting"
      ],
      correctIndex: 0,
      explanation: "The Unix 'uniq' utility works in a single streaming pass and only compares each line to the immediately preceding line. Sorting the stream brings all identical IP addresses together into contiguous blocks so 'uniq -c' accurately counts total occurrences.",
      bookReference: "Command Line Kung Fu & Advanced Bash-Scripting Guide"
    }
  ],

  // Day 8-12: Networking & Firewalls
  8: [
    {
      id: "d8-q1",
      question: "According to 'Designing and Implementing Linux Firewalls', what is the default target action that a hardened firewall policy should enforce on the INPUT chain?",
      options: [
        "ACCEPT all packets and log warnings",
        "DROP (or REJECT) all inbound packets by default, explicitly whitelisting only required ports (e.g. SSH:22, HTTPS:443)",
        "FORWARD packets to the local loopback interface",
        "QUEUE packets in memory until a user logs in"
      ],
      correctIndex: 1,
      explanation: "A default-deny posture (DROP policy) ensures that any unknown, unsolicited, or probing packets are discarded immediately. Only explicitly allowed ports with stateful tracking (ESTABLISHED, RELATED) are accepted.",
      bookReference: "Designing and Implementing Linux Firewalls and QoS using netfilter"
    }
  ],

  // Day 29-35: Docker Fundamentals
  29: [
    {
      id: "d29-q1",
      question: "Which Linux kernel features make containers possible without running a separate virtual machine hypervisor?",
      options: [
        "BIOS virtualization extensions (VT-x / AMD-V)",
        "Linux Namespaces (for isolation of PID, NET, MNT, IPC, UTS) and Control Groups / cgroups (for resource quotas)",
        "VirtualBox guest kernel modules",
        "Kernel swap memory partitions"
      ],
      correctIndex: 1,
      explanation: "Containers are simply isolated Linux processes. Namespaces restrict what a process can see (process tree, network interfaces, filesystem mounts), while cgroups restrict how much resource (CPU, RAM, block I/O) the process can consume.",
      bookReference: "Docker in Action & Building Microservices"
    }
  ],
  32: [
    {
      id: "d32-q1",
      question: "In multi-stage Docker builds, what is the primary security and operational benefit of using a distroless or alpine runtime base?",
      options: [
        "It eliminates package managers (apt/apk), compilers (gcc, go), shells (bash/sh), and unnecessary C libraries, drastically shrinking image size and reducing CVE attack surface",
        "It makes Docker run on Windows without WSL",
        "It disables container networking",
        "It encrypts the container memory"
      ],
      correctIndex: 0,
      explanation: "By building binaries in a heavyweight SDK stage and copying only the compiled executable into a distroless image, you strip out tools that attackers use to escalate privileges (shells, downloaders, package managers), leaving 0 known critical CVEs.",
      bookReference: "DevSecOps Bootcamp & Effective DevOps"
    }
  ],

  // Day 43: Kubernetes Architecture
  43: [
    {
      id: "d43-q1",
      question: "According to 'DevOps with Kubernetes', which control plane component is the ONLY one that reads from and writes directly to the etcd key-value store?",
      options: [
        "kube-scheduler",
        "kube-controller-manager",
        "kube-apiserver",
        "kubelet"
      ],
      correctIndex: 2,
      explanation: "The kube-apiserver is the single point of entry and the sole component that directly interfaces with etcd. All other components (scheduler, controllers, kubelet) communicate with etcd exclusively through the apiserver REST API.",
      bookReference: "DevOps with Kubernetes & Kubernetes Patterns"
    }
  ],

  // Day 48: Health Probes
  48: [
    {
      id: "d48-q1",
      question: "What happens when a Kubernetes Pod's READINESS probe fails vs when its LIVENESS probe fails?",
      options: [
        "Readiness failure removes the pod IP from Service endpoints so no traffic is routed to it; Liveness failure causes kubelet to restart or recreate the container",
        "Readiness failure restarts the node; Liveness failure logs a warning",
        "Both probes cause the container to be terminated immediately",
        "Readiness failure deletes the Deployment"
      ],
      correctIndex: 0,
      explanation: "Readiness probes determine whether an application is ready to accept user traffic (e.g., after loading caches or warming up connections). If it fails, traffic is diverted. Liveness probes detect deadlocks or frozen processes; if it fails, the container is killed and restarted.",
      bookReference: "DevOps with Kubernetes & Building Microservices"
    }
  ],

  // Day 106: Observability
  106: [
    {
      id: "d106-q1",
      question: "In Prometheus PromQL, what metric type should be used with the 'rate()' function to calculate queries-per-second over a time window?",
      options: [
        "Gauge (values that go up and down)",
        "Counter (monotonically increasing integer that resets to 0 on restart)",
        "Histogram bucket counts",
        "Summary quantiles"
      ],
      correctIndex: 1,
      explanation: "The rate() function in PromQL calculates the per-second average rate of increase of the time series in the range vector. It is specifically designed for Counters and automatically handles counter resets when a process restarts.",
      bookReference: "Site Reliability Engineering (Google) & Prometheus: Up & Running"
    }
  ],

  // Day 132: Ansible for DevOps
  132: [
    {
      id: "d132-q1",
      question: "Why is Ansible referred to as an 'agentless' automation and configuration management system?",
      options: [
        "It doesn't require any background service, custom daemon, or open ports on managed target servers; it executes over standard OpenSSH using SFTP/SCP and Python",
        "It only works with cloud providers and cannot manage Linux virtual machines",
        "It requires a central Master server with persistent TLS socket connections to every host",
        "It runs commands purely in the browser without contacting remote hosts"
      ],
      correctIndex: 0,
      explanation: "Unlike agent-based systems (like Puppet or Chef) that require a background agent daemon installed and running on every node, Ansible connects directly over standard OpenSSH using SFTP or SCP to transfer temporary Python execution modules, execute them, and clean them up.",
      bookReference: "Ansible for DevOps by Jeff Geerling — Chapter 1: Introduction to Ansible"
    },
    {
      id: "d132-q2",
      question: "What does the core principle of 'Idempotency' guarantee in Ansible playbook execution?",
      options: [
        "Executing the playbook a second time will fail with an error if files exist",
        "Executing the playbook multiple times produces the exact same desired system state without performing unnecessary modifications or unintended side-effects",
        "Tasks are executed simultaneously in random order across nodes",
        "Every task always restarts all services regardless of configuration status"
      ],
      correctIndex: 1,
      explanation: "Idempotency means that an operation can be applied multiple times without changing the result beyond the initial application. In Ansible, tasks check the current state; if the file, package, or service already matches the declaration, Ansible flags 'ok' and skips modification.",
      bookReference: "Ansible for DevOps by Jeff Geerling — Chapter 3: Playbooks & Idempotent Tasks"
    },
    {
      id: "d132-q3",
      question: "In an Ansible playbook, when is a 'handler' task triggered?",
      options: [
        "Before any pre_tasks run",
        "Immediately whenever it is defined in the YAML file",
        "Only when a task that specifies 'notify: handler_name' actually results in a 'changed' status, typically executed at the end of the play",
        "Handlers run only when a task fails with an exit code > 0"
      ],
      correctIndex: 2,
      explanation: "Handlers are special tasks that only execute when notified by another task that reported a 'changed' state. Handlers typically run once at the very end of a play, ensuring services like Nginx or PostgreSQL are only restarted once even if multiple config files were updated.",
      bookReference: "Ansible for DevOps by Jeff Geerling — Chapter 4: Handlers & Variable Management"
    }
  ]
};

export const getQuizForDay = (dayNumber: number): QuizQuestion[] => {
  if (QUIZ_DATABASE[dayNumber]) {
    return QUIZ_DATABASE[dayNumber];
  }
  // Generic fallback quiz based on curriculum day
  return [
    {
      id: `gen-q1-${dayNumber}`,
      question: `What is the primary operational objective when completing the Day ${dayNumber} hands-on laboratory?`,
      options: [
        "Run commands blindly without checking system context",
        "Inspect system baseline state, apply reproducible configuration, and verify operational output with evidence",
        "Delete logs to save disk space",
        "Disable all authentication checks"
      ],
      correctIndex: 1,
      explanation: "Production DevOps and SRE practice requires validating state before and after execution, ensuring changes are idempotent, documented, and evidence-backed.",
      bookReference: "Effective DevOps: Building a Culture of Collaboration, Affinity, and Tooling"
    },
    {
      id: `gen-q2-${dayNumber}`,
      question: "Why should infrastructure and deployment configurations always be version-controlled in Git?",
      options: [
        "It provides an immutable audit trail, enables peer review, supports automated CI/CD gating, and makes rollbacks deterministic",
        "Git is required by the Linux kernel to run processes",
        "It decreases network latency of the application",
        "It replaces the need for cloud backups"
      ],
      correctIndex: 0,
      explanation: "Treating infrastructure and delivery manifests as code ensures every change is traceable, auditable, and easily reversible in the event of an incident.",
      bookReference: "Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation"
    }
  ];
};
