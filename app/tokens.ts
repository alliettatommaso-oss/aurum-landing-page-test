import type { CSSProperties } from "react";

export const tokens = {
  background: "#000000",
  textPrimary: "#ffffff",
  textBody: "#E5E5E5",
  accent: "#C9A24B",
  accentHover: "#E0BB6C",
  dimText: "#888888",
  borderSubtle: "rgba(201, 162, 75, 0.2)",
  fontDisplay: "var(--font-playfair)",
  fontBody: "var(--font-inter)",
} as const;

export const labelStyle: CSSProperties = {
  fontFamily: tokens.fontBody,
  fontSize: "0.65rem",
  letterSpacing: "0.25em",
  textTransform: "uppercase",
  color: tokens.accent,
  fontWeight: 500,
};
