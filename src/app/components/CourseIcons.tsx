import type { FC } from "react";

export const CourseIcon: FC<{ type: string; size?: number; color?: string }> = ({ type, size = 28, color }) => {
  switch (type) {
    case "linux":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#f59e0b"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="10" r="7" />
          <circle cx="9.5" cy="9" r="1" fill={color || "#f59e0b"} />
          <circle cx="14.5" cy="9" r="1" fill={color || "#f59e0b"} />
          <path d="M10 13c1 1 3 1 4 0" />
          <path d="M7 17c1.5 2 8.5 2 10 0" />
          <ellipse cx="6" cy="18" rx="3" ry="1.5" />
          <ellipse cx="18" cy="18" rx="3" ry="1.5" />
        </svg>
      );
    case "globe":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#38bdf8"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "terminal":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#f59e0b"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#0284c7"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="10" width="20" height="9" rx="3" />
          <rect x="4" y="6" width="3" height="3" rx="0.5" />
          <rect x="9" y="6" width="3" height="3" rx="0.5" />
          <rect x="14" y="6" width="3" height="3" rx="0.5" />
          <rect x="9" y="2" width="3" height="3" rx="0.5" />
          <circle cx="19" cy="13" r="0.8" fill={color || "#0284c7"} />
        </svg>
      );
    case "kubernetes":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#06b6d4"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="2" x2="12" y2="9" />
          <line x1="21" y1="7" x2="14.5" y2="10.5" />
          <line x1="21" y1="17" x2="14.5" y2="13.5" />
          <line x1="12" y1="22" x2="12" y2="15" />
          <line x1="3" y1="17" x2="9.5" y2="13.5" />
          <line x1="3" y1="7" x2="9.5" y2="10.5" />
        </svg>
      );
    case "python":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#eab308"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c4 0 5 1.5 5 4.5v1.5h-5a2 2 0 0 0-2 2v2H6c-3 0-4.5-1-4.5-5S3 2 7 2h5z" />
          <path d="M12 22c-4 0-5-1.5-5-4.5v-1.5h5a2 2 0 0 0 2-2v-2h4c3 0 4.5 1 4.5 5s-1.5 5-5.5 5H12z" />
          <circle cx="8.5" cy="5.5" r="0.8" fill={color || "#eab308"} />
          <circle cx="15.5" cy="18.5" r="0.8" fill={color || "#eab308"} />
        </svg>
      );
    case "terraform":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#8b5cf6"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="3 4 8 7 8 13 3 10" />
          <polygon points="9 7.5 14 10.5 14 16.5 9 13.5" />
          <polygon points="15 11 20 14 20 20 15 17" />
          <polygon points="15 3.5 20 6.5 20 12.5 15 9.5" />
        </svg>
      );
    case "sre":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#10b981"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 15" />
          <path d="M3 12h2m14 0h2m-9 7v2m0-18v2" />
        </svg>
      );
    case "shield":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#f43f5e"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#ec4899"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <line x1="6" y1="9" x2="6" y2="15" />
          <path d="M18 15a9 9 0 0 0-9-9" />
        </svg>
      );
    case "sail":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#60a5fa"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16M12 3v17M12 3c4 5 7 9 7 13H12M12 7C9 10 6 13 6 16h6" />
        </svg>
      );
    case "neural":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#a78bfa"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <line x1="8" y1="7.5" x2="10.5" y2="10.5" />
          <line x1="16" y1="7.5" x2="13.5" y2="10.5" />
          <line x1="8" y1="16.5" x2="10.5" y2="13.5" />
          <line x1="16" y1="16.5" x2="13.5" y2="13.5" />
        </svg>
      );
    case "ansible":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#ef4444"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M7 17.5L11.5 6.5C11.7 6.1 12.3 6.1 12.5 6.5L17 17.5" />
          <line x1="9" y1="13.5" x2="16" y2="13.5" />
          <circle cx="14.5" cy="13.5" r="1" fill={color || "#ef4444"} />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#f97316"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
  }
};
