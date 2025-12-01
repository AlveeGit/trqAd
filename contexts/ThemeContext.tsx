import { useColorScheme as useExpoColorScheme } from "@/hooks/use-color-scheme";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useColorScheme as useRNColorScheme } from "react-native";

type ThemeMode = "light" | "dark" | "auto";

interface ThemeContextType {
  theme: "light" | "dark";
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemColorScheme = useRNColorScheme();
  const expoColorScheme = useExpoColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>("auto");
  const [theme, setTheme] = useState<"light" | "dark">(
    systemColorScheme || expoColorScheme || "light"
  );

  // Apply theme based on mode
  useEffect(() => {
    if (themeMode === "auto") {
      setTheme(systemColorScheme || expoColorScheme || "light");
    } else {
      setTheme(themeMode);
    }
  }, [themeMode, systemColorScheme, expoColorScheme]);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setThemeMode(newTheme);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, themeMode, setThemeMode, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
