import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

export default function Home() {
  return (
    <Component>
      <Filename text="(home).tsx" small />
      <h1>Home</h1>
    </Component>
  )
}
