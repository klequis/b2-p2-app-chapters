import { ErrorBoundary, Suspense } from 'solid-js'
import { Nav } from './nav'
import { ThemeSelector } from '../contexts/theme-context'
import type { RouteSectionProps } from '@solidjs/router'
import { Component } from './component'
import { Filename } from './filename'

export function RootLayout(props: RouteSectionProps) {
  return (
    <Component>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <Filename text="root-layout.jsx" />
        <ThemeSelector />
      </div>
      <Nav />
      <Suspense>
        {/* <ErrorBoundary fallback={<div>ErrorBoundary in RootLayout</div>}> */}
          {props.children}
        {/* </ErrorBoundary> */}
      </Suspense>
    </Component>
  )
}
