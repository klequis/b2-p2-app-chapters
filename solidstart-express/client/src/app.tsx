import { Router } from '@solidjs/router'
import { FileRoutes } from '@solidjs/start/router'
import { RootLayout } from './components/root-layout'
import { Link, MetaProvider, Title } from '@solidjs/meta'
import { ThemeProvider } from './contexts/theme-context'

import './app.css'
import './styles/themes.css'
import './styles/custom.css'
import './styles/components.css'
import './styles/icons.css'
//! --- DEV ONLY ---
// import './dev.css'

export default function App() {
  return (
    <MetaProvider>
      <Title>simple-intro</Title>
      <ThemeProvider>
        <Router root={RootLayout}>
          <FileRoutes />
        </Router>
      </ThemeProvider>
    </MetaProvider>
  )
}
