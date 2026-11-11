import type { TopicStage } from "../courseData";
import { getStageTheme } from "../stageTheme";

type StageBadgeProps = {
  stage: TopicStage;
  variant?: "compact" | "full";
};

export default function StageBadge({ stage, variant = "compact" }: StageBadgeProps) {
  const theme = getStageTheme(stage);
  return (
    <span
      style={{
        fontSize: variant === "full" ? 10 : 9,
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 800,
        padding: variant === "full" ? "2px 8px" : "1px 6px",
        borderRadius: 4,
        background: theme.bgAlpha,
        border: `1px solid ${theme.borderAlpha}`,
        color: theme.color,
        whiteSpace: "nowrap",
      }}
    >
      {variant === "full" ? theme.fullLabel : `${theme.emoji} ${theme.label}`}
    </span>
  );
}
