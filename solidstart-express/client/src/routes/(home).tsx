import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import { PageTitle } from '~/components/page-title'

export default function Home() {
  return (
    <Component filename="(home).tsx">
      <Filename text="(home).tsx"/>
      <PageTitle text="Home" />
    </Component>
  )
}
