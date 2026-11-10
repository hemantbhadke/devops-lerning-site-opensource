import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Code2,
  Copy,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  RotateCcw,
  Server,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import type { CurriculumDay } from "../curriculum";
import { getToolProfile, simulateToolCommand, type ToolProfile } from "../toolProfiles";
import { getLearningGuide } from "../learningQuality";
import { COURSES, type TopicItem } from "../courseData";
import CourseVisualArchitecture from "./CourseVisualArchitecture";
import InteractiveQuiz from "./InteractiveQuiz";
import LabProjectWorkspace from "./LabProjectWorkspace";
import GraphicalConceptVisualizer from "./GraphicalConceptVisualizer";

type LessonDetail = {
  duration: string;
  summary: string;
  objectives: string[];
  concepts: Array<{ title: string; body: string }>;
  steps: Array<{ instruction: string; command: string; expected: string }>;
  challenge: string;
};

type UnixLabProps = {
  day: CurriculumDay;
  done: boolean;
  onClose: () => void;
  onComplete: () => void;
};

type FsEntry = {
  type: "file" | "directory";
  content?: string;
  mode: string;
};

type TerminalLine = {
  kind: "command" | "output" | "error";
  text: string;
};

type DeepDive = {
  whyItMatters: string;
  commands: Array<{ command: string; purpose: string; note: string }>;
  mistakes: Array<{ problem: string; fix: string }>;
  checks: Array<{ question: string; answer: string }>;
  realWorld: string;
};

const DETAILS: Record<number, LessonDetail> = {
  1: {
    duration: "45–60 min",
    summary:
      "Learn how Linux organizes files and how to move confidently through the filesystem without relying on a graphical file manager.",
    objectives: [
      "Explain the purpose of /etc, /var, /home, /tmp, and /proc",
      "Navigate using absolute and relative paths",
      "Inspect files and directories with ls, cat, head, and find",
    ],
    concepts: [
      { title: "Everything is a file", body: "Devices, processes, configuration, and logs are exposed through one filesystem tree rooted at /." },
      { title: "Absolute vs relative paths", body: "An absolute path begins with /. A relative path begins from your current working directory." },
      { title: "Safe exploration", body: "Start with read-only commands such as pwd, ls, cat, head, and find before changing a system." },
    ],
    steps: [
      { instruction: "Confirm your current location.", command: "pwd", expected: "/home/student" },
      { instruction: "Inspect the root filesystem.", command: "ls /", expected: "Core directories including etc, home, tmp, and var" },
      { instruction: "Read the simulated operating-system metadata.", command: "cat /etc/os-release", expected: "Ubuntu release information" },
      { instruction: "Find the largest sample log files.", command: "find /var -size +1M -type f | head", expected: "A list of files under /var/log" },
    ],
    challenge: "Create ~/academy/day-1, add a notes.txt file, then list the directory to prove it exists.",
  },
  2: {
    duration: "60 min",
    summary:
      "Understand Linux identity, groups, ownership, and permission bits—the controls behind almost every secure server configuration.",
    objectives: ["Read rwx permissions", "Translate common octal modes", "Use chmod safely", "Explain user and group identity"],
    concepts: [
      { title: "Three permission scopes", body: "Permissions are evaluated for the owning user, owning group, and everyone else." },
      { title: "Octal notation", body: "Read is 4, write is 2, execute is 1. A mode of 750 means rwx for user, r-x for group, and --- for others." },
      { title: "Least privilege", body: "Grant only the access required for a task, and avoid broad modes such as 777." },
    ],
    steps: [
      { instruction: "Inspect your current identity.", command: "id", expected: "UID, primary GID, and group membership" },
      { instruction: "Create a practice script.", command: "touch deploy.sh", expected: "An empty file in /home/student" },
      { instruction: "Make it executable for only you.", command: "chmod 700 deploy.sh", expected: "Mode changes to rwx------" },
      { instruction: "Verify the permission bits.", command: "ls -l", expected: "deploy.sh is shown with rwx------" },
    ],
    challenge: "Create an app directory and set it to mode 750. Explain why group members can enter it but cannot modify it.",
  },
  3: {
    duration: "60 min",
    summary: "Learn how Linux represents running work, how to inspect resource use, and how signals control process behavior.",
    objectives: ["Read a process list", "Distinguish PID and PPID", "Explain signals", "Understand foreground and background jobs"],
    concepts: [
      { title: "Processes have identities", body: "Every process has a PID, an owner, a parent, resource usage, and a current state." },
      { title: "Signals", body: "SIGTERM requests a graceful shutdown; SIGKILL forces termination and should be a last resort." },
      { title: "Job control", body: "A shell can run commands in the foreground or background and reconnect to suspended jobs." },
    ],
    steps: [
      { instruction: "View a concise process list.", command: "ps", expected: "Shell and sample service processes" },
      { instruction: "View a detailed process list.", command: "ps aux", expected: "CPU and memory columns for each process" },
      { instruction: "Read the process command manual.", command: "man ps", expected: "A short command reference" },
      { instruction: "Review active shell jobs.", command: "jobs", expected: "No active jobs in the fresh sandbox" },
    ],
    challenge: "Write monitor.sh with touch, change it to mode 700, and describe how a real monitor would use pgrep, a loop, and sleep.",
  },
  4: {
    duration: "60–75 min",
    summary: "Explore how systemd starts, supervises, and records the state of long-running Linux services.",
    objectives: ["Explain units and targets", "Read service status", "Understand enable vs start", "Use journal logs for diagnosis"],
    concepts: [
      { title: "Units", body: "systemd models services, timers, mounts, sockets, and other resources as unit files." },
      { title: "Start vs enable", body: "Starting affects the current boot. Enabling configures a unit to start during future boots." },
      { title: "Logs first", body: "When a service fails, inspect systemctl status and journalctl before changing configuration." },
    ],
    steps: [
      { instruction: "Inspect the sample web service.", command: "systemctl status academy-web", expected: "An active simulated service" },
      { instruction: "Read recent service logs.", command: "journalctl -u academy-web", expected: "Startup and listening messages" },
      { instruction: "Inspect the example unit file.", command: "cat /etc/systemd/system/academy-web.service", expected: "Unit, Service, and Install sections" },
    ],
    challenge: "Identify the command systemd runs and the target that would start this service automatically.",
  },
  5: {
    duration: "45–60 min",
    summary: "Learn the package lifecycle on Debian-based systems and how to write repeatable bootstrap automation.",
    objectives: ["Distinguish apt and dpkg", "Refresh package metadata", "Inspect installed packages", "Describe idempotent installation"],
    concepts: [
      { title: "Package metadata", body: "apt update refreshes repository indexes; it does not upgrade installed software." },
      { title: "Dependency resolution", body: "apt resolves dependencies, while dpkg operates on individual .deb packages." },
      { title: "Idempotency", body: "A bootstrap script should produce the same result when run repeatedly." },
    ],
    steps: [
      { instruction: "Refresh simulated repository metadata.", command: "apt update", expected: "Repository indexes reported as current" },
      { instruction: "Inspect a package.", command: "apt show curl", expected: "Package description and version" },
      { instruction: "List installed packages.", command: "dpkg -l", expected: "A small simulated package inventory" },
    ],
    challenge: "Create bootstrap.sh, make it executable, and outline the commands needed to install curl, git, htop, nginx, tree, and vim.",
  },
  6: {
    duration: "75 min",
    summary: "Combine small text tools into pipelines that turn noisy logs into useful operational information.",
    objectives: ["Filter with grep", "Select fields with awk and cut", "Sort and count values", "Build readable pipelines"],
    concepts: [
      { title: "One tool, one job", body: "Unix tools stay useful by doing one transformation well and composing through pipes." },
      { title: "Standard streams", body: "stdin carries input, stdout carries normal output, and stderr carries diagnostics." },
      { title: "Build incrementally", body: "Run each pipeline stage separately, verify it, and only then add the next stage." },
    ],
    steps: [
      { instruction: "Read the sample authentication log.", command: "cat /var/log/auth.log", expected: "Successful and failed SSH events" },
      { instruction: "Filter failed logins.", command: "grep 'Failed password' /var/log/auth.log", expected: "Only failed authentication lines" },
      { instruction: "Count failed attempts by source IP.", command: "grep 'Failed password' /var/log/auth.log | awk '{print $11}' | sort | uniq -c | sort -nr", expected: "192.0.2.10 appears most often" },
    ],
    challenge: "Modify the pipeline conceptually so that it returns only the top five source addresses.",
  },
  7: {
    duration: "90 min",
    summary: "Bring the week together by designing a defensive shell script that reports system health and returns meaningful exit codes.",
    objectives: ["Structure a Bash script", "Use variables and conditionals", "Create reusable functions", "Choose meaningful exit codes"],
    concepts: [
      { title: "Fail visibly", body: "Scripts should return non-zero when work fails and send diagnostics to stderr." },
      { title: "Small functions", body: "Separate disk, memory, process, and service checks so each can be tested independently." },
      { title: "Quote variables", body: "Quoting expansions prevents whitespace and wildcard characters from changing command behavior." },
    ],
    steps: [
      { instruction: "Create the assessment script.", command: "touch health_check.sh", expected: "A new file in your home directory" },
      { instruction: "Restrict and enable execution.", command: "chmod 700 health_check.sh", expected: "Only the owner has access" },
      { instruction: "Inspect disk capacity.", command: "df -h", expected: "Human-readable filesystem usage" },
      { instruction: "Inspect memory capacity.", command: "free -m", expected: "Memory totals in MiB" },
    ],
    challenge: "Design health_check.sh with disk, memory, CPU, and academy-web checks. It should exit 1 if any threshold is breached.",
  },
};

const DEEP_DIVES: Record<number, DeepDive> = {
  1: {
    whyItMatters:
      "Most incidents begin with a navigation question: where is the configuration, log, binary, process data, or temporary state? Fast filesystem navigation shortens diagnosis time and helps you avoid editing the wrong file.",
    commands: [
      { command: "pwd", purpose: "Print the current working directory.", note: "Run this before a risky relative-path command." },
      { command: "ls -lah /var/log", purpose: "List logs with hidden files, permissions, and readable sizes.", note: "-l is long format, -a includes hidden entries, -h formats sizes." },
      { command: "cd ..", purpose: "Move to the parent directory.", note: ". means current directory; .. means parent directory." },
      { command: "find /var -type f -size +1M", purpose: "Find regular files larger than 1 MiB under /var.", note: "Limit the starting path to avoid slow, noisy searches." },
      { command: "head -n 20 FILE", purpose: "Read the first 20 lines without opening an editor.", note: "Use tail for the end of a file and tail -f for live logs." },
    ],
    mistakes: [
      { problem: "Running commands without checking the current directory.", fix: "Use pwd and ls before creating, moving, or deleting files." },
      { problem: "Confusing /home with /root.", fix: "/home contains regular-user homes; /root is the root user's private home." },
      { problem: "Searching from / when a narrower path is known.", fix: "Start find in /var/log, /etc, or the application directory." },
    ],
    checks: [
      { question: "What is the difference between / and /root?", answer: "/ is the root of the entire filesystem. /root is the home directory of the root user." },
      { question: "Why is /proc unusual?", answer: "It is a virtual filesystem generated by the kernel to expose process and system information rather than ordinary files stored on disk." },
    ],
    realWorld: "During an outage, you might move from /etc/nginx for configuration to /var/log/nginx for errors and /proc for process-level evidence.",
  },
  2: {
    whyItMatters:
      "Permissions are a primary security boundary. A deployment can fail because a service cannot read a file, while an overly broad permission can expose credentials or allow unauthorized modification.",
    commands: [
      { command: "id", purpose: "Show the current UID, GID, and supplementary groups.", note: "Groups often grant access to Docker, logs, or deployment directories." },
      { command: "ls -l FILE", purpose: "Display type, permission bits, owner, and group.", note: "Read the first character separately: d is directory and - is regular file." },
      { command: "chmod 750 PATH", purpose: "Set rwx for owner, r-x for group, and no access for others.", note: "Directory execute permission means permission to enter/traverse it." },
      { command: "chown USER:GROUP PATH", purpose: "Change owning user and group.", note: "Changing ownership normally requires elevated privileges." },
      { command: "umask", purpose: "Display the mask used for default permissions.", note: "A common 022 mask produces files at 644 and directories at 755." },
    ],
    mistakes: [
      { problem: "Using chmod 777 to quickly fix access.", fix: "Identify the correct owner/group and grant the minimum required mode." },
      { problem: "Assuming write permission on a file controls deletion.", fix: "Deletion is controlled by write and execute permission on the containing directory." },
      { problem: "Forgetting directory execute permission.", fix: "A readable directory still cannot be traversed without x permission." },
    ],
    checks: [
      { question: "What does mode 640 mean?", answer: "The owner can read and write, the group can read, and everyone else has no access." },
      { question: "Why can Docker group membership be security-sensitive?", answer: "A user who can control the Docker daemon can usually mount host files and effectively gain root-level access." },
    ],
    realWorld: "A web service commonly runs as a dedicated user, reads configuration owned by root, and writes only to a narrowly scoped data or log directory.",
  },
  3: {
    whyItMatters:
      "Reliable operations require knowing whether work is running, blocked, consuming resources, or repeatedly crashing. Process inspection is the first step before restarting anything.",
    commands: [
      { command: "ps aux", purpose: "Show processes from all users with CPU and memory data.", note: "Look at PID, state, %CPU, %MEM, and COMMAND together." },
      { command: "pgrep -af NAME", purpose: "Find matching PIDs and full command lines.", note: "Safer and clearer than parsing ps with grep." },
      { command: "kill -TERM PID", purpose: "Request a graceful process shutdown.", note: "Give the process time to clean up before considering SIGKILL." },
      { command: "jobs", purpose: "List jobs controlled by the current shell.", note: "This is not a system-wide process list." },
      { command: "nice -n 10 COMMAND", purpose: "Start work at a lower CPU scheduling priority.", note: "Higher nice values mean lower priority." },
    ],
    mistakes: [
      { problem: "Using kill -9 as the first response.", fix: "Send SIGTERM first so the process can flush data and release resources." },
      { problem: "Killing a PID without verifying the command.", fix: "Confirm with ps -fp PID or pgrep -af NAME immediately before sending a signal." },
      { problem: "Confusing jobs with processes.", fix: "jobs covers this shell's job table; ps covers operating-system processes." },
    ],
    checks: [
      { question: "What is a parent process?", answer: "The process that created another process. Its identifier is shown as the child's PPID." },
      { question: "What creates a zombie process?", answer: "A child has exited, but its parent has not yet collected the exit status with wait()." },
    ],
    realWorld: "When a service is slow, inspect CPU, memory, state, and command-line arguments before restarting it and losing useful evidence.",
  },
  4: {
    whyItMatters:
      "systemd is the control plane for most Linux services. Understanding unit state and journal output lets you diagnose startup failures without guessing or repeatedly rebooting a server.",
    commands: [
      { command: "systemctl status UNIT", purpose: "Show loaded state, active state, PID, and recent logs.", note: "A failed unit often includes the exact exit code." },
      { command: "systemctl start UNIT", purpose: "Start a unit now.", note: "This does not configure future boots." },
      { command: "systemctl enable UNIT", purpose: "Configure a unit to start at boot.", note: "Use enable --now when both effects are intended." },
      { command: "journalctl -u UNIT -n 50", purpose: "Show the newest 50 journal entries for one unit.", note: "Add -f to follow new entries live." },
      { command: "systemctl daemon-reload", purpose: "Reload unit definitions after editing files.", note: "It does not automatically restart the service." },
    ],
    mistakes: [
      { problem: "Editing a unit and restarting without daemon-reload.", fix: "Reload systemd's unit definitions before restarting the unit." },
      { problem: "Treating enabled as equivalent to running.", fix: "Enabled describes boot behavior; active describes current runtime state." },
      { problem: "Ignoring the service user and working directory.", fix: "Check User, Group, WorkingDirectory, Environment, and file permissions." },
    ],
    checks: [
      { question: "What is the difference between restart and reload?", answer: "Restart stops and starts the process. Reload asks a supported service to reread configuration without a full stop." },
      { question: "Where should a custom local unit normally live?", answer: "A common location is /etc/systemd/system, which takes precedence over vendor units." },
    ],
    realWorld: "A production diagnosis often follows status → journal logs → unit definition → referenced configuration → permissions → controlled restart.",
  },
  5: {
    whyItMatters:
      "Package operations change the software supply chain of a server. You need predictable versions, trusted repositories, repeatable installation, and a clear record of what changed.",
    commands: [
      { command: "apt update", purpose: "Refresh package indexes from configured repositories.", note: "Run before searching or installing when metadata may be stale." },
      { command: "apt install PACKAGE", purpose: "Install a package and required dependencies.", note: "In automation, use noninteractive flags carefully and inspect failures." },
      { command: "apt show PACKAGE", purpose: "Display version, dependencies, and description.", note: "Use apt-cache policy to inspect candidate and installed versions." },
      { command: "dpkg -l", purpose: "List packages known to the local dpkg database.", note: "ii at the start generally means installed and configured." },
      { command: "dpkg -S /path/file", purpose: "Identify which package owns a file.", note: "Useful when tracing where a binary or configuration came from." },
    ],
    mistakes: [
      { problem: "Assuming apt update upgrades software.", fix: "It only refreshes metadata; apt upgrade changes installed packages." },
      { problem: "Using curl | sudo bash without review.", fix: "Verify source, checksum/signature, contents, and required privileges." },
      { problem: "Writing bootstrap scripts that fail on the second run.", fix: "Check state and use package-manager operations that are safe to repeat." },
    ],
    checks: [
      { question: "What is the difference between apt and dpkg?", answer: "apt works with repositories and resolves dependencies; dpkg installs and queries individual Debian packages locally." },
      { question: "Why pin a package version?", answer: "To keep environments reproducible and avoid untested changes during installation." },
    ],
    realWorld: "Production images often pin or snapshot dependencies, scan them for vulnerabilities, and rebuild regularly rather than patching servers manually.",
  },
  6: {
    whyItMatters:
      "Logs are high-volume text streams. Pipelines let you answer operational questions quickly without copying data into spreadsheets or writing a full program.",
    commands: [
      { command: "grep -E 'ERROR|WARN' FILE", purpose: "Filter lines using an extended regular expression.", note: "Add -i for case-insensitive matching and -n for line numbers." },
      { command: "awk '{print $11}'", purpose: "Print the eleventh whitespace-delimited field.", note: "Validate field positions because log formats can vary." },
      { command: "sort | uniq -c", purpose: "Group equal adjacent values and count them.", note: "uniq only groups adjacent matches, so sorting first is important." },
      { command: "sort -nr", purpose: "Sort numerically in descending order.", note: "This moves the largest counts to the top." },
      { command: "tee report.txt", purpose: "Write pipeline output to a file and keep displaying it.", note: "Useful for evidence collection during an incident." },
    ],
    mistakes: [
      { problem: "Building a long pipeline without testing stages.", fix: "Add one command at a time and inspect the output after every stage." },
      { problem: "Parsing variable log formats by a fixed field number.", fix: "Confirm the format or use structured JSON fields when available." },
      { problem: "Using cat unnecessarily for a single file.", fix: "Most tools accept a filename directly, such as grep PATTERN FILE." },
    ],
    checks: [
      { question: "Why must sort normally come before uniq -c?", answer: "uniq counts only consecutive duplicate lines; sort places equal values next to one another." },
      { question: "What does a pipe transfer?", answer: "It connects the stdout of the command on the left to the stdin of the command on the right." },
    ],
    realWorld: "The same mental model applies to cloud logs: filter early, extract stable fields, aggregate, sort, and preserve the query used to produce the result.",
  },
  7: {
    whyItMatters:
      "Shell scripts become operational tools. Clear inputs, predictable output, meaningful exit codes, and safe failure behavior let monitoring systems and other engineers trust them.",
    commands: [
      { command: "#!/usr/bin/env bash", purpose: "Select Bash through the current environment.", note: "The shebang must be the first line of an executable script." },
      { command: "set -Eeuo pipefail", purpose: "Fail on errors, unset variables, and failed pipeline stages.", note: "Understand each option; strict mode does not replace error handling." },
      { command: "if CONDITION; then ... fi", purpose: "Run logic based on command success or an expression.", note: "In shell, exit status 0 means success." },
      { command: "function_name() { ...; }", purpose: "Define reusable script logic.", note: "Keep functions focused and pass values through arguments." },
      { command: "exit 1", purpose: "Return a failure status to the caller.", note: "Use 0 for success and document other codes if they have special meanings." },
    ],
    mistakes: [
      { problem: "Using unquoted variables such as $file.", fix: "Use \"$file\" unless word splitting and glob expansion are explicitly intended." },
      { problem: "Printing errors to normal output.", fix: "Send diagnostics to stderr with >&2 so automation can separate results from errors." },
      { problem: "Reporting a problem but still exiting 0.", fix: "Track failures and return a non-zero status when a health check fails." },
    ],
    checks: [
      { question: "Why do exit codes matter?", answer: "Schedulers, CI systems, systemd, and monitoring tools use them to decide whether a command succeeded." },
      { question: "Why use functions in a health-check script?", answer: "They isolate checks, improve readability, make testing easier, and prevent repeated logic." },
    ],
    realWorld: "A production health script should be noninteractive, time-bounded, safe to repeat, explicit about thresholds, and readable by both humans and monitoring tools.",
  },
};

const buildLesson = (day: CurriculumDay, profile: ToolProfile): LessonDetail => ({
  duration: day.t.includes("ASSESSMENT") || day.t.includes("CAPSTONE") ? "90–120 min" : "60–75 min",
  summary: `${profile.description} This lesson focuses on: ${day.t}`,
  objectives: [
    `Explain the core ${profile.shortLabel} concepts in today's topic`,
    `Run and interpret common commands in the ${profile.environment}`,
    "Recognize security, reliability, and troubleshooting considerations",
    "Produce the assigned project deliverable with evidence",
  ],
  concepts: profile.concepts,
  steps: profile.commands.map((item) => ({
    instruction: item.purpose,
    command: item.command,
    expected: item.output.split("\n")[0],
  })),
  challenge: day.p,
});

const buildDeepDive = (day: CurriculumDay, profile: ToolProfile): DeepDive => ({
  whyItMatters: `${day.t} is part of the ${profile.label} track. In production, this skill supports repeatable delivery, faster diagnosis, controlled access, and safer change management.`,
  commands: profile.commands.map((item) => ({
    command: item.command,
    purpose: item.purpose,
    note: `Run this in the ${profile.environment}; verify identity, context, and scope before making changes.`,
  })),
  mistakes: [
    { problem: "Running a command against the wrong account, cluster, subscription, or environment.", fix: "Verify the active identity and context before every change." },
    { problem: "Copying a command without understanding its scope or rollback path.", fix: "Inspect the plan, affected resources, dependencies, and recovery procedure first." },
    { problem: "Treating a successful command as proof that the system is healthy.", fix: "Validate logs, status, security controls, telemetry, and user-facing behavior." },
  ],
  checks: [
    { question: `What should you verify before operating in ${profile.label}?`, answer: "Confirm identity, environment, target scope, permissions, expected impact, and the rollback or recovery path." },
    { question: "What evidence should be saved after the lab?", answer: `Keep the commands, relevant output, configuration, validation results, and a short explanation of how they prove the deliverable: ${day.p}` },
  ],
  realWorld: `A production ${profile.shortLabel} change should be reviewed, reproducible, observable, least-privileged, and validated after deployment rather than judged only by a successful command exit.`,
});

const INITIAL_FS: Record<string, FsEntry> = {
  "/": { type: "directory", mode: "755" },
  "/etc": { type: "directory", mode: "755" },
  "/etc/os-release": { type: "file", mode: "644", content: 'NAME="Ubuntu"\nVERSION="22.04.4 LTS (Jammy Jellyfish)"\nID=ubuntu' },
  "/etc/systemd": { type: "directory", mode: "755" },
  "/etc/systemd/system": { type: "directory", mode: "755" },
  "/etc/systemd/system/academy-web.service": {
    type: "file",
    mode: "644",
    content:
      "[Unit]\nDescription=Academy practice web server\nAfter=network.target\n\n[Service]\nExecStart=/usr/bin/python3 -m http.server 8888\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target",
  },
  "/home": { type: "directory", mode: "755" },
  "/home/student": { type: "directory", mode: "750" },
  "/home/student/README.txt": {
    type: "file",
    mode: "644",
    content: "Welcome to the DevSecOps Academy Unix sandbox.\nType help to see available commands.",
  },
  "/proc": { type: "directory", mode: "555" },
  "/tmp": { type: "directory", mode: "777" },
  "/var": { type: "directory", mode: "755" },
  "/var/log": { type: "directory", mode: "755" },
  "/var/log/auth.log": {
    type: "file",
    mode: "640",
    content:
      "Mar 12 09:14:02 academy sshd[824]: Failed password for invalid user admin from 192.0.2.10 port 41422 ssh2\nMar 12 09:14:09 academy sshd[829]: Failed password for student from 198.51.100.4 port 51002 ssh2\nMar 12 09:14:15 academy sshd[835]: Failed password for root from 192.0.2.10 port 41430 ssh2\nMar 12 09:15:01 academy sshd[842]: Accepted publickey for student from 203.0.113.8 port 60211 ssh2",
  },
  "/var/log/syslog": { type: "file", mode: "640", content: "academy systemd[1]: Started Academy practice environment." },
};

const normalizePath = (cwd: string, rawPath = ".") => {
  const expandedPath = rawPath === "~" ? "/home/student" : rawPath.startsWith("~/") ? `/home/student/${rawPath.slice(2)}` : rawPath;
  const source = expandedPath.startsWith("/") ? expandedPath : `${cwd}/${expandedPath}`;
  const parts = source.split("/");
  const resolved: string[] = [];
  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") resolved.pop();
    else resolved.push(part);
  }
  return `/${resolved.join("/")}` || "/";
};

const parentPath = (path: string) => (path === "/" ? "/" : path.slice(0, path.lastIndexOf("/")) || "/");
const baseName = (path: string) => (path === "/" ? "/" : path.slice(path.lastIndexOf("/") + 1));

const modeText = (entry: FsEntry) => {
  const bits: Record<string, string> = {
    "0": "---",
    "1": "--x",
    "2": "-w-",
    "3": "-wx",
    "4": "r--",
    "5": "r-x",
    "6": "rw-",
    "7": "rwx",
  };
  return `${entry.type === "directory" ? "d" : "-"}${entry.mode.split("").map((n) => bits[n] || "---").join("")}`;
};

function BrowserTerminal({ day, profile }: { day: number; profile: ToolProfile }) {
  const storageKey = "academy_unix_sandbox";
  const [fs, setFs] = useState<Record<string, FsEntry>>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "") || INITIAL_FS;
    } catch {
      return INITIAL_FS;
    }
  });
  const [cwd, setCwd] = useState("/home/student");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    { kind: "output", text: `DevSecOps Academy ${profile.label} Lab — Day ${day}` },
    { kind: "output", text: `Training environment: ${profile.environment}. Type help for available commands.` },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(fs));
  }, [fs]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const listChildren = (path: string) =>
    Object.entries(fs)
      .filter(([entryPath]) => entryPath !== path && parentPath(entryPath) === path)
      .sort(([a], [b]) => a.localeCompare(b));

  const output = (text: string, kind: TerminalLine["kind"] = "output") => {
    if (text) setLines((current) => [...current, { kind, text }]);
  };

  const execute = (raw: string) => {
    const command = raw.trim();
    if (!command) return;
    setLines((current) => [...current, { kind: "command", text: `student@academy:${cwd}$ ${command}` }]);
    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);

    if (command === "clear") {
      setLines([]);
      return;
    }

    const simulatedOutput = simulateToolCommand(command, profile);
    if (simulatedOutput) {
      output(simulatedOutput);
      return;
    }

    if (command.includes("|")) {
      if (command.includes("Failed password") && command.includes("awk") && command.includes("uniq -c")) {
        output("      2 192.0.2.10\n      1 198.51.100.4");
      } else if (command.startsWith("find /var")) {
        output("/var/log/auth.log\n/var/log/syslog");
      } else {
        output("This guided sandbox supports the lesson pipelines. Try the exact command shown in the current step.", "error");
      }
      return;
    }

    const match = command.match(/^(\S+)(?:\s+(.*))?$/);
    if (!match) return;
    const name = match[1];
    const args = match[2]?.trim() || "";

    switch (name) {
      case "help":
        output(
          `Featured ${profile.shortLabel} commands:\n${profile.commands.map((item) => `  ${item.command}`).join("\n")}\n\nCommon sandbox commands:\n  pwd  ls [-l] [path]  cd [path]  cat <file>\n  mkdir [-p] <path>  touch <file>  chmod <mode> <path>\n  docker  kubectl  helm  istioctl  terraform  aws  az\n  git  gh  vault  trivy  semgrep  argocd  mlflow\n  history  clear  reset`,
        );
        break;
      case "pwd":
        output(cwd);
        break;
      case "whoami":
        output("student");
        break;
      case "id":
        output("uid=1000(student) gid=1000(student) groups=1000(student),27(sudo),1001(devops)");
        break;
      case "groups":
        output("student sudo devops");
        break;
      case "cd": {
        const target = normalizePath(cwd, args || "/home/student");
        if (!fs[target]) output(`cd: ${args}: No such file or directory`, "error");
        else if (fs[target].type !== "directory") output(`cd: ${args}: Not a directory`, "error");
        else setCwd(target);
        break;
      }
      case "ls": {
        const tokens = args.split(/\s+/).filter(Boolean);
        const long = tokens.includes("-l") || tokens.includes("-la") || tokens.includes("-al");
        const pathArg = tokens.find((token) => !token.startsWith("-")) || ".";
        const target = normalizePath(cwd, pathArg);
        const entry = fs[target];
        if (!entry) {
          output(`ls: cannot access '${pathArg}': No such file or directory`, "error");
          break;
        }
        const items = entry.type === "directory" ? listChildren(target) : [[target, entry] as [string, FsEntry]];
        output(
          items.length
            ? items
                .map(([path, item]) => (long ? `${modeText(item)} 1 student devops ${String(item.content?.length || 4096).padStart(5)} ${baseName(path)}` : baseName(path)))
                .join(long ? "\n" : "  ")
            : "",
        );
        break;
      }
      case "cat":
      case "head": {
        const fileArg = args.split(/\s+/).filter((arg) => !arg.startsWith("-")).pop() || "";
        const target = normalizePath(cwd, fileArg);
        if (!fs[target]) output(`${name}: ${fileArg}: No such file`, "error");
        else if (fs[target].type === "directory") output(`${name}: ${fileArg}: Is a directory`, "error");
        else {
          const content = fs[target].content || "";
          output(name === "head" ? content.split("\n").slice(0, 10).join("\n") : content);
        }
        break;
      }
      case "mkdir": {
        const pathArg = args.replace(/^-p\s+/, "").trim();
        if (!pathArg) {
          output("mkdir: missing operand", "error");
          break;
        }
        const target = normalizePath(cwd, pathArg);
        const parents = target.split("/").filter(Boolean);
        let current = "";
        const next = { ...fs };
        for (const part of parents) {
          current += `/${part}`;
          if (!next[current]) next[current] = { type: "directory", mode: "755" };
        }
        setFs(next);
        break;
      }
      case "touch": {
        if (!args) {
          output("touch: missing file operand", "error");
          break;
        }
        const target = normalizePath(cwd, args);
        if (!fs[parentPath(target)]) output(`touch: cannot touch '${args}': parent directory does not exist`, "error");
        else setFs((current) => ({ ...current, [target]: current[target] || { type: "file", mode: "644", content: "" } }));
        break;
      }
      case "chmod": {
        const [mode, pathArg] = args.split(/\s+/);
        const target = normalizePath(cwd, pathArg);
        if (!/^[0-7]{3}$/.test(mode || "") || !pathArg) output("chmod: use chmod <3-digit-mode> <path>", "error");
        else if (!fs[target]) output(`chmod: cannot access '${pathArg}': No such file or directory`, "error");
        else setFs((current) => ({ ...current, [target]: { ...current[target], mode } }));
        break;
      }
      case "echo": {
        const redirect = args.match(/^(.*?)\s*>\s*(\S+)$/);
        if (redirect) {
          const target = normalizePath(cwd, redirect[2]);
          setFs((current) => ({
            ...current,
            [target]: { type: "file", mode: current[target]?.mode || "644", content: redirect[1].replace(/^["']|["']$/g, "") },
          }));
        } else output(args.replace(/^["']|["']$/g, ""));
        break;
      }
      case "grep": {
        const grepMatch = args.match(/^['"]?(.+?)['"]?\s+(\S+)$/);
        if (!grepMatch) output("grep: use grep <pattern> <file>", "error");
        else {
          const target = normalizePath(cwd, grepMatch[2]);
          const content = fs[target]?.content;
          if (content === undefined) output(`grep: ${grepMatch[2]}: No such file`, "error");
          else output(content.split("\n").filter((line) => line.includes(grepMatch[1])).join("\n"));
        }
        break;
      }
      case "find":
        output(args.startsWith("/var") ? "/var/log/auth.log\n/var/log/syslog" : Object.keys(fs).filter((path) => path.startsWith(normalizePath(cwd, args.split(" ")[0] || "."))).join("\n"));
        break;
      case "ps":
        output(
          args === "aux"
            ? "USER       PID %CPU %MEM COMMAND\nroot         1  0.0  0.1 /sbin/init\nwww-data   418  0.1  0.8 python3 -m http.server 8888\nstudent    733  0.0  0.2 bash"
            : "  PID TTY          TIME CMD\n  733 pts/0    00:00:00 bash\n  912 pts/0    00:00:00 ps",
        );
        break;
      case "jobs":
        output("No active jobs.");
        break;
      case "df":
        output("Filesystem      Size  Used Avail Use% Mounted on\n/dev/vda1        30G  6.2G   22G  23% /\ntmpfs           512M     0  512M   0% /tmp");
        break;
      case "free":
        output("              total        used        free      shared  buff/cache   available\nMem:           4096        1120        1840          64        1136        2700\nSwap:          1024           0        1024");
        break;
      case "systemctl":
        output(
          args === "status academy-web"
            ? "● academy-web.service - Academy practice web server\n     Loaded: loaded; enabled\n     Active: active (running)\n   Main PID: 418 (python3)"
            : "Sandbox supports: systemctl status academy-web",
        );
        break;
      case "journalctl":
        output(
          args.includes("academy-web")
            ? "academy systemd[1]: Started Academy practice web server.\nacademy python3[418]: Serving HTTP on 0.0.0.0 port 8888"
            : "Sandbox supports: journalctl -u academy-web",
        );
        break;
      case "apt":
        if (args === "update") output("Hit:1 http://archive.ubuntu.com/ubuntu jammy InRelease\nReading package lists... Done\nAll packages are up to date.");
        else if (args.startsWith("show ")) output(`Package: ${args.slice(5)}\nVersion: 1.0-academy\nStatus: available\nDescription: Simulated package metadata for this browser lab.`);
        else output("Sandbox supports: apt update, apt show <package>");
        break;
      case "dpkg":
        output(args === "-l" ? "ii  bash   5.1   amd64  GNU Bourne Again SHell\nii  curl   7.81  amd64  command line data transfer tool\nii  git    2.34  amd64  fast version control system" : "Sandbox supports: dpkg -l");
        break;
      case "man":
        output(
          args
            ? `${args.toUpperCase()}(1)\nNAME\n    ${args} — Academy sandbox command\n\nTIP\n    Use '${args} --help' on a real Linux machine for the complete reference.`
            : "What manual page do you want?",
        );
        break;
      case "history":
        output(history.concat(command).map((item, index) => `${String(index + 1).padStart(4)}  ${item}`).join("\n"));
        break;
      case "reset":
        setFs(INITIAL_FS);
        setCwd("/home/student");
        output("Sandbox reset to its original state.");
        break;
      default:
        output(`${name}: command not found. Type help to see supported commands.`, "error");
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    execute(input);
    setInput("");
  };

  const navigateHistory = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!history.length || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    event.preventDefault();
    const next =
      event.key === "ArrowUp"
        ? Math.min(history.length - 1, historyIndex + 1)
        : Math.max(-1, historyIndex - 1);
    setHistoryIndex(next);
    setInput(next === -1 ? "" : history[history.length - 1 - next]);
  };

  return (
    <div className="unix-terminal">
      <div className="terminal-bar">
        <div className="terminal-title"><Terminal size={14} /> EFSF-OPS // {profile.environment.toLowerCase().replace(/\s+/g, "-")}</div>
        <button type="button" className="icon-button" onClick={() => execute("reset")} title="Reset sandbox"><RotateCcw size={14} /></button>
      </div>
      <div className="terminal-screen" ref={scrollRef} aria-live="polite">
        {lines.map((line, index) => (
          <pre key={`${index}-${line.text}`} className={`terminal-line ${line.kind}`}>{line.text}</pre>
        ))}
        <form onSubmit={submit} className="terminal-input-row">
          <span style={{ color: "#10b981", fontWeight: 700 }}>student@efsf-ops:{cwd}$</span>
          <input
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={navigateHistory}
            aria-label="Unix command"
            autoFocus
          />
        </form>
      </div>
      <div className="terminal-note">EFSF-OPS isolated simulation sandbox · No live cloud or host mutation</div>
    </div>
  );
}

export default function UnixLab({ day, done, onClose, onComplete }: UnixLabProps) {
  const profile = getToolProfile(day);
  const detail = DETAILS[day.d] || buildLesson(day, profile);
  const deepDive = DEEP_DIVES[day.d] || buildDeepDive(day, profile);
  const guide = getLearningGuide(day, profile);
  const matchedTopic = useMemo(() => {
    return COURSES.flatMap((c) => c.topics).find((t) => t.dayNumber === day.d) || null;
  }, [day.d]);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [reflection, setReflection] = useState("");
  const [confidence, setConfidence] = useState("practicing");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [cockpitView, setCockpitView] = useState<"terminal" | "architecture">("terminal");
  const [sessionTab, setSessionTab] = useState<"guide" | "quiz" | "project" | "review">("guide");

  const copyCommand = (cmd: string) => {
    try {
      navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(null), 1800);
    } catch {
      // fallback
    }
  };

  useEffect(() => {
    try {
      setCompletedSteps(JSON.parse(localStorage.getItem(`academy_lab_steps_${day.d}`) || "{}"));
      setReflection(localStorage.getItem(`academy_reflection_${day.d}`) || "");
      setConfidence(localStorage.getItem(`academy_confidence_${day.d}`) || "practicing");
    } catch {
      setCompletedSteps({});
      setReflection("");
      setConfidence("practicing");
    }
  }, [day.d]);

  const toggleStep = (index: number) => {
    const next = { ...completedSteps, [index]: !completedSteps[index] };
    setCompletedSteps(next);
    localStorage.setItem(`academy_lab_steps_${day.d}`, JSON.stringify(next));
  };
  const stepsDone = detail.steps.filter((_, index) => completedSteps[index]).length;
  const teacherReady = stepsDone === detail.steps.length && reflection.trim().length >= 30 && confidence === "ready";

  return (
    <section className="lesson-shell">
      <div className="lesson-topbar">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
            <div className="lesson-kicker" style={{ color: profile.color, margin: 0 }}>
              DAY {day.d} · {profile.label.toUpperCase()} LAB
            </div>
            {matchedTopic?.stage && (
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 10,
                  fontWeight: 800,
                  fontFamily: "'JetBrains Mono', monospace",
                  background:
                    matchedTopic.stage === "BEGINNER"
                      ? "rgba(16,185,129,0.18)"
                      : matchedTopic.stage === "INTERMEDIATE"
                      ? "rgba(56,189,248,0.18)"
                      : matchedTopic.stage === "ADVANCED"
                      ? "rgba(245,158,11,0.18)"
                      : "rgba(168,85,247,0.2)",
                  border: `1px solid ${
                    matchedTopic.stage === "BEGINNER"
                      ? "#10b981"
                      : matchedTopic.stage === "INTERMEDIATE"
                      ? "#38bdf8"
                      : matchedTopic.stage === "ADVANCED"
                      ? "#f59e0b"
                      : "#c084fc"
                  }`,
                  color:
                    matchedTopic.stage === "BEGINNER"
                      ? "#10b981"
                      : matchedTopic.stage === "INTERMEDIATE"
                      ? "#38bdf8"
                      : matchedTopic.stage === "ADVANCED"
                      ? "#f59e0b"
                      : "#c084fc",
                }}
              >
                {matchedTopic.stage === "BEGINNER"
                  ? "🌱 BEGINNER FOUNDATION"
                  : matchedTopic.stage === "INTERMEDIATE"
                  ? "⚡ INTERMEDIATE OPERATIONS"
                  : matchedTopic.stage === "ADVANCED"
                  ? "🔥 ADVANCED INTERNALS"
                  : "🏆 CAPSTONE ARCHITECTURE"}
              </span>
            )}
          </div>
          <h2>{day.t}</h2>
          <p>{detail.summary}</p>

          {/* PRIMARY LITERATURE / BOOK CITATION REFERENCE BANNER */}
          {matchedTopic?.bookCitation && (
            <div
              style={{
                margin: "12px 0 10px",
                padding: "10px 14px",
                borderRadius: 8,
                background: "rgba(56, 189, 248, 0.08)",
                border: "1px solid rgba(56, 189, 248, 0.28)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <BookOpen size={16} color="#38bdf8" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: 12, color: "#cbd5e1" }}>
                <span style={{ color: "#38bdf8", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                  Authoritative Literature:{" "}
                </span>
                <span>{matchedTopic.bookCitation}</span>
              </div>
            </div>
          )}

          {/* DEEP DIVE ENGINE PRIMITIVES */}
          {matchedTopic?.deepDiveConcepts && matchedTopic.deepDiveConcepts.length > 0 && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0 4px", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
                Under-the-Hood:
              </span>
              {matchedTopic.deepDiveConcepts.map((concept, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: 10,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: "2px 8px",
                    borderRadius: 4,
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    color: "#e2e8f0",
                  }}
                >
                  ⚙ {concept}
                </span>
              ))}
            </div>
          )}
        </div>
        <button type="button" className="close-button" onClick={onClose} aria-label="Close lesson"><X size={18} /></button>
      </div>

      <div className="lesson-meta">
        <span><BookOpen size={14} /> {detail.duration}</span>
        <span><Code2 size={14} /> {detail.steps.length} guided commands</span>
        <span><Terminal size={14} /> {profile.environment}</span>
      </div>

      {/* 4 LEARNING SESSION TABS: GUIDED LAB, INTERACTIVE QUIZ, CAPSTONE PROJECT, INSTRUCTOR REVIEW */}
      <div style={{ display: "flex", gap: 8, margin: "14px 0 20px", flexWrap: "wrap", borderBottom: "1px solid rgba(148, 163, 184, 0.15)", paddingBottom: 10 }}>
        {[
          { id: "guide", label: "📘 Guided Lab & Theory", badge: `${detail.steps.length} Steps` },
          { id: "quiz", label: "🧩 Interactive Quiz", badge: "Knowledge Check" },
          { id: "project", label: "🚀 Hands-on Project", badge: "+100 XP" },
          { id: "review", label: "🎓 Instructor Review", badge: guide.difficulty },
        ].map((tab) => {
          const isActive = sessionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSessionTab(tab.id as any)}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                background: isActive ? "rgba(16, 185, 129, 0.18)" : "rgba(255, 255, 255, 0.04)",
                border: `1px solid ${isActive ? "#10b981" : "rgba(148, 163, 184, 0.2)"}`,
                color: isActive ? "#10b981" : "#94a3b8",
                fontSize: 12,
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                transition: "all 0.15s ease",
              }}
            >
              <span>{tab.label}</span>
              <span
                style={{
                  fontSize: 10,
                  padding: "1px 6px",
                  borderRadius: 4,
                  background: isActive ? "rgba(16, 185, 129, 0.25)" : "rgba(255, 255, 255, 0.06)",
                  color: isActive ? "#ffffff" : "#64748b",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lesson-grid">
        <div className="lesson-content">
          {sessionTab === "guide" && (
            <>
              {/* GRAPHICAL CONCEPT VISUALIZER */}
              <GraphicalConceptVisualizer dayNumber={day.d} />

              <div className="lesson-card">
                <div className="section-title"><span>01</span> Learning objectives</div>
                <div className="objective-grid">
                  {detail.objectives.map((objective) => <div key={objective}><Check size={14} /> {objective}</div>)}
                </div>
              </div>

              <div className="lesson-card">
                <div className="section-title"><span>02</span> Concepts to understand</div>
                <div className="why-it-matters">
                  <Server size={16} />
                  <div><strong>Why this matters in DevSecOps</strong><p>{deepDive.whyItMatters}</p></div>
                </div>
                <div className="concept-list">
                  {detail.concepts.map((concept) => (
                    <div key={concept.title}>
                      <h4>{concept.title}</h4>
                      <p>{concept.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lesson-card">
                <div className="section-title"><span>03</span> Command reference</div>
                <div className="command-table">
                  {deepDive.commands.map((item) => (
                    <div className="command-row" key={item.command}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                        <code>{item.command}</code>
                        <button
                          type="button"
                          title="Copy command"
                          onClick={() => copyCommand(item.command)}
                          style={{
                            padding: "2px 7px",
                            borderRadius: 4,
                            background: copiedCmd === item.command ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.06)",
                            border: `1px solid ${copiedCmd === item.command ? "#10b981" : "rgba(255,255,255,0.12)"}`,
                            color: copiedCmd === item.command ? "#10b981" : "#94a3b8",
                            fontSize: 10,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4
                          }}
                        >
                          {copiedCmd === item.command ? <Check size={11}/> : <Copy size={11}/>}
                          <span>{copiedCmd === item.command ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <div><strong>{item.purpose}</strong><span>{item.note}</span></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lesson-card">
                <div className="section-title"><span>04</span> Guided practice</div>
                <div className="step-list">
                  {detail.steps.map((step, index) => {
                    const checked = completedSteps[index];
                    return (
                      <div className={`lab-step ${checked ? "complete" : ""}`} key={step.command}>
                        <button type="button" className="step-check" onClick={() => toggleStep(index)}>
                          {checked ? <Check size={14} /> : <Circle size={14} />}
                        </button>
                        <div>
                          <div className="step-label">STEP {index + 1}</div>
                          <p>{step.instruction}</p>
                          <div style={{display:"flex",alignItems:"center",gap:8,margin:"6px 0",flexWrap:"wrap"}}>
                            <code>{step.command}</code>
                            <button
                              type="button"
                              title="Copy command"
                              onClick={() => copyCommand(step.command)}
                              style={{
                                padding: "3px 9px",
                                borderRadius: 6,
                                background: copiedCmd === step.command ? "rgba(16,185,129,0.22)" : "rgba(255,255,255,0.08)",
                                border: `1px solid ${copiedCmd === step.command ? "#10b981" : "rgba(255,255,255,0.15)"}`,
                                color: copiedCmd === step.command ? "#10b981" : "#cbd5e1",
                                fontSize: 11,
                                fontWeight: 600,
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 5
                              }}
                            >
                              {copiedCmd === step.command ? <Check size={12}/> : <Copy size={12}/>}
                              <span>{copiedCmd === step.command ? "Copied!" : "Copy command"}</span>
                            </button>
                          </div>
                          <div className="expected"><ChevronRight size={13} /> Expected: {step.expected}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="challenge-card">
                <Lightbulb size={19} />
                <div>
                  <div className="challenge-label">INDEPENDENT CHALLENGE</div>
                  <p>{detail.challenge}</p>
                </div>
              </div>

              <div className="lesson-card">
                <div className="section-title"><span>05</span> Operational pitfalls from the field</div>
                <div className="real-world-note">
                  <Server size={16} />
                  <div><strong>On a real system</strong><p>{deepDive.realWorld}</p></div>
                </div>
                <div className="mistake-list">
                  {deepDive.mistakes.map((item) => (
                    <div key={item.problem}>
                      <AlertTriangle size={15} />
                      <div><strong>{item.problem}</strong><p>{item.fix}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* PRODUCTION OUTAGE CASE STUDY & SRE ROOT CAUSE ANALYSIS */}
              {matchedTopic?.productionIncident && (
                <div
                  className="lesson-card"
                  style={{
                    border: "1px solid rgba(239, 68, 68, 0.35)",
                    background: "rgba(239, 68, 68, 0.04)",
                  }}
                >
                  <div className="section-title" style={{ color: "#f87171" }}>
                    <span style={{ background: "rgba(239, 68, 68, 0.2)", color: "#ef4444" }}>06</span>
                    <span>Production Outage Case Study & SRE Drill</span>
                    <span
                      style={{
                        fontSize: 10,
                        padding: "2px 6px",
                        borderRadius: 4,
                        background: "#ef4444",
                        color: "#ffffff",
                        fontWeight: 800,
                        marginLeft: 8,
                      }}
                    >
                      P1 / P2 DRILL
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginTop: 12 }}>
                    <AlertTriangle size={20} color="#ef4444" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <h4 style={{ color: "#f87171", fontSize: 14, margin: "0 0 6px 0", fontFamily: "'Space Grotesk', sans-serif" }}>
                        Real-World Failure & Outage Scenario
                      </h4>
                      <p style={{ color: "#cbd5e1", fontSize: 13, lineHeight: 1.55, margin: 0 }}>
                        {matchedTopic.productionIncident}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* FRIENDLY CALLOUT TO ADVANCE TO QUIZ */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(16,185,129,0.08))", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 12 }}>
                <div>
                  <div style={{ color: "#f59e0b", fontSize: 13, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                    Ready to test your knowledge?
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: 11 }}>
                    Take the authoritative knowledge check to earn +100 XP.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSessionTab("quiz")}
                  style={{
                    padding: "8px 16px",
                    background: "#f59e0b",
                    color: "#070a12",
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 12,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6
                  }}
                >
                  <span>Take Quiz →</span>
                </button>
              </div>
            </>
          )}

          {sessionTab === "quiz" && (
            <div>
              <InteractiveQuiz dayNumber={day.d} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "rgba(56, 189, 248, 0.08)", border: "1px solid rgba(56, 189, 248, 0.25)", borderRadius: 12 }}>
                <div>
                  <div style={{ color: "#38bdf8", fontSize: 13, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                    Next: Hands-on Capstone Micro-Project
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: 11 }}>
                    Apply what you learned with starter templates and terminal verification.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSessionTab("project")}
                  style={{
                    padding: "8px 16px",
                    background: "#38bdf8",
                    color: "#070a12",
                    borderRadius: 8,
                    fontWeight: 700,
                    fontSize: 12,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6
                  }}
                >
                  <span>Go to Project →</span>
                </button>
              </div>
            </div>
          )}

          {sessionTab === "project" && (
            <LabProjectWorkspace day={day} profile={profile} onProjectDone={onComplete} />
          )}

          {sessionTab === "review" && (
            <div className="lesson-card teacher-review-card">
              <div className="teacher-review-header">
                <div className="section-title"><span>01</span> Teacher review</div>
                <span className={`readiness-badge ${teacherReady ? "ready" : ""}`}>{teacherReady ? "Ready for assessment" : "Evidence required"}</span>
              </div>
              <div className="teacher-note">
                <ClipboardCheck size={17} />
                <div><strong>Instructor verdict · {guide.difficulty}</strong><p>{guide.teacherNote}</p></div>
              </div>

              <div className="study-plan">
                {guide.studyPlan.map((item) => (
                  <div key={item.phase}>
                    <span>{item.time}</span>
                    <strong>{item.phase}</strong>
                    <p>{item.action}</p>
                  </div>
                ))}
              </div>

              <div className="teacher-columns">
                <div>
                  <h4>Before you start</h4>
                  {guide.prerequisites.map((item) => <p key={item}><Check size={12}/>{item}</p>)}
                </div>
                <div>
                  <h4>Evidence to submit</h4>
                  {guide.evidence.map((item) => <p key={item}><FileText size={12}/>{item}</p>)}
                </div>
              </div>

              <div className="rubric-table">
                {guide.rubric.map((item) => (
                  <div key={item.criterion}><strong>{item.criterion}</strong><span>{item.pass}</span></div>
                ))}
              </div>

              <div className="extension-task">
                <strong>For deeper learning</strong>
                <p>{guide.extension}</p>
              </div>

              <label className="reflection-field">
                <span>Your reflection <small>minimum 30 characters for teacher readiness</small></span>
                <textarea
                  value={reflection}
                  onChange={(event) => {
                    setReflection(event.target.value);
                    localStorage.setItem(`academy_reflection_${day.d}`, event.target.value);
                  }}
                  placeholder="What did you build, what failed, how did you diagnose it, and what would you change in production?"
                  rows={4}
                />
              </label>
              <div className="confidence-row">
                <span>Self-assessment</span>
                {[
                  { id: "need-help", label: "Need help" },
                  { id: "practicing", label: "Still practicing" },
                  { id: "ready", label: "Can explain it" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={confidence === item.id ? "active" : ""}
                    onClick={() => {
                      setConfidence(item.id);
                      localStorage.setItem(`academy_confidence_${day.d}`, item.id);
                    }}
                  >{item.label}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="terminal-column">
          {/* SEGMENTED TOGGLE: TERMINAL VS VISUAL TOPOLOGY */}
          <div style={{ display: "flex", gap: 6, marginBottom: 12, background: "#0d1117", padding: "4px", borderRadius: 8, border: "1px solid rgba(148,163,184,0.18)" }}>
            <button
              type="button"
              onClick={() => setCockpitView("terminal")}
              style={{
                flex: 1,
                padding: "6px 12px",
                borderRadius: 6,
                background: cockpitView === "terminal" ? "rgba(16,185,129,0.2)" : "transparent",
                border: cockpitView === "terminal" ? "1px solid #10b981" : "none",
                color: cockpitView === "terminal" ? "#10b981" : "#94a3b8",
                fontSize: 11,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <Terminal size={13} />
              <span>&gt;_ Interactive CLI</span>
            </button>
            <button
              type="button"
              onClick={() => setCockpitView("architecture")}
              style={{
                flex: 1,
                padding: "6px 12px",
                borderRadius: 6,
                background: cockpitView === "architecture" ? "rgba(56,189,248,0.2)" : "transparent",
                border: cockpitView === "architecture" ? "1px solid #38bdf8" : "none",
                color: cockpitView === "architecture" ? "#38bdf8" : "#94a3b8",
                fontSize: 11,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <Layers size={13} />
              <span>⚡ Visual Architecture</span>
            </button>
          </div>

          {cockpitView === "terminal" ? (
            <BrowserTerminal day={day.d} profile={profile} />
          ) : (
            <div style={{ background: "#0d1117", border: "1px solid rgba(148,163,184,0.2)", borderRadius: 12, padding: "16px" }}>
              <CourseVisualArchitecture courseId={profile.id} color={profile.color} />
            </div>
          )}

          <div className="terminal-help">
            <strong>Practice tip</strong>
            <p>Type the guided commands in the terminal or switch to Visual Architecture to inspect live component topology.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
