import { Router } from '@solidjs/router'
import { FileRoutes } from '@solidjs/start/router'
import { RootLayout } from './components/RootLayout'
import { Link, MetaProvider, Title } from '@solidjs/meta'
import { onCleanup, onMount } from 'solid-js'
import './app.css'
//! --- DEV ONLY ---
import './dev.css'

// const log = console.log

// onMount(() => {
//   log('blue', 'APP MOUNTING')
// })

// onCleanup(() => {
//   log('blue', 'APP UNMOUNTING')
// })

export default function App() {
  return (
    <MetaProvider>
      <Title>simple-intro</Title>
      <Link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
        integrity="sha384-1BmE4kWBq78iYhFldvKuhfTAU6auU8tT94WrHftjDbrCEXSU1oBoqyl2QvZ6jIW3"
        crossorigin="anonymous"
      />
      <Router root={RootLayout}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  )
}
