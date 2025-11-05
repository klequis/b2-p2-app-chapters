import { Router } from '@solidjs/router'
import { FileRoutes } from '@solidjs/start/router'
import { RootLayout } from './components/root-layout'
import { Link, MetaProvider, Title } from '@solidjs/meta'
import { ThemeProvider } from './contexts/theme-context'

import './app.css'
import './styles/themes.css'
//! --- DEV ONLY ---
// import './dev.css'

export default function App() {
  return (
    <MetaProvider>
      <Title>simple-intro</Title>
      <Link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
        rel="stylesheet"
        integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN"
        crossorigin="anonymous"
      />
      <Link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css"
        rel="stylesheet"
      />
      <ThemeProvider>
        <Router root={RootLayout}>
          <FileRoutes />
        </Router>
      </ThemeProvider>
    </MetaProvider>
  )
}
