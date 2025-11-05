import { createContext, useContext, onMount, ParentComponent } from 'solid-js'
import { applyTheme, initializeTheme } from '~/config/theme'

interface ThemeContextType {
  themeName: 'solid'
}

const ThemeContext = createContext<ThemeContextType>()

export const ThemeProvider: ParentComponent = (props) => {
  // Apply solid theme on mount
  onMount(() => {
    initializeTheme()
  })

  const contextValue: ThemeContextType = {
    themeName: 'solid'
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

// Theme indicator component (no longer interactive)
export const ThemeDisplay = () => {
  return (
    <div class="theme-display d-flex gap-2 align-items-center">
      <span class="text-muted">Theme:</span>
      <span class="badge bg-primary">
        🟦 SolidJS
      </span>
    </div>
  )
}

// Legacy exports for compatibility (will be removed)
export const ThemeToggle = () => null
export const ThemeSelector = () => null