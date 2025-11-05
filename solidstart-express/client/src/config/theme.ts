// Single theme configuration using SolidJS docs colors
export interface ThemeConfig {
  name: 'solid'
  cssVariables: Record<string, string>
}

// Single theme configuration using SolidJS docs colors
export interface ThemeConfig {
  name: 'solid'
  cssVariables: Record<string, string>
}

// Single SolidJS theme configuration
export const themeConfig: ThemeConfig = {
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

// Apply the single solid theme to the page
export const applyTheme = (): void => {
  if (typeof window === 'undefined') return

  const html = document.documentElement

  // Apply solid theme data attribute
  html.setAttribute('data-theme', 'solid')
  
  // Remove any old Bootstrap theme attributes
  html.removeAttribute('data-bs-theme')

  // Apply our custom CSS variables
  Object.entries(themeConfig.cssVariables).forEach(([property, value]) => {
    html.style.setProperty(property, value)
  })
}

// Initialize theme (no longer needed for theme switching, but kept for compatibility)
export const initializeTheme = (): void => {
  applyTheme()
}