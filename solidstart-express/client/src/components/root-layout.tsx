import { ErrorBoundary, Suspense } from 'solid-js'
import { Nav } from './nav/nav'
import type { RouteSectionProps } from '@solidjs/router'
import { Component } from './component/component'
import NavDev from '~/routes/ui/nav-dev'


export function RootLayout(props: RouteSectionProps) {
  return (
    // <div class="max-w-5xl mx-auto px-4">
    <div class="root-layout">
      <Component filename="components/root-layout.tsx" collapsible={false} isRouteRoot={true}>
        {/* <Nav /> */}
        <NavDev />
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
