"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { cyberPunk, valorant, twitter } from "@/components/themes"

const storageKey = "theme"
const themeConfigs = {
  cyberpunk: cyberPunk,
  valorant: valorant,
  twitter: twitter,
} as const

const cyberpunkKeys = Object.keys(cyberPunk.light)
const valorantKeys = Object.keys(valorant.light)
const twitterKeys = Object.keys(twitter.light)

type ThemeName = "light" | "dark" | "system" | "cyberpunk-light" | "cyberpunk-dark" | "valorant-light" | "valorant-dark" | "twitter-light" | "twitter-dark"
type ResolvedTheme = "light" | "dark"

interface ThemeContextValue {
  theme: ThemeName
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemeName) => void
}

interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: ThemeName
  enableSystem?: boolean
  attribute?: string
  disableTransitionOnChange?: boolean
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

function isCustomTheme(theme?: string) {
  return theme?.startsWith("cyberpunk") || theme?.startsWith("valorant") || theme?.startsWith("twitter")
}

function getCustomThemeName(theme?: string) {
  if (theme?.startsWith("cyberpunk")) return "cyberpunk"
  if (theme?.startsWith("valorant")) return "valorant"
  if (theme?.startsWith("twitter")) return "twitter"
  return null
}

function getSystemTheme() {
  if (typeof window === "undefined") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function resolveTheme(theme: ThemeName, systemTheme: ResolvedTheme) {
  if (theme === "system") return systemTheme

  if (theme.endsWith("-dark")) return "dark"
  if (theme.endsWith("-light")) return "light"

  return theme as ResolvedTheme
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }

  return context
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  enableSystem = true,
  attribute = "class",
  disableTransitionOnChange = false,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light")

  useEffect(() => {
    if (typeof window === "undefined") return

    const storedTheme = window.localStorage.getItem(storageKey) as ThemeName | null
    const initialTheme = storedTheme ?? defaultTheme
    const initialResolvedTheme = resolveTheme(initialTheme, getSystemTheme())

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeState(initialTheme)
    setResolvedTheme(initialResolvedTheme)
  }, [defaultTheme])

  useEffect(() => {
    if (typeof window === "undefined") return

    const root = document.documentElement

    if (disableTransitionOnChange) {
      root.classList.add("transition-colors")
    }

    if (attribute === "class") {
      root.classList.remove("light", "dark")
      root.classList.toggle("dark", resolvedTheme === "dark")
    } else {
      root.setAttribute(attribute, resolvedTheme)
    }

    root.style.colorScheme = resolvedTheme

    if (!isCustomTheme(theme)) {
      cyberpunkKeys.forEach((key) => root.style.removeProperty(key))
      valorantKeys.forEach((key) => root.style.removeProperty(key))
      twitterKeys.forEach((key) => root.style.removeProperty(key))
      root.removeAttribute("data-theme")
    } else {
      const themeName = getCustomThemeName(theme)
      if (!themeName) return

      const config = themeConfigs[themeName]
      const mode = resolvedTheme === "dark" ? "dark" : "light"
      const palette = config[mode]

      Object.entries(palette).forEach(([key, value]) => {
        root.style.setProperty(key, value)
      })

      root.setAttribute("data-theme", themeName)
    }
  }, [attribute, disableTransitionOnChange, resolvedTheme, theme])

  useEffect(() => {
    if (!enableSystem || typeof window === "undefined") return

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleSystemThemeChange = () => {
      if (theme === "system") {
        setResolvedTheme(getSystemTheme())
      }
    }

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleSystemThemeChange)
      return () => mediaQuery.removeEventListener("change", handleSystemThemeChange)
    }

    mediaQuery.addListener(handleSystemThemeChange)
    return () => mediaQuery.removeListener(handleSystemThemeChange)
  }, [enableSystem, theme])

  const setTheme = (nextTheme: ThemeName) => {
    setThemeState(nextTheme)
    setResolvedTheme(resolveTheme(nextTheme, getSystemTheme()))

    if (typeof window !== "undefined") {
      window.localStorage.setItem(storageKey, nextTheme)
    }
  }

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
    }),
    [resolvedTheme, theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}