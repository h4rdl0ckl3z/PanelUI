"use client"

import { Check, Palette } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const themes = [
  // { value: "light", label: "Light" },
  // { value: "dark", label: "Dark" },
  // { value: "system", label: "System" },
  { value: "system", label: "Default" },
  { value: "cyberpunk-light", label: "Cyberpunk" },
  { value: "valorant-light", label: "Valorant" },
  { value: "twitter-light", label: "Twitter" },
] as const

export function ThemeSelector() {
  const { theme, setTheme } = useTheme()
  const isCyberpunk = theme?.startsWith("cyberpunk")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Select theme">
            <Palette className="h-[1.2rem] w-[1.2rem]" />
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        {themes.map((item) => (
          <DropdownMenuItem
            key={item.value}
            onClick={() => setTheme(item.value)}
            className="flex items-center justify-between gap-2"
          >
            <span>{item.label}</span>
            {theme === item.value || (item.value === "cyberpunk-light" && isCyberpunk) ? (
              <Check className="h-4 w-4" />
            ) : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
