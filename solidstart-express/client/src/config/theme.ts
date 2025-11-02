// Theme configuration for Bootstrap dark/light modes
export interface ThemeConfig {
  defaultTheme: 'light' | 'dark'
  enableThemeToggle: boolean
  persistTheme: boolean // Save theme preference to localStorage
  themes: {
    light: {
      name: 'light'
      bootstrapClass: ''
      cssVariables: Record<string, string>
    }
    dark: {
      name: 'dark'
      bootstrapClass: 'dark'
      cssVariables: Record<string, string>
    }
  }
}

// Developer configuration - Change these settings as needed
export const themeConfig: ThemeConfig = {
  // Set default theme for the application
  defaultTheme: 'light', // Change to 'dark' for default dark mode

  // Enable/disable theme toggle functionality
  enableThemeToggle: true, // Set to false to disable theme switching

  // Persist theme choice in localStorage
  persistTheme: true, // Set to false to not save theme preference

  themes: {
    light: {
      name: 'light',
      bootstrapClass: '',
      cssVariables: {
        '--bs-body-bg': '#ffffff',
        '--bs-body-color': '#212529',
        '--bs-primary': '#0d6efd',
        '--bs-secondary': '#6c757d',
        '--bs-success': '#198754',
        '--bs-info': '#0dcaf0',
        '--bs-warning': '#ffc107',
        '--bs-danger': '#dc3545',
        '--bs-light': '#f8f9fa',
        '--bs-dark': '#212529'
      }
    },
    dark: {
      name: 'dark',
      bootstrapClass: 'dark',
      cssVariables: {
        '--bs-body-bg': '#212529',
        '--bs-body-color': '#ffffff',
        '--bs-primary': '#0d6efd',
        '--bs-secondary': '#6c757d',
        '--bs-success': '#198754',
        '--bs-info': '#0dcaf0',
        '--bs-warning': '#ffc107',
        '--bs-danger': '#dc3545',
        '--bs-light': '#343a40',
        '--bs-dark': '#f8f9fa'
      }
    }
  }
}

// Theme utility functions
export const getInitialTheme = (): 'light' | 'dark' => {
  if (!themeConfig.persistTheme) {
    return themeConfig.defaultTheme
  }

  // Check localStorage for saved theme
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('app-theme') as 'light' | 'dark' | null
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      return savedTheme
    }
  }

  return themeConfig.defaultTheme
}

export const saveTheme = (theme: 'light' | 'dark'): void => {
  if (themeConfig.persistTheme && typeof window !== 'undefined') {
    localStorage.setItem('app-theme', theme)
  }
}

export const applyTheme = (theme: 'light' | 'dark'): void => {
  if (typeof window === 'undefined') return

  const themeData = themeConfig.themes[theme]
  const html = document.documentElement

  // Apply Bootstrap theme class to html element
  html.classList.remove('dark', 'light')
  if (themeData.bootstrapClass) {
    html.classList.add(themeData.bootstrapClass)
  }

  // Apply CSS custom properties
  Object.entries(themeData.cssVariables).forEach(([property, value]) => {
    html.style.setProperty(property, value)
  })

  // Set data attribute for CSS targeting
  html.setAttribute('data-bs-theme', theme)
}