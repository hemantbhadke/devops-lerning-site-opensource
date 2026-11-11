/** HB-01 Ver.Ka Design System — Void / Emerald / Skybeam / V-Fin Gold */
export const DS = {
  bg: "#070a12",
  surface: "#0b0f19",
  card: "#0d1117",
  cardHover: "#111827",
  cardHi: "#162038",
  border: "rgba(148, 163, 184, 0.14)",
  borderHi: "rgba(16, 185, 129, 0.5)",
  borderCyan: "rgba(56, 189, 248, 0.4)",
  amber: "#f59e0b",
  blue: "#38bdf8",
  emerald: "#10b981",
  greenGlow: "rgba(16, 185, 129, 0.15)",
  rose: "#f43f5e",
  purple: "#a855f7",
  text: "#f1f5f9",
  textMid: "#94a3b8",
  textDim: "#64748b",
  shadowSm: "0 2px 8px rgba(0,0,0,.6)",
  shadowMd: "0 10px 30px rgba(7,10,18,.8)",
} as const;

export type DesignTokens = typeof DS;
