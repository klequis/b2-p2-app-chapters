import { createContext, createSignal, useContext, onMount, ParentComponent, For } from 'solid-js'
import { themeConfig, getInitialTheme, saveTheme, applyTheme } from '~/config/theme'
import Button from '~/components/button'

type Theme = 'light' | 'dark' | 'pastel' | 'solid'

interface ThemeContextType {
  theme: () => Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
  isThemeToggleEnabled: boolean
}

const ThemeContext = createContext<ThemeContextType>()

export const ThemeProvider: ParentComponent = (props) => {
  const [theme, setThemeSignal] = createSignal<Theme>(getInitialTheme())

  // Apply theme on mount and when theme changes
  onMount(() => {
    applyTheme(theme())
  })

  const setTheme = (newTheme: Theme) => {
    setThemeSignal(newTheme)
    applyTheme(newTheme)
    saveTheme(newTheme)
  }

  const toggleTheme = () => {
    if (!themeConfig.enableThemeToggle) return
    const currentTheme = theme()
    let newTheme: Theme
    if (currentTheme === 'light') {
      newTheme = 'dark'
    } else if (currentTheme === 'dark') {
      newTheme = 'pastel'
    } else if (currentTheme === 'pastel') {
      newTheme = 'solid'
    } else {
      newTheme = 'light'
    }
    setTheme(newTheme)
  }

  const contextValue: ThemeContextType = {
    theme,
    toggleTheme,
    setTheme,
    isThemeToggleEnabled: themeConfig.enableThemeToggle
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {props.children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// Optional theme toggle component
export const ThemeToggle = () => {
  const { theme, toggleTheme, isThemeToggleEnabled } = useTheme()

  if (!isThemeToggleEnabled) {
    return null
  }

  const getThemeIcon = (currentTheme: Theme) => {
    switch (currentTheme) {
      case 'light': return '☀️'
      case 'dark': return '🌙'
      case 'pastel': return '🌸'
      case 'solid': return '🟦'
      default: return '☀️'
    }
  }

  const getNextTheme = (currentTheme: Theme) => {
    switch (currentTheme) {
      case 'light': return 'dark'
      case 'dark': return 'pastel'
      case 'pastel': return 'solid'
      case 'solid': return 'light'
      default: return 'light'
    }
  }

  return (
    <Button
      onClick={toggleTheme}
      variant="secondary"
      title={`Switch to ${getNextTheme(theme())} mode`}
      aria-label={`Switch to ${getNextTheme(theme())} mode`}
    >
      {getThemeIcon(theme())}
    </Button>
  )
}

// Theme selector component with dropdown
export const ThemeSelector = () => {
  const { theme, setTheme, isThemeToggleEnabled } = useTheme()

  if (!isThemeToggleEnabled) {
    return null
  }

  const themes: { key: Theme, label: string, icon: string }[] = [
    { key: 'light', label: 'Light', icon: '☀️' },
    { key: 'dark', label: 'Dark', icon: '🌙' },
    { key: 'pastel', label: 'Pastel', icon: '🌸' },
    { key: 'solid', label: 'Solid', icon: '🟦' }
  ]

  return (
    <div class="theme-selector d-flex gap-2 align-items-center">
      <span class="text-muted">Theme:</span>
      <For each={themes}>
        {(themeOption) => (
          <Button
            onClick={() => setTheme(themeOption.key)}
            variant={theme() === themeOption.key ? 'primary' : 'secondary'}
            size="sm"
            title={`Switch to ${themeOption.label} theme`}
          >
            {themeOption.icon} {themeOption.label}
          </Button>
        )}
      </For>
    </div>
  )
}