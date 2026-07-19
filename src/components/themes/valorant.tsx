"use client"

export const title = "React Valorant Theme";

const lightTheme: Record<string, string> = {
    '--background': 'oklch(0.97 0.02 12.78)',
    '--foreground': 'oklch(0.24 0.07 17.81)',
    '--card': 'oklch(0.98 0.01 17.28)',
    '--card-foreground': 'oklch(0.26 0.07 19)',
    '--popover': 'oklch(0.98 0.01 17.28)',
    '--popover-foreground': 'oklch(0.26 0.07 19)',
    '--primary': 'oklch(0.67 0.22 21.34)',
    '--primary-foreground': 'oklch(0.99 0.00 359.99)',
    '--secondary': 'oklch(0.95 0.02 11.28)',
    '--secondary-foreground': 'oklch(0.24 0.07 17.81)',
    '--muted': 'oklch(0.98 0.01 17.28)',
    '--muted-foreground': 'oklch(0.26 0.07 19)',
    '--accent': 'oklch(0.99 0.00 359.99)',
    '--accent-foreground': 'oklch(0.43 0.13 20.62)',
    '--destructive': 'oklch(0.80 0.17 73.27)',
    '--border': 'oklch(0.91 0.05 11.40)',
    '--input': 'oklch(0.90 0.05 12.59)',
    '--ring': 'oklch(0.92 0.04 12.39)',
    '--chart-1': 'oklch(0.86 0.18 88.49)',
    '--chart-2': 'oklch(0.62 0.21 255.13)',
    '--chart-3': 'oklch(0.54 0.29 297.82)',
    '--chart-4': 'oklch(0.95 0.10 98.39)',
    '--chart-5': 'oklch(0.87 0.12 100.28)',
    '--sidebar': 'oklch(0.97 0.02 12.78)',
    '--sidebar-foreground': 'oklch(0.26 0.07 19)',
    '--sidebar-primary': 'oklch(0.67 0.22 21.34)',
    '--sidebar-primary-foreground': 'oklch(0.98 0.01 17.28)',
    '--sidebar-accent': 'oklch(0.98 0.01 17.28)',
    '--sidebar-accent-foreground': 'oklch(0.43 0.13 20.62)',
    '--sidebar-border': 'oklch(0.91 0.05 11.40)',
    '--sidebar-ring': 'oklch(0.92 0.04 12.39)',
    '--font-sans': 'Barlow',
    '--font-serif': 'Merriweather',
    '--font-mono': 'JetBrains Mono',
    '--radius': '0rem',
    '--shadow-color': 'oklch(0.3 0.0891 19.6)',
    '--shadow-opacity': '0.08',
    '--shadow-blur': '3px',
    '--shadow-spread': '0px',
    '--shadow-offset-x': '0px',
    '--shadow-offset-y': '0px'
}

const darkTheme: Record<string, string> = {
    '--background': 'oklch(0.16 0.03 17.48)',
    '--foreground': 'oklch(0.99 0.00 359.99)',
    '--card': 'oklch(0.21 0.05 19.26)',
    '--card-foreground': 'oklch(0.98 0 0)',
    '--popover': 'oklch(0.26 0.07 19)',
    '--popover-foreground': 'oklch(0.99 0.00 359.99)',
    '--primary': 'oklch(0.67 0.22 21.34)',
    '--primary-foreground': 'oklch(0.99 0.00 359.99)',
    '--secondary': 'oklch(0.3 0.0891 19.6)',
    '--secondary-foreground': 'oklch(0.95 0.02 11.28)',
    '--muted': 'oklch(0.26 0.07 19)',
    '--muted-foreground': 'oklch(0.99 0.00 359.99)',
    '--accent': 'oklch(0.43 0.13 20.62)',
    '--accent-foreground': 'oklch(0.99 0.00 359.99)',
    '--destructive': 'oklch(0.80 0.17 73.27)',
    '--border': 'oklch(0.31 0.09 19.80)',
    '--input': 'oklch(0.39 0.12 20.37)',
    '--ring': 'oklch(0.50 0.16 20.89)',
    '--chart-1': 'oklch(0.86 0.18 88.49)',
    '--chart-2': 'oklch(0.62 0.21 255.13)',
    '--chart-3': 'oklch(0.54 0.29 297.82)',
    '--chart-4': 'oklch(0.95 0.10 98.39)',
    '--chart-5': 'oklch(0.87 0.12 100.28)',
    '--sidebar': 'oklch(0.26 0.07 19)',
    '--sidebar-foreground': 'oklch(0.99 0.00 359.99)',
    '--sidebar-primary': 'oklch(0.67 0.22 21.34)',
    '--sidebar-primary-foreground': 'oklch(0.99 0.00 359.99)',
    '--sidebar-accent': 'oklch(0.43 0.13 20.62)',
    '--sidebar-accent-foreground': 'oklch(0.99 0.00 359.99)',
    '--sidebar-border': 'oklch(0.39 0.12 20.37)',
    '--sidebar-ring': 'oklch(0.50 0.16 20.89)'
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

export function Valorant() {
  return (
    <div className="w-full min-h-screen bg-neutral-100 dark:bg-neutral-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Valorant Theme</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Competitive tactical gaming theme with sharp red accents for React esports and gaming applications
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

export default Valorant;

// Export theme configuration for registry
export const themeConfig = {
  name: 'valorant',
  light: lightTheme,
  dark: darkTheme
};
