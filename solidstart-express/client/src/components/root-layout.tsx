import { ErrorBoundary, Suspense } from 'solid-js'
import type { RouteSectionProps, A } from '@solidjs/router'
import { Component } from './component/component'
import { Nav } from '~/components/nav/nav'
import Breakpoint from './breakpoint'
// import NavDev from '~/components/nav/nav-dev'

export function RootLayout(props: RouteSectionProps) {
  return (
    // <div class="max-w-5xl mx-auto px-4">
    <div class="root-layout">
      <Breakpoint />
      <Component
        filename="components/root-layout.tsx"
        collapsible={false}
        isRouteRoot={false}
        title="Root Layout"
      >
        
        <Nav />
        {/* <NavDev /> */}
        <Suspense>
          {/*//TODO: re-enable ErrorBoundary */}
          {/* <ErrorBoundary fallback={<div>ErrorBoundary in RootLayout</div>}> */}
          {props.children}
          {/* </ErrorBoundary> */}
        </Suspense>
      </Component>
    </div>
  )
}
