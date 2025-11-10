import { ErrorBoundary, Suspense } from 'solid-js'
import { Nav } from './nav'
import type { RouteSectionProps } from '@solidjs/router'
import { Component } from './component'


export function RootLayout(props: RouteSectionProps) {
  return (
    <Component filename="components/root-layout.tsx">
      <Nav />
      <div class="max-w-5xl mx-auto px-4">
        <Suspense>
          {/*//TODO: re-enable ErrorBoundary */}
          {/* <ErrorBoundary fallback={<div>ErrorBoundary in RootLayout</div>}> */}
            {props.children}
          {/* </ErrorBoundary> */}
        </Suspense>
      </div>
    </Component>
  )
}
