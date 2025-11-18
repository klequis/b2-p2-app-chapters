import { ErrorBoundary, Suspense } from 'solid-js'
import type { RouteSectionProps, A } from '@solidjs/router'
import { Component } from './component/component'
import { Nav } from '~/components/nav/nav'
// import NavDev from '~/components/nav/nav-dev'

export function RootLayout(props: RouteSectionProps) {
  return (
    // <div class="max-w-5xl mx-auto px-4">
    <div class="root-layout">
      {/* <div class="fixed top-0 left-0 right-0 z-50 px-3 py-1 text-center text-sm font-bold bg-orange-500 sm:bg-red-500 md:bg-green-500 lg:bg-blue-500 xl:bg-purple-500 2xl:bg-pink-500 text-white">
        <span class="sm:hidden">xs</span>
        <span class="hidden sm:block md:hidden">sm</span>
        <span class="hidden md:block lg:hidden">md</span>
        <span class="hidden lg:block xl:hidden">lg</span>
        <span class="hidden xl:block 2xl:hidden">xl</span>
        <span class="hidden 2xl:block">2xl</span>
      </div> */}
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
