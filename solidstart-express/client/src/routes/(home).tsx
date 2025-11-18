import { Component } from '~/components/component/component'

import { PageTitle } from '~/components/page-title'

export default function Home() {
  return (
    <Component filename="(home).tsx" isRouteRoot={true} title="Home">
      <PageTitle text="Home" />
    </Component>
  )
}
