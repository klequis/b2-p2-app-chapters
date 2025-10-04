import { Suspense } from "solid-js";
import { Nav } from "./nav";
import type { RouteSectionProps } from "@solidjs/router";

export function RootLayout(props: RouteSectionProps) {
  return (
      <main class="component root-layout">
        <div class="filename-lg">root-layout.jsx</div>
        <Nav />
        <Suspense>{props.children}</Suspense>
      </main>
  );
}
