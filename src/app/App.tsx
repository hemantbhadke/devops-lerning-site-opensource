import { useState, useEffect, useMemo, type CSSProperties } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Flame,
  Github,
  Globe,
  Grid,
  Home,
  Layers,
  LayoutGrid,
  List,
  Lock,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  User,
  X,
  Zap,
} from "lucide-react";
import UnixLab from "./components/UnixLab";
import { CURRICULUM, type CurriculumDay } from "./curriculum";
import { TOOL_PROFILES, getToolProfile, type ToolProfile } from "./toolProfiles";
import { COURSES, getCourseById, getCourseProgress, type CourseData, type TopicItem, type TopicStage } from "./courseData";
import { CourseIcon } from "./components/CourseIcons";
import RoadmapsView from "./components/RoadmapsView";
import CertificationsView from "./components/CertificationsView";
import InterviewView from "./components/InterviewView";
import LeaderboardView from "./components/LeaderboardView";
import CourseVisualArchitecture from "./components/CourseVisualArchitecture";
import VisualSkillTree from "./components/VisualSkillTree";
import { DS } from "./designTokens";
import { getStageTheme } from "./stageTheme";
import StageBadge from "./components/StageBadge";
import Skiper31 from "./components/Skiper31";
import { SkiperGallery } from "./components/SkiperComponents";
import AcademyHeroBanner from "./components/AcademyHeroBanner";
import { MusicToggleButton } from "./components/SkiperComponentsBatch3";
import { BreakpointIndicator, SkiperDebugPanel } from "./components/SkiperComponentsBatch4";

const ACTIVE_USER_KEY = "curriculum_username";
const USERS_KEY = "curriculum_users";
const progressKey = (username: string) => `curriculum_progress_${(username || "pilot").toLowerCase()}`;

type AcademyUser = {
  username: string;
  level: string;
  goal: string;
  joined: number;
};

const safeStorageGet = (key: string): string | null => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (err) {
    console.warn("Storage get failed:", err);
  }
  return null;
};

const safeStorageSet = (key: string, val: string): void => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, val);
    }
  } catch (err) {
    console.warn("Storage set failed:", err);
  }
};

const readUsers = (): Record<string, AcademyUser> => {
  try {
    const raw = safeStorageGet(USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const readProgress = (username: string): Record<number, boolean> => {
  try {
    const raw = safeStorageGet(progressKey(username));
    if (!raw) return {};
    const saved = JSON.parse(raw);
    return (saved && typeof saved === "object" && saved.doneDays) || {};
  } catch {
    return {};
  }
};

type NavTab = "skills" | "roadmaps" | "stack" | "certifications" | "interview" | "leaderboard";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  body,#root{background:${DS.bg};font-family:'Plus Jakarta Sans',sans-serif;color:${DS.text};min-height:100vh;}
  h1,h2,h3,h4{font-family:'Space Grotesk',sans-serif;}
  code,pre,.font-mono{font-family:'JetBrains Mono',monospace;}
  ::-webkit-scrollbar{width:5px;height:5px;}
  ::-webkit-scrollbar-track{background:${DS.bg};}
  ::-webkit-scrollbar-thumb{background:rgba(148,163,184,0.25);border-radius:4px;}
  ::-webkit-scrollbar-thumb:hover{background:${DS.emerald};}

  /* Starfield subtle backdrop */
  .starfield-bg {
    background-color: #070a12;
    background-image: 
      radial-gradient(1px 1px at 20px 30px, #ffffff, rgba(0,0,0,0)),
      radial-gradient(1px 1px at 100px 150px, #ffffff, rgba(0,0,0,0)),
      radial-gradient(1.5px 1.5px at 250px 80px, rgba(56, 189, 248, 0.8), rgba(0,0,0,0)),
      radial-gradient(1px 1px at 400px 220px, #ffffff, rgba(0,0,0,0)),
      radial-gradient(1px 1px at 550px 60px, rgba(16, 185, 129, 0.8), rgba(0,0,0,0)),
      radial-gradient(1.5px 1.5px at 700px 180px, #ffffff, rgba(0,0,0,0)),
      radial-gradient(1px 1px at 850px 300px, rgba(245, 158, 11, 0.8), rgba(0,0,0,0)),
      radial-gradient(1px 1px at 980px 120px, #ffffff, rgba(0,0,0,0));
    background-repeat: repeat;
    background-size: 1000px 350px;
  }

  .course-card {
    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
  }
  .course-card:hover {
    transform: translateY(-3px);
    border-color: rgba(16, 185, 129, 0.45) !important;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.7), 0 0 20px rgba(16, 185, 129, 0.12) !important;
  }

  .topic-card {
    transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .topic-card:hover {
    transform: translateY(-2px);
    border-color: rgba(16, 185, 129, 0.4) !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6), 0 0 16px rgba(16, 185, 129, 0.08) !important;
  }

  @media (max-width: 900px) {
    .nav-tabs-container {
      order: 3;
      width: 100%;
      overflow-x: auto;
      padding-top: 8px;
    }
  }
`;

export default function App() {
  const [user, setUser] = useState<AcademyUser>(() => {
    try {
      const savedUsername = safeStorageGet(ACTIVE_USER_KEY);
      if (savedUsername) {
        const savedUser = readUsers()[savedUsername.toLowerCase()];
        if (savedUser) return savedUser;
      }
    } catch (err) {
      console.warn("Failed to read initial user:", err);
    }
    return {
      username: "Cadet Pilot",
      level: "DevOps Engineer",
      goal: "Land senior DevSecOps role",
      joined: Date.now(),
    };
  });

  const [doneDays, setDoneDays] = useState<Record<number, boolean>>(() => {
    try {
      const savedUsername = safeStorageGet(ACTIVE_USER_KEY) || "Cadet Pilot";
      return readProgress(savedUsername);
    } catch (err) {
      console.warn("Failed to read initial progress:", err);
      return {};
    }
  });

  // View state
  const [activeTab, setActiveTab] = useState<NavTab>("skills");
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [topicViewMode, setTopicViewMode] = useState<"grid" | "list" | "flow">("grid");
  const [selectedDay, setSelectedDay] = useState<CurriculumDay | null>(null);
  const [globalSearch, setGlobalSearch] = useState("");
  const [topicSearch, setTopicSearch] = useState("");
  const [selectedStage, setSelectedStage] = useState<"ALL" | TopicStage>("ALL");
  const [isHUDOpen, setIsHUDOpen] = useState(false);

  useEffect(() => {
    setSelectedStage("ALL");
    setTopicSearch("");
  }, [selectedCourseId]);

  const saveProgress = (username: string, data: { doneDays: Record<number, boolean> }) => {
    safeStorageSet(progressKey(username), JSON.stringify(data));
  };

  const markDayDone = (dayNumber: number) => {
    const newDoneDays = { ...doneDays, [dayNumber]: !doneDays[dayNumber] };
    setDoneDays(newDoneDays);
    if (user) {
      saveProgress(user.username, { doneDays: newDoneDays });
    }
  };

  const totalDone = useMemo(() => {
    return Object.values(doneDays).filter(Boolean).length;
  }, [doneDays]);

  const selectedCourse = useMemo(() => {
    if (!selectedCourseId) return null;
    return getCourseById(selectedCourseId) || null;
  }, [selectedCourseId]);

  // Filtered courses in Skills view
  const filteredCourses = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    if (!query) return COURSES;
    return COURSES.filter((c) => {
      const matchTitle = c.title.toLowerCase().includes(query);
      const matchDesc = c.description.toLowerCase().includes(query);
      const matchTopic = c.topics.some((t) => t.title.toLowerCase().includes(query) || t.summary.toLowerCase().includes(query));
      return matchTitle || matchDesc || matchTopic;
    });
  }, [globalSearch]);

  const devopsCourses = useMemo(() => {
    return filteredCourses.filter((c) => c.category === "DEVOPS");
  }, [filteredCourses]);

  const aiPlatformCourses = useMemo(() => {
    return filteredCourses.filter((c) => c.category === "AI & PLATFORM");
  }, [filteredCourses]);

  // Filtered topics within selected course
  const filteredTopics = useMemo(() => {
    if (!selectedCourse) return [];
    let topics = selectedCourse.topics;
    if (selectedStage !== "ALL") {
      topics = topics.filter((t) => t.stage === selectedStage);
    }
    const query = topicSearch.trim().toLowerCase();
    if (!query) return topics;
    return topics.filter((t) => {
      const matchText = (str?: string) => Boolean(str && str.toLowerCase().includes(query));
      return (
        matchText(t.title) ||
        matchText(t.summary) ||
        matchText(t.num) ||
        matchText(t.bookCitation) ||
        (t.deepDiveConcepts && t.deepDiveConcepts.some((c) => matchText(c))) ||
        (t.productionIncident && matchText(t.productionIncident))
      );
    });
  }, [selectedCourse, topicSearch, selectedStage]);

  const openTopicLab = (topic: TopicItem) => {
    const day = CURRICULUM.find((d) => d.d === topic.dayNumber) || {
      d: topic.dayNumber,
      t: topic.title,
      p: topic.summary,
    };
    setSelectedDay(day);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDayByNumber = (dayNumber: number) => {
    const day = CURRICULUM.find((d) => d.d === dayNumber) || {
      d: dayNumber,
      t: `Day ${dayNumber} Mission`,
      p: "Interactive hands-on command lab",
    };
    setSelectedDay(day);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="starfield-bg" style={{ minHeight: "100vh", color: DS.text, position: "relative" }}>
      <style>{css}</style>

      {/* TOP NAVIGATION BAR — Matches escbash.com layout */}
      <header
        style={{
          background: "rgba(7, 10, 18, 0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${DS.border}`,
          padding: "10px 24px",
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {/* LEFT: BRAND & GLOBAL SEARCH */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Official HB-01 Ver.Ka Pilot Brand */}
          <div
            onClick={() => {
              setSelectedCourseId(null);
              setActiveTab("skills");
            }}
            style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", textDecoration: "none" }}
            title="DevSecOps Academy Home"
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "#070a12",
                border: "1px solid rgba(16, 185, 129, 0.6)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 16px rgba(16, 185, 129, 0.25)",
              }}
            >
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 11, color: "#f59e0b", lineHeight: 1 }}>HB-01</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#10b981", letterSpacing: "-0.05em", marginTop: 2 }}>Ver.Ka</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 16, letterSpacing: "0.02em" }}>
                  DEVSECOPS ACADEMY
                </span>
                <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.4)", color: "#10b981", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                  EFSF-OPS
                </span>
              </div>
              <span style={{ color: "#64748b", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                168-Day Open Source Hands-On Training
              </span>
            </div>
          </div>

          {/* Search bar with esc keyboard shortcut chip */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              background: "#0d1117",
              border: `1px solid ${DS.border}`,
              borderRadius: 8,
              padding: "6px 12px",
              width: 280,
            }}
          >
            <Search size={14} color={DS.textDim} style={{ marginRight: 8, flexShrink: 0 }} />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search labs, topics, playgrounds..."
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: DS.text,
                fontSize: 12,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                width: "100%",
              }}
            />
            <span
              style={{
                fontSize: 10,
                color: DS.textDim,
                fontFamily: "'JetBrains Mono', monospace",
                border: `1px solid ${DS.border}`,
                borderRadius: 4,
                padding: "1px 5px",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              /
            </span>
          </div>

          {/* Portfolio & GitHub quick pills */}
          <a
            href="https://hemantbhadke.github.io"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 10px",
              borderRadius: 6,
              background: "rgba(56, 189, 248, 0.1)",
              border: "1px solid rgba(56, 189, 248, 0.3)",
              color: "#38bdf8",
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              textDecoration: "none",
              transition: "all 0.15s",
            }}
          >
            <Home size={12} />
            <span>PORTFOLIO</span>
          </a>
        </div>

        {/* CENTER: NAV TABS */}
        <div className="nav-tabs-container" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {[
            { id: "skills", label: "Skills" },
            { id: "roadmaps", label: "Roadmaps" },
            { id: "stack", label: "⚡ Kinetic Stack" },
            { id: "certifications", label: "Certifications" },
            { id: "interview", label: "Interview Q&A" },
            { id: "leaderboard", label: "Leaderboard" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as NavTab);
                  if (tab.id !== "skills") {
                    setSelectedCourseId(null);
                  }
                }}
                style={{
                  background: isActive ? "rgba(255, 255, 255, 0.08)" : "transparent",
                  border: isActive ? `1px solid rgba(255, 255, 255, 0.15)` : "1px solid transparent",
                  borderRadius: 7,
                  padding: "6px 14px",
                  color: isActive ? "#ffffff" : "#94a3b8",
                  fontSize: 13,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: isActive ? 700 : 500,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = "#f1f5f9";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = "#94a3b8";
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* RIGHT: USER STATUS & PROFILE */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Ambient Synth Audio Toggle */}
          <div className="hidden md:flex items-center">
            <MusicToggleButton />
          </div>

          {/* Telemetry HUD Toggle Pill */}
          <button
            type="button"
            onClick={() => setIsHUDOpen((v) => !v)}
            title="Toggle Live Telemetry HUD"
            style={{
              padding: "5px 10px",
              borderRadius: 8,
              background: isHUDOpen ? "rgba(245, 158, 11, 0.2)" : "rgba(255, 255, 255, 0.05)",
              border: `1px solid ${isHUDOpen ? "rgba(245, 158, 11, 0.5)" : "rgba(255, 255, 255, 0.1)"}`,
              color: isHUDOpen ? "#f59e0b" : "#94a3b8",
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "all 0.15s ease",
            }}
          >
            <Activity size={13} />
            <span>HUD</span>
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#0d1117",
              border: `1px solid ${DS.border}`,
              padding: "4px 10px 4px 6px",
              borderRadius: 20,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981, #0284c7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#070a12",
                fontWeight: 800,
                fontSize: 11,
              }}
            >
              ✓
            </div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
              <span style={{ fontSize: 11, color: "#f1f5f9", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
                {user?.username || "Cadet Pilot"}
              </span>
              <span style={{ fontSize: 10, color: "#10b981", fontFamily: "'JetBrains Mono', monospace" }}>
                {totalDone}/168 Labs
              </span>
            </div>
          </div>

          <a
            href="https://github.com/hemantbhadke/devops-lerning-site-opensource"
            target="_blank"
            rel="noreferrer"
            title="GitHub Repository"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "#0d1117",
              border: `1px solid ${DS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: DS.textMid,
              textDecoration: "none",
            }}
          >
            <Github size={16} />
          </a>
        </div>
      </header>

      {/* ACTIVE LAB MODAL COCKPIT */}
      {selectedDay && (
        <div style={{ position: "relative", zIndex: 60 }}>
          <UnixLab
            day={selectedDay}
            done={Boolean(doneDays[selectedDay.d])}
            onClose={() => setSelectedDay(null)}
            onComplete={() => markDayDone(selectedDay.d)}
          />
        </div>
      )}

      {/* MAIN VIEWPORT BODY */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 20px 60px" }}>
        {/* ========================================================================= */}
        {/* TAB 1: SKILLS CATALOG & TOPICS DRILL-DOWN */}
        {/* ========================================================================= */}
        {activeTab === "skills" && !selectedCourse && (
          <div>
            {/* AEROSPACE HERO & LIVE TELEMETRY BANNER */}
            <AcademyHeroBanner
              totalDone={totalDone}
              totalLabs={168}
              onOpenSimulator={() => {
                const firstIncomplete = CURRICULUM.find((d) => !doneDays[d.d]) || CURRICULUM[0];
                setSelectedDay(firstIncomplete);
              }}
              onOpenKineticStack={() => setActiveTab("stack")}
              onToggleHUD={() => setIsHUDOpen((v) => !v)}
              isHUDOpen={isHUDOpen}
            />

            {/* SECTION 1: DEVOPS SKILLS */}
            <div style={{ marginBottom: 40 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                  color: "#64748b",
                  fontSize: 12,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                <span>DEVOPS</span>
                <span>·</span>
                <span>{devopsCourses.length} SKILLS</span>
              </div>

              {/* 3-COLUMN RESPONSIVE COURSE CARD GRID */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                  gap: 16,
                }}
              >
                {devopsCourses.map((course) => {
                  const progress = getCourseProgress(course, doneDays);
                  return (
                    <div
                      key={course.id}
                      className="course-card"
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${course.title} curriculum`}
                      onClick={() => setSelectedCourseId(course.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedCourseId(course.id);
                        }
                      }}
                      style={{
                        background: DS.card,
                        border: `1px solid ${DS.border}`,
                        borderRadius: 14,
                        padding: "22px 24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        position: "relative",
                      }}
                    >
                      {/* CARD TOP ROW */}
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                width: 38,
                                height: 38,
                                borderRadius: 8,
                                background: "rgba(255, 255, 255, 0.04)",
                                border: `1px solid rgba(255, 255, 255, 0.08)`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <CourseIcon type={course.iconType} size={22} color={course.color} />
                            </div>
                            <span
                              style={{
                                color: "#94a3b8",
                                fontSize: 11,
                                fontFamily: "'JetBrains Mono', monospace",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                              }}
                            >
                              COURSE · {course.lessonsCount} LESSONS
                            </span>
                          </div>

                          {/* LEVEL BADGE */}
                          <span
                            style={{
                              padding: "3px 8px",
                              borderRadius: 4,
                              background:
                                course.level === "BEGINNER"
                                  ? "rgba(16, 185, 129, 0.15)"
                                  : course.level === "INTERMEDIATE"
                                  ? "rgba(59, 130, 246, 0.15)"
                                  : "rgba(168, 85, 247, 0.15)",
                              color: course.levelColor,
                              fontSize: 10,
                              fontFamily: "'JetBrains Mono', monospace",
                              fontWeight: 700,
                              letterSpacing: "0.05em",
                            }}
                          >
                            {course.level}
                          </span>
                        </div>

                        {/* TITLE */}
                        <h3
                          style={{
                            fontSize: 20,
                            fontWeight: 700,
                            color: "#f1f5f9",
                            marginBottom: 8,
                            fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          {course.title}
                        </h3>

                        {/* DESCRIPTION */}
                        <p
                          style={{
                            color: "#94a3b8",
                            fontSize: 13,
                            lineHeight: 1.55,
                            marginBottom: 16,
                            minHeight: 40,
                          }}
                        >
                          {course.description}
                        </p>

                        {/* RATINGS LINE */}
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                          <div style={{ display: "flex", color: "#f59e0b" }}>
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={12} fill="#f59e0b" color="#f59e0b" />
                            ))}
                          </div>
                          <span style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 700 }}>
                            {course.rating.toFixed(1)}
                          </span>
                          <span style={{ color: "#64748b", fontSize: 11 }}>
                            ({course.ratingsCount.toLocaleString()} ratings)
                          </span>
                        </div>

                        {/* ENROLLED & HOURS */}
                        <div style={{ color: "#64748b", fontSize: 12, marginBottom: 18, fontFamily: "'JetBrains Mono', monospace" }}>
                          {course.enrolledCount.toLocaleString()} enrolled · {course.hours} hours
                        </div>
                      </div>

                      {/* CARD BOTTOM META & PROGRESS */}
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <span style={{ color: "#94a3b8", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
                            topics {course.topicsCount}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCourseId(course.id);
                            }}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#10b981",
                              fontSize: 12,
                              fontWeight: 700,
                              fontFamily: "'JetBrains Mono', monospace",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <span>Start skill</span>
                            <span>→</span>
                          </button>
                        </div>

                        {/* PROGRESS BAR */}
                        <div style={{ height: 4, background: "rgba(148, 163, 184, 0.12)", borderRadius: 2, overflow: "hidden" }}>
                          <div
                            style={{
                              height: "100%",
                              width: `${progress.pct}%`,
                              background: "#10b981",
                              borderRadius: 2,
                              transition: "width 0.3s ease",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 2: AI & PLATFORM SKILLS */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                  color: "#64748b",
                  fontSize: 12,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                <span>AI & MLOPS</span>
                <span>·</span>
                <span>{aiPlatformCourses.length} SKILLS</span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                  gap: 16,
                }}
              >
                {aiPlatformCourses.map((course) => {
                  const progress = getCourseProgress(course, doneDays);
                  return (
                    <div
                      key={course.id}
                      className="course-card"
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${course.title} curriculum`}
                      onClick={() => setSelectedCourseId(course.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedCourseId(course.id);
                        }
                      }}
                      style={{
                        background: DS.card,
                        border: `1px solid ${DS.border}`,
                        borderRadius: 14,
                        padding: "22px 24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        position: "relative",
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                width: 38,
                                height: 38,
                                borderRadius: 8,
                                background: "rgba(255, 255, 255, 0.04)",
                                border: `1px solid rgba(255, 255, 255, 0.08)`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <CourseIcon type={course.iconType} size={22} color={course.color} />
                            </div>
                            <span
                              style={{
                                color: "#94a3b8",
                                fontSize: 11,
                                fontFamily: "'JetBrains Mono', monospace",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                              }}
                            >
                              COURSE · {course.lessonsCount} LESSONS
                            </span>
                          </div>

                          <span
                            style={{
                              padding: "3px 8px",
                              borderRadius: 4,
                              background: "rgba(168, 85, 247, 0.15)",
                              color: course.levelColor,
                              fontSize: 10,
                              fontFamily: "'JetBrains Mono', monospace",
                              fontWeight: 700,
                              letterSpacing: "0.05em",
                            }}
                          >
                            {course.level}
                          </span>
                        </div>

                        <h3
                          style={{
                            fontSize: 20,
                            fontWeight: 700,
                            color: "#f1f5f9",
                            marginBottom: 8,
                            fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          {course.title}
                        </h3>

                        <p
                          style={{
                            color: "#94a3b8",
                            fontSize: 13,
                            lineHeight: 1.55,
                            marginBottom: 16,
                            minHeight: 40,
                          }}
                        >
                          {course.description}
                        </p>

                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                          <div style={{ display: "flex", color: "#f59e0b" }}>
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={12} fill="#f59e0b" color="#f59e0b" />
                            ))}
                          </div>
                          <span style={{ color: "#f1f5f9", fontSize: 12, fontWeight: 700 }}>
                            {course.rating.toFixed(1)}
                          </span>
                          <span style={{ color: "#64748b", fontSize: 11 }}>
                            ({course.ratingsCount.toLocaleString()} ratings)
                          </span>
                        </div>

                        <div style={{ color: "#64748b", fontSize: 12, marginBottom: 18, fontFamily: "'JetBrains Mono', monospace" }}>
                          {course.enrolledCount.toLocaleString()} enrolled · {course.hours} hours
                        </div>
                      </div>

                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                          <span style={{ color: "#94a3b8", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
                            topics {course.topicsCount}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCourseId(course.id);
                            }}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#10b981",
                              fontSize: 12,
                              fontWeight: 700,
                              fontFamily: "'JetBrains Mono', monospace",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <span>Start skill</span>
                            <span>→</span>
                          </button>
                        </div>

                        <div style={{ height: 4, background: "rgba(148, 163, 184, 0.12)", borderRadius: 2, overflow: "hidden" }}>
                          <div
                            style={{
                              height: "100%",
                              width: `${progress.pct}%`,
                              background: "#10b981",
                              borderRadius: 2,
                              transition: "width 0.3s ease",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 1 (DRILLDOWN): COURSE TOPICS VIEW — Matches 063026PM112026.png */}
        {/* ========================================================================= */}
        {activeTab === "skills" && selectedCourse && (
          <div>
            {/* TOP BAR: BACK BUTTON + PROGRESS PILL + CONTROLS */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
                marginBottom: 24,
                paddingBottom: 16,
                borderBottom: `1px solid ${DS.border}`,
              }}
            >
              {/* Back button & Course info */}
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <button
                  onClick={() => setSelectedCourseId(null)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 12px",
                    background: "#0d1117",
                    border: `1px solid ${DS.border}`,
                    borderRadius: 8,
                    color: "#94a3b8",
                    fontSize: 12,
                    fontFamily: "'JetBrains Mono', monospace",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#ffffff";
                    e.currentTarget.style.borderColor = "#10b981";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#94a3b8";
                    e.currentTarget.style.borderColor = DS.border;
                  }}
                >
                  <ArrowLeft size={14} />
                  <span>Skills</span>
                </button>

                {/* Progress Pill matching screenshot: 1% circle + "0/22 topics done · 1 of 120 steps" */}
                {(() => {
                  const prog = getCourseProgress(selectedCourse, doneDays);
                  return (
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          border: "2px solid #10b981",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          fontSize: 10,
                          fontWeight: 800,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {prog.pct}%
                      </div>
                      <span style={{ color: "#94a3b8", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
                        <strong style={{ color: "#f1f5f9" }}>{prog.done}/{selectedCourse.topicsCount}</strong> topics done · 1 of {selectedCourse.lessonsCount} steps
                      </span>
                    </div>
                  );
                })()}
              </div>

              {/* RIGHT CONTROLS: TOPIC SEARCH & VIEW TOGGLE (LIST / GRID) */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {/* Search within topics */}
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    background: "#0d1117",
                    border: `1px solid ${DS.border}`,
                    borderRadius: 8,
                    padding: "5px 10px",
                    width: 200,
                  }}
                >
                  <Search size={13} color={DS.textDim} style={{ marginRight: 6 }} />
                  <input
                    type="text"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Filter topics..."
                    style={{
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      color: DS.text,
                      fontSize: 12,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      width: "100%",
                    }}
                  />
                </div>

                {/* Grid / List / Visual Flow View Toggle buttons */}
                <div
                  style={{
                    display: "flex",
                    background: "#0d1117",
                    border: `1px solid ${DS.border}`,
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <button
                    onClick={() => setTopicViewMode("flow")}
                    title="Visual Tech-Tree Flow"
                    style={{
                      padding: "6px 12px",
                      background: topicViewMode === "flow" ? "rgba(56, 189, 248, 0.18)" : "transparent",
                      border: "none",
                      color: topicViewMode === "flow" ? "#38bdf8" : "#64748b",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                      fontSize: 11,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                    }}
                  >
                    <Zap size={13} />
                    <span>Flow</span>
                  </button>
                  <button
                    onClick={() => setTopicViewMode("grid")}
                    title="Grid view"
                    style={{
                      padding: "6px 10px",
                      background: topicViewMode === "grid" ? "rgba(255,255,255,0.1)" : "transparent",
                      border: "none",
                      color: topicViewMode === "grid" ? "#ffffff" : "#64748b",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <LayoutGrid size={14} />
                  </button>
                  <button
                    onClick={() => setTopicViewMode("list")}
                    title="List view"
                    style={{
                      padding: "6px 10px",
                      background: topicViewMode === "list" ? "rgba(255,255,255,0.1)" : "transparent",
                      border: "none",
                      color: topicViewMode === "list" ? "#ffffff" : "#64748b",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <List size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* INTERACTIVE GRAPHICAL ARCHITECTURE DIAGRAM */}
            <CourseVisualArchitecture courseId={selectedCourse.id} color={selectedCourse.color} />

            {/* 4-TIER PROGRESSION LADDER SELECTOR */}
            <div
              style={{
                display: "flex",
                gap: 8,
                overflowX: "auto",
                paddingBottom: 6,
                marginBottom: 20,
              }}
            >
              {([
                { id: "ALL" as const, label: "All Levels", count: selectedCourse.topics.length, color: "#94a3b8" },
                ...((["BEGINNER", "INTERMEDIATE", "ADVANCED", "CAPSTONE"] as const).map((s) => {
                  const t = getStageTheme(s);
                  return { id: s, label: `${t.emoji} ${t.fullLabel.split(" ").slice(1).join(" ")}`, count: selectedCourse.topics.filter(tp => tp.stage === s).length, color: t.color };
                })),
              ]).map((stageBtn) => {
                const isSelected = selectedStage === stageBtn.id;
                return (
                  <button
                    key={stageBtn.id}
                    onClick={() => setSelectedStage(stageBtn.id as any)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 14px",
                      borderRadius: 8,
                      background: isSelected ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.02)",
                      border: `1px solid ${isSelected ? stageBtn.color : "rgba(255, 255, 255, 0.08)"}`,
                      color: isSelected ? stageBtn.color : "#94a3b8",
                      fontSize: 12,
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "all 0.15s ease",
                      boxShadow: isSelected ? `0 0 12px ${stageBtn.color}22` : "none",
                    }}
                  >
                    <span>{stageBtn.label}</span>
                    <span
                      style={{
                        fontSize: 10,
                        padding: "1px 6px",
                        borderRadius: 10,
                        background: isSelected ? stageBtn.color : "rgba(255, 255, 255, 0.06)",
                        color: isSelected ? "#070a12" : "#64748b",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 800,
                      }}
                    >
                      {stageBtn.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* TOPICS CONTENT: FLOW, GRID, OR LIST VIEW */}
            {topicViewMode === "flow" ? (
              <VisualSkillTree
                topics={filteredTopics}
                doneDays={doneDays}
                iconType={selectedCourse.iconType}
                courseColor={selectedCourse.color}
                onSelectTopic={openTopicLab}
              />
            ) : topicViewMode === "grid" ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
                  gap: 16,
                }}
              >
                {filteredTopics.map((topic) => {
                  const isDone = Boolean(doneDays[topic.dayNumber]);
                  return (
                    <div
                      key={topic.id}
                      className="topic-card"
                      role="button"
                      tabIndex={0}
                      aria-label={`Open topic ${topic.num}: ${topic.title}`}
                      onClick={() => openTopicLab(topic)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openTopicLab(topic);
                        }
                      }}
                      style={{
                        background: DS.card,
                        border: `1px solid ${isDone ? "rgba(16, 185, 129, 0.4)" : DS.border}`,
                        borderRadius: 12,
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div>
                        {/* TOP BADGES ROW */}
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                width: 32,
                                height: 32,
                                borderRadius: 6,
                                background: "rgba(255, 255, 255, 0.04)",
                                border: `1px solid rgba(255, 255, 255, 0.08)`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <CourseIcon type={selectedCourse.iconType} size={18} color={selectedCourse.color} />
                            </div>
                            <StageBadge stage={topic.stage} />
                          </div>
                          <span style={{ color: DS.textDim, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
                            Day {topic.dayNumber}
                          </span>
                        </div>

                        {/* NUMBERED TITLE */}
                        <h4
                          style={{
                            fontSize: 16,
                            fontWeight: 700,
                            color: "#f1f5f9",
                            marginBottom: 8,
                            fontFamily: "'Space Grotesk', sans-serif",
                            lineHeight: 1.3,
                          }}
                        >
                          {topic.num} - {topic.title}
                        </h4>

                        {/* SUMMARY */}
                        <p
                          style={{
                            color: "#94a3b8",
                            fontSize: 12,
                            lineHeight: 1.55,
                            marginBottom: 12,
                            minHeight: 44,
                          }}
                        >
                          {topic.summary}
                        </p>

                        {/* PRIMARY LITERATURE / BOOK CITATION */}
                        {topic.bookCitation && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              color: "#38bdf8",
                              fontSize: 10,
                              background: "rgba(56, 189, 248, 0.06)",
                              border: "1px solid rgba(56, 189, 248, 0.2)",
                              borderRadius: 6,
                              padding: "4px 8px",
                              marginBottom: 10,
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            <BookOpen size={11} color="#38bdf8" />
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {topic.bookCitation}
                            </span>
                          </div>
                        )}

                        {/* DEEP DIVE CONCEPTS PILLS */}
                        {topic.deepDiveConcepts && topic.deepDiveConcepts.length > 0 && (
                          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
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

                        {/* PRODUCTION INCIDENT OUTAGE PREVIEW */}
                        {topic.productionIncident && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              color: "#fb7185",
                              fontSize: 10,
                              background: "rgba(244, 63, 94, 0.08)",
                              border: "1px solid rgba(244, 63, 94, 0.22)",
                              borderRadius: 6,
                              padding: "4px 8px",
                              marginBottom: 12,
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            <AlertTriangle size={11} color="#fb7185" />
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              Incident: {topic.productionIncident}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* META ROW */}
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            color: "#64748b",
                            fontSize: 11,
                            fontFamily: "'JetBrains Mono', monospace",
                            flexWrap: "wrap",
                            marginBottom: 10,
                          }}
                        >
                          <span>▶ {topic.conceptsCount} concepts</span>
                          <span>⌨ {topic.tasksCount} tasks</span>
                          <span>? {topic.quizzesCount} quiz</span>
                          <span>⏱ {topic.duration}</span>
                        </div>

                        {/* STATUS BAR */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontFamily: "'JetBrains Mono', monospace",
                              color: isDone ? "#10b981" : "#38bdf8",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            {isDone ? <CheckCircle2 size={12} /> : <Terminal size={12} />}
                            {isDone ? "Completed ✓" : "Open Lab"}
                          </span>

                          <span style={{ color: "#64748b", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                            100% Free · Open
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* LIST VIEW MODE */
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filteredTopics.map((topic) => {
                  const isDone = Boolean(doneDays[topic.dayNumber]);
                  return (
                    <div
                      key={topic.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open topic ${topic.num}: ${topic.title}`}
                      onClick={() => openTopicLab(topic)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openTopicLab(topic);
                        }
                      }}
                      style={{
                        background: DS.card,
                        border: `1px solid ${isDone ? "rgba(16, 185, 129, 0.4)" : DS.border}`,
                        borderRadius: 10,
                        padding: "16px 20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        gap: 16,
                        transition: "all 0.15s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.5)";
                        e.currentTarget.style.background = "#111827";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = isDone ? "rgba(16, 185, 129, 0.4)" : DS.border;
                        e.currentTarget.style.background = DS.card;
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1 }}>
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            background: "rgba(255, 255, 255, 0.04)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <CourseIcon type={selectedCourse.iconType} size={20} color={selectedCourse.color} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                            <span style={{ color: "#10b981", fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                              topic {topic.num}
                            </span>
                            <StageBadge stage={topic.stage} />
                            <span style={{ color: DS.text, fontSize: 14, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>
                              {topic.title}
                            </span>
                          </div>
                          <p style={{ color: DS.textMid, fontSize: 12, margin: "0 0 6px 0", lineHeight: 1.4 }}>
                            {topic.summary}
                          </p>
                          {topic.bookCitation && (
                            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#38bdf8", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>
                              <BookOpen size={10} />
                              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {topic.bookCitation}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
                        <div style={{ color: "#64748b", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", textAlign: "right" }}>
                          <div>▶ {topic.conceptsCount}c · ⌨ {topic.tasksCount}t · ? {topic.quizzesCount}q</div>
                          <div>⏱ {topic.duration}</div>
                        </div>

                        <button
                          style={{
                            padding: "6px 12px",
                            background: isDone ? "rgba(16, 185, 129, 0.15)" : "rgba(56, 189, 248, 0.1)",
                            border: `1px solid ${isDone ? "#10b981" : "rgba(56, 189, 248, 0.4)"}`,
                            borderRadius: 6,
                            color: isDone ? "#10b981" : "#38bdf8",
                            fontSize: 11,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {isDone ? "Done ✓" : "Launch Lab"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: ROADMAPS */}
        {/* ========================================================================= */}
        {activeTab === "roadmaps" && (
          <RoadmapsView
            doneDays={doneDays}
            onSelectCourse={(courseId) => {
              setActiveTab("skills");
              setSelectedCourseId(courseId);
            }}
          />
        )}

        {/* ========================================================================= */}
        {/* TAB 3: CERTIFICATIONS */}
        {/* ========================================================================= */}
        {activeTab === "certifications" && (
          <CertificationsView
            onSelectCourse={(courseId) => {
              setActiveTab("skills");
              setSelectedCourseId(courseId);
            }}
          />
        )}

        {/* ========================================================================= */}
        {/* TAB: SKIPER UI KINETIC MOTION GALLERY */}
        {/* ========================================================================= */}
        {activeTab === "stack" && (
          <SkiperGallery onBackToApp={() => setActiveTab("skills")} />
        )}

        {/* ========================================================================= */}
        {/* TAB 4: INTERVIEW Q&A */}
        {/* ========================================================================= */}
        {activeTab === "interview" && <InterviewView />}

        {/* ========================================================================= */}
        {/* TAB 5: LEADERBOARD */}
        {/* ========================================================================= */}
        {activeTab === "leaderboard" && (
          <LeaderboardView currentUsername={user?.username || "Cadet Pilot"} totalDone={totalDone} />
        )}
      </main>

      {/* FOOTER */}
      <footer
        style={{
          padding: "32px 24px",
          borderTop: `1px solid ${DS.border}`,
          background: "rgba(7, 10, 18, 0.98)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#10b981", fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
          <span>⚡ HB-01 Ver.Ka // DevSecOps Academy</span>
          <span style={{ color: DS.border }}>•</span>
          <span style={{ color: "#94a3b8", fontWeight: 400 }}>168-Day Open Source Hands-On Training</span>
        </div>
        <p style={{ color: DS.textMid, fontSize: 12, maxWidth: 640, lineHeight: 1.6, margin: 0 }}>
          Master Linux, Networking, Shell Scripting, Docker, Kubernetes, Terraform, DevSecOps, Observability, and MLOps through live browser-based terminal labs and teacher evaluation rubrics.
        </p>
        <div style={{ display: "flex", gap: 16, fontSize: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <a href="https://hemantbhadke.github.io" style={{ color: "#38bdf8", textDecoration: "none", fontWeight: 700 }}>
            ← Hemant Bhadke Portfolio
          </a>
          <span style={{ color: DS.border }}>•</span>
          <a
            href="https://github.com/hemantbhadke/devops-lerning-site-opensource"
            target="_blank"
            rel="noreferrer"
            style={{ color: DS.textMid, textDecoration: "none" }}
          >
            GitHub Repository
          </a>
          <span style={{ color: DS.border }}>•</span>
          <a
            href="https://www.linkedin.com/in/hemantrbhadke"
            target="_blank"
            rel="noreferrer"
            style={{ color: DS.textMid, textDecoration: "none" }}
          >
            LinkedIn
          </a>
        </div>
        <div style={{ color: DS.textDim, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>
          Curated & Engineered by Hemant Bhadke · Open Source MIT License
        </div>
      </footer>

      {/* FLOATING RESPONSIVE BREAKPOINT & HUD INDICATOR */}
      <div
        style={{
          position: "fixed",
          bottom: 16,
          right: 16,
          zIndex: 40,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <BreakpointIndicator />
      </div>

      {/* FLOATING TELEMETRY HUD OVERLAY */}
      {isHUDOpen && (
        <div
          style={{
            position: "fixed",
            bottom: 60,
            right: 16,
            zIndex: 50,
            maxWidth: 380,
            width: "calc(100vw - 32px)",
          }}
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsHUDOpen(false)}
              className="absolute top-2 right-2 z-10 size-6 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
            <SkiperDebugPanel />
          </div>
        </div>
      )}
    </div>
  );
}
