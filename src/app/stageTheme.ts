import type { TopicStage } from "./courseData";

export type StageThemeConfig = {
  color: string;
  bgAlpha: string;
  borderAlpha: string;
  emoji: string;
  label: string;
  fullLabel: string;
};

const STAGE_THEMES: Record<TopicStage, StageThemeConfig> = {
  BEGINNER: {
    color: "#10b981",
    bgAlpha: "rgba(16, 185, 129, 0.15)",
    borderAlpha: "rgba(16, 185, 129, 0.3)",
    emoji: "🌱",
    label: "BEGINNER",
    fullLabel: "🌱 BEGINNER FOUNDATION",
  },
  INTERMEDIATE: {
    color: "#38bdf8",
    bgAlpha: "rgba(56, 189, 248, 0.15)",
    borderAlpha: "rgba(56, 189, 248, 0.3)",
    emoji: "⚡",
    label: "INTERMEDIATE",
    fullLabel: "⚡ INTERMEDIATE OPERATIONS",
  },
  ADVANCED: {
    color: "#f59e0b",
    bgAlpha: "rgba(245, 158, 11, 0.15)",
    borderAlpha: "rgba(245, 158, 11, 0.3)",
    emoji: "🔥",
    label: "ADVANCED",
    fullLabel: "🔥 ADVANCED INTERNALS",
  },
  CAPSTONE: {
    color: "#c084fc",
    bgAlpha: "rgba(168, 85, 247, 0.18)",
    borderAlpha: "rgba(168, 85, 247, 0.3)",
    emoji: "🏆",
    label: "CAPSTONE",
    fullLabel: "🏆 CAPSTONE ARCHITECTURE",
  },
};

export function getStageTheme(stage: TopicStage): StageThemeConfig {
  return STAGE_THEMES[stage];
}
