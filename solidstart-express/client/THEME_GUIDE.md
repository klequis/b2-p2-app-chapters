# Bootstrap Dark/Light Theme Implementation

## Overview
The application now supports Bootstrap dark and light themes with full developer control through configuration files.

## Developer Configuration

### 1. Theme Settings (`src/config/theme.ts`)

```typescript
export const themeConfig: ThemeConfig = {
  // Set default theme for the application
  defaultTheme: 'light', // Change to 'dark' for default dark mode

  // Enable/disable theme toggle functionality
  enableThemeToggle: true, // Set to false to disable theme switching

  // Persist theme choice in localStorage
  persistTheme: true, // Set to false to not save theme preference

  // Customize theme colors and variables (optional)
  themes: {
    light: { /* light theme config */ },
    dark: { /* dark theme config */ }
  }
}
```

### 2. Quick Configuration Changes

**Force Dark Mode Only:**
```typescript
defaultTheme: 'dark',
enableThemeToggle: false,
```

**Force Light Mode Only:**
```typescript
defaultTheme: 'light',
enableThemeToggle: false,
```

**Enable Theme Toggle:**
```typescript
enableThemeToggle: true,
```

## Usage in Components

### 1. Using the Theme Hook
```tsx
import { useTheme } from '~/contexts/ThemeContext'

export function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme()
  
  return (
    <div>
      <p>Current theme: {theme()}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}
```

### 2. Theme-Aware CSS Classes
```tsx
// Use Bootstrap theme-aware classes
<div class="bg-body text-body">Content adapts to theme</div>

// Use custom theme-aware classes
<div class="theme-aware-card">Theme-aware card</div>
```

### 3. Adding Theme Toggle to Any Component
```tsx
import { ThemeToggle } from '~/contexts/ThemeContext'

export function Navigation() {
  return (
    <nav>
      <div class="nav-items">
        {/* Your nav items */}
        <ThemeToggle />
      </div>
    </nav>
  )
}
```

## CSS Variables Available

The theme system provides these CSS variables:

```css
:root {
  --app-bg-primary: /* Main background color */
  --app-text-primary: /* Main text color */
  --app-bg-secondary: /* Secondary background color */
  --app-text-secondary: /* Secondary text color */
  --app-border-color: /* Border color */
}
```

## Bootstrap Classes That Work with Themes

These Bootstrap classes automatically adapt to the current theme:

- `bg-body`, `text-body` - Body background and text
- `bg-primary`, `text-primary` - Primary colors
- `bg-secondary`, `text-secondary` - Secondary colors
- `bg-light`, `bg-dark` - Light/dark backgrounds (swap in dark mode)
- `text-muted` - Muted text color
- `border` - Border color

## Files Structure

```
src/
├── config/
│   └── theme.ts              # Theme configuration
├── contexts/
│   └── ThemeContext.tsx      # Theme context and provider
├── styles/
│   └── themes.css            # Theme-aware CSS styles
└── app.tsx                   # Theme provider integration
```

## Implementation Details

1. **Theme Provider** wraps the entire application in `app.tsx`
2. **Theme Context** provides theme state and controls to all components
3. **CSS Variables** ensure consistent theming across all styles
4. **Bootstrap Integration** uses `data-bs-theme` attribute for native Bootstrap dark mode
5. **Local Storage** persists user's theme preference (if enabled)

## Customization

### Adding New Themes
1. Add theme to `themeConfig.themes` in `src/config/theme.ts`
2. Add CSS rules for the new theme in `src/styles/themes.css`
3. Update the Theme type to include the new theme name

### Custom Component Theming
```css
/* In your component CSS */
.my-component {
  background-color: var(--app-bg-secondary);
  color: var(--app-text-primary);
  border: 1px solid var(--app-border-color);
}

/* Dark theme specific styles */
[data-bs-theme="dark"] .my-component {
  /* Dark theme overrides if needed */
}
```

## Developer Notes

- The theme system is fully configurable through `src/config/theme.ts`
- All existing Bootstrap components will automatically work with dark mode
- Custom components should use the provided CSS variables for theme consistency
- The theme toggle button will only appear if `enableThemeToggle` is true
- Theme preferences are saved in localStorage by default (configurable)