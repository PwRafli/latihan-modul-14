import { colors, spacing, radii, shadows, typography } from "./tokens";

// Distinct Footer themes (Module 13)
export const lightFooterTheme = {
  name: "light",
  label: "Light Footer Theme",
  background: "#ffffff",
  surface: "#f8fafc",
  text: "#0f172a",
  muted: "#64748b",
  mutedText: "#64748b",
  border: "#e2e8f0",
  accent: "#2563eb",
  accentHover: "#1d4ed8",
  hoverBg: "#f1f5f9",
  padding: "3rem 1.75rem 2rem",
  iconBg: "#f8fafc",
  iconColor: "#334155",
  iconHoverBg: "#2563eb",
  iconHoverColor: "#ffffff",
};

export const darkFooterTheme = {
  name: "dark",
  label: "Dark Footer Theme",
  background: "#0f172a",
  surface: "#1e293b",
  text: "#f8fafc",
  muted: "#94a3b8",
  mutedText: "#94a3b8",
  border: "#1e293b",
  accent: "#38bdf8",
  accentHover: "#7dd3fc",
  hoverBg: "#1e293b",
  padding: "3rem 1.75rem 2rem",
  iconBg: "#1e293b",
  iconColor: "#cbd5e1",
  iconHoverBg: "#38bdf8",
  iconHoverColor: "#0f172a",
};

export const primaryFooterTheme = {
  name: "primary",
  label: "Primary Footer Theme",
  background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
  surface: "rgba(255, 255, 255, 0.08)",
  text: "#ffffff",
  muted: "#dbeafe",
  mutedText: "#dbeafe",
  border: "rgba(255, 255, 255, 0.2)",
  accent: "#93c5fd",
  accentHover: "#ffffff",
  hoverBg: "rgba(255, 255, 255, 0.14)",
  padding: "3rem 1.75rem 2rem",
  iconBg: "rgba(255, 255, 255, 0.12)",
  iconColor: "#eff6ff",
  iconHoverBg: "#ffffff",
  iconHoverColor: "#1e3a8a",
};

export const footerThemes = {
  light: lightFooterTheme,
  dark: darkFooterTheme,
  primary: primaryFooterTheme,
};

// Main application & component library theme (Single Source of Truth)
export const theme = {
  colors,
  spacing,
  radii,
  shadows,
  typography,
  container: {
    maxWidth: {
      sm: "640px",
      md: "860px",
      lg: "1120px",
      xl: "1280px",
    },
    paddingX: "1.5rem",
    background: colors.background,
    surface: colors.surface,
  },
  navbar: {
    background: "rgba(255, 255, 255, 0.88)",
    border: colors.border,
    text: colors.text,
    mutedText: colors.mutedText,
    accent: colors.primary,
    height: "4rem",
  },
  button: {
    primary: {
      background: colors.primary,
      hoverBackground: colors.primaryHover,
      text: colors.white,
      border: colors.primary,
    },
    secondary: {
      background: colors.surfaceSubtle,
      hoverBackground: colors.border,
      text: colors.text,
      border: colors.border,
    },
    outline: {
      background: "transparent",
      hoverBackground: colors.primarySoft,
      text: colors.primary,
      border: colors.primaryBorder,
    },
    ghost: {
      background: "transparent",
      hoverBackground: colors.surfaceSubtle,
      text: colors.textSecondary,
      border: "transparent",
    },
  },
  card: {
    radius: radii.lg,
    padding: spacing.lg,
    shadow: shadows.sm,
    hoverShadow: shadows.md,
    variants: {
      default: {
        background: colors.white,
        border: colors.border,
        title: colors.text,
        text: colors.mutedText,
        badgeBg: colors.surfaceSubtle,
        badgeText: colors.textSecondary,
        accent: colors.text,
      },
      utama: {
        background: colors.primarySoft,
        border: colors.primaryBorder,
        title: colors.primaryDark,
        text: colors.textSecondary,
        badgeBg: colors.primary,
        badgeText: colors.white,
        accent: colors.primary,
      },
      info: {
        background: colors.infoSoft,
        border: colors.infoBorder,
        title: "#075985",
        text: "#0c4a6e",
        badgeBg: colors.info,
        badgeText: colors.white,
        accent: colors.info,
      },
      warning: {
        background: colors.warningSoft,
        border: colors.warningBorder,
        title: "#92400e",
        text: "#78350f",
        badgeBg: colors.warning,
        badgeText: colors.white,
        accent: colors.warning,
      },
      success: {
        background: colors.successSoft,
        border: colors.successBorder,
        title: "#065f46",
        text: "#064e3b",
        badgeBg: colors.success,
        badgeText: colors.white,
        accent: colors.success,
      },
      outline: {
        background: "transparent",
        border: colors.borderStrong,
        title: colors.text,
        text: colors.mutedText,
        badgeBg: "transparent",
        badgeText: colors.textSecondary,
        accent: colors.primary,
      },
    },
  },
  footer: lightFooterTheme,
};

export default theme;
