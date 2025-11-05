import { ErrorBoundary, Suspense } from 'solid-js'
import { Nav } from './nav'
import type { RouteSectionProps } from '@solidjs/router'
import { Component } from './component'
import { Filename } from './filename'

export function RootLayout(props: RouteSectionProps) {
  return (
    <Component filename="components/root-layout.tsx">
      <div>
        <Filename text="root-layout.jsx" />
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
