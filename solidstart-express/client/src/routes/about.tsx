import { Title } from '@solidjs/meta'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

export default function About() {
  return (
    <Component>
      <Filename text="about.tsx" small />
      <Title>About</Title>
      <h1>About</h1>
    </Component>
  )
}
