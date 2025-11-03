import { ErrorBoundary, Suspense } from 'solid-js'
import { Nav } from './nav'
import { ThemeToggle } from '../contexts/theme-context'
import type { RouteSectionProps } from '@solidjs/router'

export function RootLayout(props: RouteSectionProps) {
  return (
    <main id="root-layout" class="component root-layout">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div class="filename-lg">root-layout.jsx</div>
        <ThemeToggle />
      </div>
      <Nav />
      <Suspense>
        {/* <ErrorBoundary fallback={<div>ErrorBoundary in RootLayout</div>}> */}
          {props.children}
        {/* </ErrorBoundary> */}
      </Suspense>
    </main>
  )
}
