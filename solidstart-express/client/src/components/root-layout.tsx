import { ErrorBoundary, Suspense } from 'solid-js'
import { Nav } from './nav'
import type { RouteSectionProps } from '@solidjs/router'
import { Component } from './component'


export function RootLayout(props: RouteSectionProps) {
  return (
    <Component filename="components/root-layout.tsx">
      
      <Nav />
      <Suspense>
        {/*//TODO: re-enable ErrorBoundary */}
        {/* <ErrorBoundary fallback={<div>ErrorBoundary in RootLayout</div>}> */}
          {props.children}
        {/* </ErrorBoundary> */}
      </Suspense>
    </Component>
  )
}
