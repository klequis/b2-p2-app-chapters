import { Title } from '@solidjs/meta'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import { PageTitle } from '~/components/page-title'

export default function About() {
  return (
    <Component filename="about.tsx">
      <Filename text="about.tsx"/>
      <Title>About</Title>
      <PageTitle text="About" />
    </Component>
  )
}
