import { Award, Flame, Shield, Sparkles, Terminal, Trophy, User, Zap } from "lucide-react";

type LeaderboardViewProps = {
  currentUsername: string;
  totalDone: number;
};

const TOP_PILOTS = [
  { rank: 1, name: "Hemant Bhadke", callsign: "HB-01 Ver.Ka", xp: 14750, streak: 42, completedDays: 168, level: "Fleet Admiral", badges: ["NT-D Overdrive", "Cluster Commander", "Zero-Trust Sentinel", "Kernel Hacker"] },
  { rank: 2, name: "Alex Chen", callsign: "KubeNinja", xp: 12400, streak: 28, completedDays: 142, level: "Platform Lead", badges: ["Cluster Commander", "GitOps Pioneer"] },
  { rank: 3, name: "Sarah Jenkins", callsign: "SRE-Valkyrie", xp: 10850, streak: 21, completedDays: 125, level: "Senior SRE", badges: ["Chaos Tamer", "OTel Specialist"] },
  { rank: 4, name: "Vikram Malhotra", callsign: "CloudSec-09", xp: 9600, streak: 19, completedDays: 110, level: "DevSecOps Eng", badges: ["Vault Master", "eBPF Ranger"] },
  { rank: 5, name: "Elena Rostova", callsign: "ByteSurge", xp: 8750, streak: 15, completedDays: 100, level: "DevOps Engineer", badges: ["Docker Ace", "Terraform Pro"] },
  { rank: 6, name: "Marcus Vance", callsign: "InfraPilot", xp: 7900, streak: 14, completedDays: 91, level: "DevOps Engineer", badges: ["Linux Specialist", "CI/CD Builder"] },
  { rank: 7, name: "Priya Sharma", callsign: "AeroKernel", xp: 6850, streak: 10, completedDays: 78, level: "Junior DevOps", badges: ["Linux Specialist"] },
];

export default function LeaderboardView({ currentUsername, totalDone }: LeaderboardViewProps) {
  const userXP = totalDone * 100;
  const userLevel = totalDone >= 140 ? "Platform Lead" : totalDone >= 84 ? "DevOps Engineer" : totalDone >= 28 ? "Junior DevOps" : "Cadet Pilot";

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 0" }}>
      {/* HEADER BANNER */}
      <div style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(16,185,129,0.05))", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 16, padding: "28px 32px", marginBottom: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.35)", color: "#f59e0b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, marginBottom: 12 }}>
            <Trophy size={13} />
            <span>GLOBAL PILOT LEADERBOARD</span>
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif" }}>
            EFSF-OPS Vanguard Rankings
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 14, maxWidth: 640, lineHeight: 1.6 }}>
            Earn 100 XP for every completed laboratory mission, maintain your daily deployment streak, and unlock prestige operational badges.
          </p>
        </div>

        {/* USER QUICK STATS CARD */}
        <div style={{ background: "#0d1117", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 14, padding: "16px 24px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 0 20px rgba(16,185,129,0.1)" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(16,185,129,0.15)", border: "1px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", color: "#10b981" }}>
            <User size={22} />
          </div>
          <div>
            <div style={{ color: "#64748b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>YOUR STATUS</div>
            <div style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{currentUsername}</div>
            <div style={{ color: "#10b981", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
              {userXP.toLocaleString()} XP · {totalDone}/168 Done ({userLevel})
            </div>
          </div>
        </div>
      </div>

      {/* LEADERBOARD TABLE */}
      <div style={{ background: "#0d1117", border: "1px solid rgba(148, 163, 184, 0.16)", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(148, 163, 184, 0.12)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#64748b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <span style={{ width: 32 }}>RANK</span>
            <span>PILOT & CALLSIGN</span>
          </div>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            <span style={{ width: 80, textAlign: "right" }}>STREAK</span>
            <span style={{ width: 100, textAlign: "right" }}>LABS DONE</span>
            <span style={{ width: 100, textAlign: "right" }}>TOTAL XP</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {TOP_PILOTS.map((pilot) => {
            const isFirst = pilot.rank === 1;
            return (
              <div
                key={pilot.rank}
                style={{
                  padding: "16px 24px",
                  borderBottom: "1px solid rgba(148, 163, 184, 0.08)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: isFirst ? "rgba(245, 158, 11, 0.04)" : "transparent",
                }}
              >
                <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: isFirst ? "rgba(245, 158, 11, 0.2)" : pilot.rank === 2 ? "rgba(56, 189, 248, 0.15)" : pilot.rank === 3 ? "rgba(16, 185, 129, 0.15)" : "rgba(148, 163, 184, 0.1)",
                      border: `1px solid ${isFirst ? "#f59e0b" : pilot.rank === 2 ? "#38bdf8" : pilot.rank === 3 ? "#10b981" : "rgba(148, 163, 184, 0.2)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isFirst ? "#f59e0b" : pilot.rank === 2 ? "#38bdf8" : pilot.rank === 3 ? "#10b981" : "#94a3b8",
                      fontSize: 13,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 800,
                    }}
                  >
                    {pilot.rank}
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                        {pilot.name}
                      </span>
                      <span style={{ padding: "2px 6px", borderRadius: 4, background: "rgba(16, 185, 129, 0.1)", color: "#10b981", fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                        {pilot.callsign}
                      </span>
                      {isFirst && <Sparkles size={14} color="#f59e0b" />}
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
                      {pilot.badges.map((b, bIdx) => (
                        <span key={bIdx} style={{ fontSize: 10, color: "#94a3b8", background: "rgba(148, 163, 184, 0.08)", padding: "1px 6px", borderRadius: 4 }}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
                  <div style={{ width: 80, textAlign: "right", color: "#f59e0b", fontSize: 13, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }}>
                    <Flame size={14} />
                    <span>{pilot.streak}d</span>
                  </div>
                  <div style={{ width: 100, textAlign: "right", color: "#94a3b8", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
                    {pilot.completedDays} / 168
                  </div>
                  <div style={{ width: 100, textAlign: "right", color: "#10b981", fontSize: 14, fontFamily: "'JetBrains Mono', monospace", fontWeight: 800 }}>
                    {pilot.xp.toLocaleString()} XP
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
