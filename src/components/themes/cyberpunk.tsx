"use client"

export const title = "React Cyberpunk Theme";

const lightTheme: Record<string, string> = {
    '--background': 'oklch(0.9816 0.0017 247.8390)',
    '--foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--card': 'oklch(1.0000 0 0)',
    '--card-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--popover': 'oklch(1.0000 0 0)',
    '--popover-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--primary': 'oklch(0.6726 0.2904 341.4084)',
    '--primary-foreground': 'oklch(1.0000 0 0)',
    '--secondary': 'oklch(0.9595 0.0200 286.0164)',
    '--secondary-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--muted': 'oklch(0.9595 0.0200 286.0164)',
    '--muted-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--accent': 'oklch(0.8903 0.1739 171.2690)',
    '--accent-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--destructive': 'oklch(0.6535 0.2348 34.0370)',
    '--border': 'oklch(0.9205 0.0086 225.0878)',
    '--input': 'oklch(0.9205 0.0086 225.0878)',
    '--ring': 'oklch(0.6726 0.2904 341.4084)',
    '--chart-1': 'oklch(0.6726 0.2904 341.4084)',
    '--chart-2': 'oklch(0.5488 0.2944 299.0954)',
    '--chart-3': 'oklch(0.8442 0.1457 209.2851)',
    '--chart-4': 'oklch(0.8903 0.1739 171.2690)',
    '--chart-5': 'oklch(0.9168 0.1915 101.4070)',
    '--sidebar': 'oklch(0.9595 0.0200 286.0164)',
    '--sidebar-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--sidebar-primary': 'oklch(0.6726 0.2904 341.4084)',
    '--sidebar-primary-foreground': 'oklch(1.0000 0 0)',
    '--sidebar-accent': 'oklch(0.8903 0.1739 171.2690)',
    '--sidebar-accent-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--sidebar-border': 'oklch(0.9205 0.0086 225.0878)',
    '--sidebar-ring': 'oklch(0.6726 0.2904 341.4084)',
    '--font-sans': 'Outfit, sans-serif',
    '--font-serif': 'ui-serif, Georgia, Cambria, ',
    '--font-mono': 'Fira Code, monospace',
    '--radius': '0.5rem',
    '--spacing': '0.25rem'
}

const darkTheme: Record<string, string> = {
    '--background': 'oklch(0.1649 0.0352 281.8285)',
    '--foreground': 'oklch(0.9513 0.0074 260.7315)',
    '--card': 'oklch(0.2542 0.0611 281.1423)',
    '--card-foreground': 'oklch(0.9513 0.0074 260.7315)',
    '--popover': 'oklch(0.2542 0.0611 281.1423)',
    '--popover-foreground': 'oklch(0.9513 0.0074 260.7315)',
    '--primary': 'oklch(0.6726 0.2904 341.4084)',
    '--primary-foreground': 'oklch(1.0000 0 0)',
    '--secondary': 'oklch(0.2542 0.0611 281.1423)',
    '--secondary-foreground': 'oklch(0.9513 0.0074 260.7315)',
    '--muted': 'oklch(0.2542 0.0611 281.1423)',
    '--muted-foreground': 'oklch(0.6245 0.0500 278.1046)',
    '--accent': 'oklch(0.8903 0.1739 171.2690)',
    '--accent-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--destructive': 'oklch(0.6535 0.2348 34.0370)',
    '--border': 'oklch(0.3279 0.0832 280.7890)',
    '--input': 'oklch(0.3279 0.0832 280.7890)',
    '--ring': 'oklch(0.6726 0.2904 341.4084)',
    '--chart-1': 'oklch(0.6726 0.2904 341.4084)',
    '--chart-2': 'oklch(0.5488 0.2944 299.0954)',
    '--chart-3': 'oklch(0.8442 0.1457 209.2851)',
    '--chart-4': 'oklch(0.8903 0.1739 171.2690)',
    '--chart-5': 'oklch(0.9168 0.1915 101.4070)',
    '--sidebar': 'oklch(0.1649 0.0352 281.8285)',
    '--sidebar-foreground': 'oklch(0.9513 0.0074 260.7315)',
    '--sidebar-primary': 'oklch(0.6726 0.2904 341.4084)',
    '--sidebar-primary-foreground': 'oklch(1.0000 0 0)',
    '--sidebar-accent': 'oklch(0.8903 0.1739 171.2690)',
    '--sidebar-accent-foreground': 'oklch(0.1649 0.0352 281.8285)',
    '--sidebar-border': 'oklch(0.3279 0.0832 280.7890)',
    '--sidebar-ring': 'oklch(0.6726 0.2904 341.4084)',
    '--font-sans': 'Outfit, sans-serif',
    '--font-serif': 'ui-serif, Georgia, Cambria, ',
    '--font-mono': 'Fira Code, monospace',
    '--radius': '0.5rem',
    '--spacing': '0.25rem'
}

function ThemeShowcase({ mode, styles }: { mode: 'light' | 'dark'; styles: Record<string, string> }) {
  const cssVars = Object.fromEntries(
    Object.entries(styles).map(([key, value]) => [key, value])
  ) as React.CSSProperties

  return (
    <div
      className="rounded-xl border p-6 space-y-6"
      style={{
        ...cssVars,
        background: styles['--background'],
        color: styles['--foreground'],
        borderColor: styles['--border']
      }}
    >
      <div className="text-center space-y-1">
        <h3 className="text-lg font-semibold">{mode === 'light' ? 'Light' : 'Dark'} Mode</h3>
        <p className="text-sm" style={{ color: styles['--muted-foreground'] }}>
          Preview of theme colors
        </p>
      </div>

      {/* Color Swatches */}
      <div className="grid grid-cols-5 gap-2">
        <div className="aspect-square rounded-lg" style={{ background: styles['--primary'] }} title="Primary" />
        <div className="aspect-square rounded-lg" style={{ background: styles['--secondary'] }} title="Secondary" />
        <div className="aspect-square rounded-lg" style={{ background: styles['--accent'] }} title="Accent" />
        <div className="aspect-square rounded-lg" style={{ background: styles['--muted'] }} title="Muted" />
        <div className="aspect-square rounded-lg" style={{ background: styles['--destructive'] }} title="Destructive" />
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          className="px-4 py-2 rounded-md text-sm font-medium"
          style={{ background: styles['--primary'], color: styles['--primary-foreground'] }}
        >
          Primary
        </button>
        <button
          className="px-4 py-2 rounded-md text-sm font-medium"
          style={{ background: styles['--secondary'], color: styles['--secondary-foreground'] }}
        >
          Secondary
        </button>
        <button
          className="px-4 py-2 rounded-md text-sm font-medium border"
          style={{ borderColor: styles['--border'], color: styles['--foreground'] }}
        >
          Outline
        </button>
        <button
          className="px-4 py-2 rounded-md text-sm font-medium"
          style={{ background: styles['--destructive'], color: styles['--destructive-foreground'] || '#fff' }}
        >
          Destructive
        </button>
      </div>

      {/* Card */}
      <div
        className="rounded-lg border p-4 space-y-2"
        style={{
          background: styles['--card'],
          borderColor: styles['--border'],
          color: styles['--card-foreground']
        }}
      >
        <h4 className="font-semibold">Card Title</h4>
        <p className="text-sm" style={{ color: styles['--muted-foreground'] }}>
          Card description with muted text styling.
        </p>
      </div>

      {/* Form Elements */}
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Input Field</label>
          <input
            type="text"
            placeholder="Enter text..."
            className="w-full px-3 py-2 rounded-md border text-sm"
            style={{
              background: styles['--background'],
              borderColor: styles['--input'],
              color: styles['--foreground']
            }}
          />
        </div>
      </div>

      {/* Badges */}
      <div className="flex gap-2">
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-medium"
          style={{ background: styles['--primary'], color: styles['--primary-foreground'] }}
        >
          Badge
        </span>
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-medium"
          style={{ background: styles['--secondary'], color: styles['--secondary-foreground'] }}
        >
          Secondary
        </span>
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-medium border"
          style={{ borderColor: styles['--border'], color: styles['--foreground'] }}
        >
          Outline
        </span>
      </div>

      {/* Chart Colors */}
      <div className="space-y-2">
        <p className="text-sm font-medium">Chart Colors</p>
        <div className="grid grid-cols-5 gap-2">
          <div className="h-8 rounded" style={{ background: styles['--chart-1'] }} />
          <div className="h-8 rounded" style={{ background: styles['--chart-2'] }} />
          <div className="h-8 rounded" style={{ background: styles['--chart-3'] }} />
          <div className="h-8 rounded" style={{ background: styles['--chart-4'] }} />
          <div className="h-8 rounded" style={{ background: styles['--chart-5'] }} />
        </div>
      </div>
    </div>
  )
}

export function Cyberpunk() {
  return (
    <div className="w-full min-h-screen bg-neutral-100 dark:bg-neutral-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Cyberpunk Theme</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Neon-soaked futuristic dark theme with electric accents for React gaming and tech applications
          </p>
        </div>

        {/* Light and Dark Side by Side */}
        <div className="grid md:grid-cols-2 gap-6">
          <ThemeShowcase mode="light" styles={lightTheme} />
          <ThemeShowcase mode="dark" styles={darkTheme} />
        </div>
      </div>
    </div>
  )
}

export default Cyberpunk;

// Export theme configuration for registry
export const themeConfig = {
  name: 'cyberpunk',
  light: lightTheme,
  dark: darkTheme
};
