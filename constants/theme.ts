/**
 * Centralized color theme system for the app.
 * All colors are defined in the light and dark mode for easy maintenance.
 */

import { Platform } from "react-native";

const tintColorLight = "#6366f1";
const tintColorDark = "#818cf8";

export const Colors = {
  light: {
    // Base colors
    text: "#111827",
    textSecondary: "#6b7280",
    background: "#ffffff",
    backgroundSecondary: "#f9fafb",

    // Brand colors
    tint: tintColorLight,
    primary: "#6366f1",
    primaryDark: "#4f46e5",
    secondary: "#8b5cf6",

    // UI colors
    icon: "#6b7280",
    tabIconDefault: "#9ca3af",
    tabIconSelected: tintColorLight,

    // Card colors
    cardBackground: "#ffffff",
    cardBorder: "#e5e7eb",
    cardShadow: "rgba(0, 0, 0, 0.1)",

    // Button colors
    buttonPrimary: "#6366f1",
    buttonPrimaryText: "#ffffff",
    buttonSecondary: "#f3f4f6",
    buttonSecondaryText: "#374151",

    // Modal colors
    modalBackground: "#ffffff",
    modalOverlay: "rgba(0, 0, 0, 0.5)",

    // Success/Error colors
    success: "#10b981",
    error: "#ef4444",
    warning: "#f59e0b",

    // Ad modal specific
    adModalBackground: "#000000",
    adCloseButton: "rgba(255, 255, 255, 0.3)",
    adCloseButtonDisabled: "rgba(255, 255, 255, 0.1)",
    adCloseButtonText: "#ffffff",
  },
  dark: {
    // Base colors
    text: "#f9fafb",
    textSecondary: "#d1d5db",
    background: "#111827",
    backgroundSecondary: "#1f2937",

    // Brand colors
    tint: tintColorDark,
    primary: "#818cf8",
    primaryDark: "#6366f1",
    secondary: "#a78bfa",

    // UI colors
    icon: "#9ca3af",
    tabIconDefault: "#6b7280",
    tabIconSelected: tintColorDark,

    // Card colors
    cardBackground: "#1f2937",
    cardBorder: "#374151",
    cardShadow: "rgba(0, 0, 0, 0.3)",

    // Button colors
    buttonPrimary: "#818cf8",
    buttonPrimaryText: "#ffffff",
    buttonSecondary: "#374151",
    buttonSecondaryText: "#f9fafb",

    // Modal colors
    modalBackground: "#1f2937",
    modalOverlay: "rgba(0, 0, 0, 0.8)",

    // Success/Error colors
    success: "#34d399",
    error: "#f87171",
    warning: "#fbbf24",

    // Ad modal specific
    adModalBackground: "#000000",
    adCloseButton: "rgba(255, 255, 255, 0.3)",
    adCloseButtonDisabled: "rgba(255, 255, 255, 0.1)",
    adCloseButtonText: "#ffffff",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
