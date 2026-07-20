"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

const DARK_THEMES = new Set(["dark", "cyberpunk-dark", "valorant-dark", "twitter-dark"]);

export function ModeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const isDark =
    theme === "system"
      ? resolvedTheme === "dark"
      : DARK_THEMES.has(theme ?? "");

  const toggleTheme = () => {
    switch (theme) {
      case "cyberpunk-light":
        setTheme("cyberpunk-dark");
        return;

      case "cyberpunk-dark":
        setTheme("cyberpunk-light");
        return;

      case "valorant-light":
        setTheme("valorant-dark");
        return;

      case "valorant-dark":
        setTheme("valorant-light");
        return;

      case "twitter-dark":
        setTheme("twitter-light");
        return;

      case "twitter-light":
        setTheme("twitter-dark");
        return;

      case "system":
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        return;

      default:
        setTheme(isDark ? "light" : "dark");
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}