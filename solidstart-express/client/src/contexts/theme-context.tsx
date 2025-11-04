import { createContext, createSignal, useContext, onMount, ParentComponent } from 'solid-js'
import { themeConfig, getInitialTheme, saveTheme, applyTheme } from '~/config/theme'
import Button from '~/components/button'

type Theme = 'light' | 'dark'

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
    const newTheme = currentTheme === 'light' ? 'dark' : 'light'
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

  return (
    <Button
      onClick={toggleTheme}
      variant="outline-secondary"
      title={`Switch to ${theme() === 'light' ? 'dark' : 'light'} mode`}
      aria-label={`Switch to ${theme() === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme() === 'light' ? '🌙' : '☀️'}
    </Button>
  )
}