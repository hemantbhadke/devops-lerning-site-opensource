import { AlertTriangle, BookOpen, CheckCircle2, ChevronRight, Play, Terminal, Zap } from "lucide-react";
import type { TopicItem } from "../courseData";
import { CourseIcon } from "./CourseIcons";

type VisualSkillTreeProps = {
  topics: TopicItem[];
  doneDays: Record<number, boolean>;
  iconType: string;
  courseColor: string;
  onSelectTopic: (topic: TopicItem) => void;
};

export default function VisualSkillTree({
  topics,
  doneDays,
  iconType,
  courseColor,
  onSelectTopic,
}: VisualSkillTreeProps) {
  return (
    <div style={{ padding: "20px 0" }}>
      <div style={{ marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Zap size={14} color="#10b981" />
          <span style={{ fontSize: 12, fontWeight: 700, color: "#10b981", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>
            Visual Skill Tree & Learning Topology
          </span>
        </div>
        <span style={{ fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>
          Linear Dependency Flow · Step by Step
        </span>
      </div>

      {/* VISUAL FLOW STEPS */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative" }}>
        {topics.map((topic, index) => {
          const isDone = Boolean(doneDays[topic.dayNumber]);
          const isNext = !isDone && (index === 0 || Boolean(doneDays[topics[index - 1]?.dayNumber]));
          const isLast = index === topics.length - 1;

          return (
            <div key={topic.id} style={{ display: "flex", gap: 20, position: "relative" }}>
              {/* VERTICAL CONNECTOR LINE */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 44, flexShrink: 0 }}>
                {/* CIRCULAR NODE ICON */}
                <div
                  onClick={() => onSelectTopic(topic)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: isDone
                      ? "rgba(16, 185, 129, 0.2)"
                      : isNext
                      ? "rgba(56, 189, 248, 0.2)"
                      : "#0d1117",
                    border: `2px solid ${
                      isDone ? "#10b981" : isNext ? "#38bdf8" : "rgba(148, 163, 184, 0.25)"
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isDone ? "#10b981" : isNext ? "#38bdf8" : "#64748b",
                    fontWeight: 800,
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    cursor: "pointer",
                    boxShadow: isNext ? "0 0 16px rgba(56, 189, 248, 0.35)" : "none",
                    zIndex: 2,
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {isDone ? <CheckCircle2 size={18} /> : isNext ? <Play size={16} fill="#38bdf8" /> : topic.num}
                </div>

                {/* LINE TO NEXT NODE */}
                {!isLast && (
                  <div
                    style={{
                      width: 2,
                      flex: 1,
                      minHeight: 48,
                      background: isDone
                        ? "linear-gradient(to bottom, #10b981, rgba(16, 185, 129, 0.4))"
                        : "rgba(148, 163, 184, 0.15)",
                      margin: "4px 0",
                    }}
                  />
                )}
              </div>

              {/* TOPIC CARD DETAILS */}
              <div
                onClick={() => onSelectTopic(topic)}
                style={{
                  flex: 1,
                  background: isNext ? "rgba(13, 17, 23, 0.95)" : "#0d1117",
                  border: `1px solid ${
                    isNext ? "rgba(56, 189, 248, 0.5)" : isDone ? "rgba(16, 185, 129, 0.3)" : "rgba(148, 163, 184, 0.14)"
                  }`,
                  borderRadius: 12,
                  padding: "16px 20px",
                  marginBottom: 16,
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 16,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#10b981";
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = isNext
                    ? "rgba(56, 189, 248, 0.5)"
                    : isDone
                    ? "rgba(16, 185, 129, 0.3)"
                    : "rgba(148, 163, 184, 0.14)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{ maxWidth: 620, flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                    <span
                      style={{
                        color: "#10b981",
                        fontSize: 10,
                        fontWeight: 700,
                        fontFamily: "'JetBrains Mono', monospace",
                        textTransform: "uppercase",
                      }}
                    >
                      topic {topic.num}
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 800,
                        padding: "1px 6px",
                        borderRadius: 4,
                        background:
                          topic.stage === "BEGINNER"
                            ? "rgba(16, 185, 129, 0.15)"
                            : topic.stage === "INTERMEDIATE"
                            ? "rgba(56, 189, 248, 0.15)"
                            : topic.stage === "ADVANCED"
                            ? "rgba(245, 158, 11, 0.15)"
                            : "rgba(168, 85, 247, 0.18)",
                        color:
                          topic.stage === "BEGINNER"
                            ? "#10b981"
                            : topic.stage === "INTERMEDIATE"
                            ? "#38bdf8"
                            : topic.stage === "ADVANCED"
                            ? "#f59e0b"
                            : "#c084fc",
                      }}
                    >
                      {topic.stage === "BEGINNER"
                        ? "🌱 BEGINNER"
                        : topic.stage === "INTERMEDIATE"
                        ? "⚡ INTERMEDIATE"
                        : topic.stage === "ADVANCED"
                        ? "🔥 ADVANCED"
                        : "🏆 CAPSTONE"}
                    </span>
                    <span style={{ color: "#64748b" }}>•</span>
                    <span style={{ color: "#94a3b8", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
                      Day {topic.dayNumber}
                    </span>
                    {topic.isProject && (
                      <span
                        style={{
                          fontSize: 9,
                          padding: "1px 6px",
                          borderRadius: 4,
                          background: "rgba(245, 158, 11, 0.15)",
                          color: "#f59e0b",
                          fontWeight: 700,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        CAPSTONE PROJECT
                      </span>
                    )}
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", marginBottom: 6, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {topic.title}
                  </h4>
                  <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5, margin: "0 0 8px 0" }}>
                    {topic.summary}
                  </p>

                  {/* BOOK CITATION */}
                  {topic.bookCitation && (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        color: "#38bdf8",
                        fontSize: 10,
                        background: "rgba(56, 189, 248, 0.06)",
                        border: "1px solid rgba(56, 189, 248, 0.2)",
                        borderRadius: 6,
                        padding: "3px 8px",
                        marginBottom: 6,
                        fontFamily: "'JetBrains Mono', monospace",
                        maxWidth: "100%",
                      }}
                    >
                      <BookOpen size={11} color="#38bdf8" style={{ flexShrink: 0 }} />
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {topic.bookCitation}
                      </span>
                    </div>
                  )}

                  {/* DEEP DIVE CONCEPTS */}
                  {topic.deepDiveConcepts && topic.deepDiveConcepts.length > 0 && (
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                      {topic.deepDiveConcepts.slice(0, 3).map((concept, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: 9,
                            fontFamily: "'JetBrains Mono', monospace",
                            padding: "2px 6px",
                            borderRadius: 4,
                            background: "rgba(255, 255, 255, 0.04)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            color: "#94a3b8",
                          }}
                        >
                          ⚙ {concept}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
                  <div style={{ textAlign: "right", color: "#64748b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
                    <div>▶ {topic.conceptsCount}c · ⌨ {topic.tasksCount}t · ? {topic.quizzesCount}q</div>
                    <div>⏱ {topic.duration}</div>
                  </div>

                  <button
                    style={{
                      padding: "8px 14px",
                      background: isDone
                        ? "rgba(16, 185, 129, 0.15)"
                        : isNext
                        ? "#38bdf8"
                        : "rgba(255, 255, 255, 0.05)",
                      border: `1px solid ${
                        isDone ? "#10b981" : isNext ? "#38bdf8" : "rgba(148, 163, 184, 0.2)"
                      }`,
                      borderRadius: 8,
                      color: isNext ? "#070a12" : isDone ? "#10b981" : "#94a3b8",
                      fontSize: 11,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Terminal size={13} />
                    <span>{isDone ? "Review Lab" : isNext ? "Start Mission" : "Launch"}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
