// Theme configuration without Bootstrap dependency
export interface ThemeConfig {
  defaultTheme: 'light' | 'dark' | 'pastel' | 'solid'
  enableThemeToggle: boolean
  persistTheme: boolean // Save theme preference to localStorage
  themes: {
    light: {
      name: 'light'
      cssVariables: Record<string, string>
    }
    dark: {
      name: 'dark'
      cssVariables: Record<string, string>
    }
    pastel: {
      name: 'pastel'
      cssVariables: Record<string, string>
    }
    solid: {
      name: 'solid'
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
      cssVariables: {
        '--bg-primary': '#ffffff',
        '--bg-secondary': '#f8f9fa',
        '--text-primary': '#212529',
        '--text-secondary': '#6c757d',
        '--text-muted': '#868e96',
        '--border-color': '#dee2e6',
        '--link-color': '#0d6efd',
        '--link-hover-color': '#0a58ca',
        '--success-color': '#198754',
        '--warning-color': '#ffc107',
        '--danger-color': '#dc3545',
        '--info-color': '#0dcaf0',
        '--primary-color': '#0d6efd'
      }
    },
    dark: {
      name: 'dark',
      cssVariables: {
        '--bg-primary': '#212529',
        '--bg-secondary': '#2c3135',
        '--text-primary': '#ffffff',
        '--text-secondary': '#adb5bd',
        '--text-muted': '#868e96',
        '--border-color': '#495057',
        '--link-color': '#6ea8fe',
        '--link-hover-color': '#9ec5fe',
        '--success-color': '#75b798',
        '--warning-color': '#ffda6a',
        '--danger-color': '#ea868f',
        '--info-color': '#6edff6',
        '--primary-color': '#6ea8fe'
      }
    },
    pastel: {
      name: 'pastel',
      cssVariables: {
        '--bg-primary': '#fef7f0',
        '--bg-secondary': '#f5f0ff',
        '--text-primary': '#5d4e75',
        '--text-secondary': '#8b7ca3',
        '--text-muted': '#a69bb5',
        '--border-color': '#e0d9ff',
        '--link-color': '#7c3aed',
        '--link-hover-color': '#5b21b6',
        '--success-color': '#10b981',
        '--warning-color': '#f59e0b',
        '--danger-color': '#ef4444',
        '--info-color': '#06b6d4',
        '--primary-color': '#8b5cf6'
      }
    },
    solid: {
      name: 'solid',
      cssVariables: {
        // Main backgrounds (from SolidJS docs layout)
        '--bg-primary': '#f8fafc',      // slate-50 - main page background
        '--bg-secondary': '#f1f5f9',    // slate-100 - cards, sidebar
        '--bg-card': '#ffffff',         // white - content cards
        '--bg-hover': '#e2e8f0',        // slate-200 - hover states
        
        // Text colors (from SolidJS docs typography)
        '--text-primary': '#0f172a',    // slate-900 - main text, headings
        '--text-secondary': '#475569',  // slate-600 - secondary text, labels
        '--text-muted': '#64748b',      // slate-500 - disabled text, captions
        
        // Border and structural colors
        '--border-color': '#e2e8f0',    // slate-200 - borders, dividers
        '--border-light': '#f1f5f9',    // slate-100 - subtle borders
        
        // Brand and interactive colors (SolidJS brand blues)
        '--link-color': '#76b3e1',      // SolidJS primary blue
        '--link-hover-color': '#518ac8', // SolidJS blue variant
        '--primary-color': '#76b3e1',   // SolidJS brand primary
        '--primary-dark': '#4377bb',    // SolidJS brand dark
        
        // Semantic colors (matching SolidJS docs callouts)
        '--success-color': '#10b981',   // emerald-500 - note callouts
        '--warning-color': '#f59e0b',   // amber-500 - caution callouts  
        '--danger-color': '#ef4444',    // red-500 - danger callouts
        '--info-color': '#3b82f6',      // blue-500 - info callouts
        '--tip-color': '#8b5cf6',       // violet-500 - tip callouts
        
        // Code and syntax colors
        '--code-bg': '#f1f5f9',         // slate-100 - inline code background
        '--code-border': '#e2e8f0',     // slate-200 - code block borders
        
        // Additional SolidJS specific colors
        '--hero-bg': '#e0f2fe',         // sky-100 - hero section background
        '--accent-blue': '#0ea5e9',     // sky-500 - accents and highlights
        '--brand-light': '#dcf2fd'      // very light blue from logo
      }
    }
  }
}

// Theme utility functions
export const getInitialTheme = (): 'light' | 'dark' | 'pastel' | 'solid' => {
  if (!themeConfig.persistTheme) {
    return themeConfig.defaultTheme
  }

  // Check localStorage for saved theme
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('app-theme') as 'light' | 'dark' | 'pastel' | 'solid' | null
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'pastel' || savedTheme === 'solid')) {
      return savedTheme
    }
  }

  return themeConfig.defaultTheme
}

export const saveTheme = (theme: 'light' | 'dark' | 'pastel' | 'solid'): void => {
  if (themeConfig.persistTheme && typeof window !== 'undefined') {
    localStorage.setItem('app-theme', theme)
  }
}

export const applyTheme = (theme: 'light' | 'dark' | 'pastel' | 'solid'): void => {
  if (typeof window === 'undefined') return

  const html = document.documentElement

  // Apply custom theme data attribute (no more Bootstrap classes)
  html.setAttribute('data-theme', theme)
  
  // Remove the old Bootstrap attribute if it exists
  html.removeAttribute('data-bs-theme')

  // Debug: log the theme being applied
  console.log('Applying theme:', theme, 'data-theme attribute set to:', html.getAttribute('data-theme'))

  // Apply our custom CSS variables (for backward compatibility)
  const themeData = themeConfig.themes[theme]
  Object.entries(themeData.cssVariables).forEach(([property, value]) => {
    html.style.setProperty(property, value)
  })
}