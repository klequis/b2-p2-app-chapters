import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import { PageTitle } from '~/components/page-title'

export default function Home() {
  return (
    <Component>
      <Filename text="(home).tsx" small />
      <PageTitle text="Home" />
    </Component>
  )
}
