import { Router } from '@solidjs/router'
import { FileRoutes } from '@solidjs/start/router'
import { RootLayout } from './components/root-layout'
import { Link, MetaProvider, Title } from '@solidjs/meta'

import './app.css'

export default function App() {
  return (
    <MetaProvider>
      <Title>simple-intro</Title>
      <Router root={RootLayout}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  )
}
