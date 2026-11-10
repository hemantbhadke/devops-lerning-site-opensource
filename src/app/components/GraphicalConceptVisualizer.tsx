import { useState } from "react";
import { AlertTriangle, Check, CheckCircle2, ChevronRight, Folder, FolderOpen, Layers, Shield, Terminal, Zap } from "lucide-react";

type GraphicalConceptVisualizerProps = {
  dayNumber: number;
};

export default function GraphicalConceptVisualizer({ dayNumber }: GraphicalConceptVisualizerProps) {
  // Octal permission calculator state (Day 2)
  const [userPerms, setUserPerms] = useState({ r: true, w: true, x: true }); // 7
  const [groupPerms, setGroupPerms] = useState({ r: true, w: false, x: true }); // 5
  const [otherPerms, setOtherPerms] = useState({ r: false, w: false, x: false }); // 0

  // Filesystem explorer state (Day 1)
  const [selectedFolder, setSelectedFolder] = useState<string>("/etc");

  // Calculate octal mode
  const calcOctal = (p: { r: boolean; w: boolean; x: boolean }) => (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0);
  const octalMode = `${calcOctal(userPerms)}${calcOctal(groupPerms)}${calcOctal(otherPerms)}`;
  const formatRwx = (p: { r: boolean; w: boolean; x: boolean }) => `${p.r ? "r" : "-"}${p.w ? "w" : "-"}${p.x ? "x" : "-"}`;
  const symbolicMode = `-${formatRwx(userPerms)}${formatRwx(groupPerms)}${formatRwx(otherPerms)}`;

  // 1. DAY 2: OCTAL PERMISSIONS VISUAL MATRIX
  if (dayNumber === 2 || dayNumber === 7) {
    return (
      <div style={{ background: "#0d1117", border: "1px solid rgba(148, 163, 184, 0.16)", borderRadius: 12, padding: "20px", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Shield size={16} color="#10b981" />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#10b981", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
              Interactive Octal Permissions Matrix
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, color: "#f59e0b", background: "rgba(245, 158, 11, 0.15)", padding: "2px 8px", borderRadius: 4 }}>
              chmod {octalMode}
            </span>
            <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: "#38bdf8" }}>
              {symbolicMode}
            </span>
          </div>
        </div>

        <p style={{ color: "#94a3b8", fontSize: 12, marginBottom: 14 }}>
          Click permission bits below to watch how Linux recalculates octal and symbolic values. Notice how directory traversal requires the execute bit (x).
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {/* USER / OWNER */}
          <div style={{ background: "rgba(15, 23, 42, 0.6)", borderRadius: 8, padding: "12px", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
            <div style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 700, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>
              OWNER (u) = {calcOctal(userPerms)}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {(["r", "w", "x"] as const).map((bit) => (
                <button
                  key={bit}
                  onClick={() => setUserPerms((p) => ({ ...p, [bit]: !p[bit] }))}
                  style={{
                    flex: 1,
                    padding: "6px 0",
                    background: userPerms[bit] ? "rgba(16, 185, 129, 0.2)" : "rgba(255, 255, 255, 0.04)",
                    border: `1px solid ${userPerms[bit] ? "#10b981" : "rgba(148, 163, 184, 0.2)"}`,
                    borderRadius: 4,
                    color: userPerms[bit] ? "#10b981" : "#64748b",
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {bit}
                </button>
              ))}
            </div>
          </div>

          {/* GROUP */}
          <div style={{ background: "rgba(15, 23, 42, 0.6)", borderRadius: 8, padding: "12px", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
            <div style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 700, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>
              GROUP (g) = {calcOctal(groupPerms)}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {(["r", "w", "x"] as const).map((bit) => (
                <button
                  key={bit}
                  onClick={() => setGroupPerms((p) => ({ ...p, [bit]: !p[bit] }))}
                  style={{
                    flex: 1,
                    padding: "6px 0",
                    background: groupPerms[bit] ? "rgba(56, 189, 248, 0.2)" : "rgba(255, 255, 255, 0.04)",
                    border: `1px solid ${groupPerms[bit] ? "#38bdf8" : "rgba(148, 163, 184, 0.2)"}`,
                    borderRadius: 4,
                    color: groupPerms[bit] ? "#38bdf8" : "#64748b",
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {bit}
                </button>
              ))}
            </div>
          </div>

          {/* OTHERS */}
          <div style={{ background: "rgba(15, 23, 42, 0.6)", borderRadius: 8, padding: "12px", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
            <div style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 700, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>
              OTHERS (o) = {calcOctal(otherPerms)}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {(["r", "w", "x"] as const).map((bit) => (
                <button
                  key={bit}
                  onClick={() => setOtherPerms((p) => ({ ...p, [bit]: !p[bit] }))}
                  style={{
                    flex: 1,
                    padding: "6px 0",
                    background: otherPerms[bit] ? "rgba(244, 63, 94, 0.2)" : "rgba(255, 255, 255, 0.04)",
                    border: `1px solid ${otherPerms[bit] ? "#f43f5e" : "rgba(148, 163, 184, 0.2)"}`,
                    borderRadius: 4,
                    color: otherPerms[bit] ? "#f43f5e" : "#64748b",
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {bit}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SECURITY ALERT IF 777 */}
        {octalMode === "777" && (
          <div style={{ marginTop: 12, padding: "8px 12px", background: "rgba(244, 63, 94, 0.15)", border: "1px solid #f43f5e", borderRadius: 6, color: "#fca5a5", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center", gap: 6 }}>
            <AlertTriangle size={14} color="#f43f5e" />
            <span>CRITICAL RISK: Mode 777 grants everyone full write access. Never use 777 in production.</span>
          </div>
        )}
      </div>
    );
  }

  // 2. DAY 1: FILESYSTEM HIERARCHY TREE
  const FOLDERS: Record<string, { desc: string; contents: string; rule: string }> = {
    "/": { desc: "Root of the unified filesystem tree", contents: "bin, boot, dev, etc, home, lib, opt, proc, root, sys, tmp, usr, var", rule: "Everything begins here; no drive letters like C:\\ in Unix" },
    "/etc": { desc: "Editable Text Configuration files", contents: "nginx.conf, hosts, resolv.conf, systemd/system/, passwd, shadow", rule: "Static host configuration files. Do not store binaries here." },
    "/var": { desc: "Variable runtime data & state", contents: "/var/log/auth.log, /var/log/syslog, /var/cache, /var/spool", rule: "Fluctuates constantly; separate partition recommended to avoid filling root /" },
    "/proc": { desc: "Virtual kernel process telemetry", contents: "/proc/cpuinfo, /proc/meminfo, /proc/sys/net/, /proc/[pid]/", rule: "Lives entirely in RAM; exposed by the Linux kernel VFS" },
    "/home": { desc: "User personal home workspaces", contents: "/home/student, /home/developer", rule: "Enforces mode 750 or 700 to protect user files" },
    "/tmp": { desc: "Temporary scratch files", contents: "Session locks, ephemeral sockets", rule: "Enforces sticky bit (1777); cleared on system reboot" }
  };

  return (
    <div style={{ background: "#0d1117", border: "1px solid rgba(148, 163, 184, 0.16)", borderRadius: 12, padding: "20px", marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Folder size={16} color="#38bdf8" />
          <span style={{ fontSize: 12, fontWeight: 700, color: "#38bdf8", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
            Visual Linux Filesystem Tree (FHS 3.0)
          </span>
        </div>
        <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
          Click directory to inspect role
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {Object.keys(FOLDERS).map((dir) => {
          const isSelected = selectedFolder === dir;
          return (
            <button
              key={dir}
              onClick={() => setSelectedFolder(dir)}
              style={{
                padding: "6px 12px",
                background: isSelected ? "rgba(56, 189, 248, 0.2)" : "rgba(255, 255, 255, 0.04)",
                border: `1px solid ${isSelected ? "#38bdf8" : "rgba(148, 163, 184, 0.2)"}`,
                borderRadius: 6,
                color: isSelected ? "#38bdf8" : "#94a3b8",
                fontSize: 12,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {isSelected ? <FolderOpen size={14} /> : <Folder size={14} />}
              <span>{dir}</span>
            </button>
          );
        })}
      </div>

      <div style={{ background: "rgba(15, 23, 42, 0.6)", borderRadius: 8, padding: "14px 16px", border: "1px solid rgba(56, 189, 248, 0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ color: "#38bdf8", fontSize: 14, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace" }}>
            {selectedFolder}
          </span>
          <span style={{ color: "#64748b" }}>—</span>
          <span style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 600 }}>
            {FOLDERS[selectedFolder]?.desc}
          </span>
        </div>
        <div style={{ color: "#94a3b8", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>
          <strong>Sample Entries:</strong> {FOLDERS[selectedFolder]?.contents}
        </div>
        <div style={{ color: "#10b981", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
          <strong>Production SRE Rule:</strong> {FOLDERS[selectedFolder]?.rule}
        </div>
      </div>
    </div>
  );
}
