import { Title } from '@solidjs/meta'
import { HttpStatusCode } from '@solidjs/start'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'

export default function NotFound() {
  return (
    <Component>
      <Filename text="[...404].tsx" small />
      <Title>Not Found</Title>
      <HttpStatusCode code={404} />
      <h1>Page Not Found</h1>
      <p>
        Visit{' '}
        <a href="https://start.solidjs.com" target="_blank">
          start.solidjs.com
        </a>{' '}
        to learn how to build SolidStart apps.
      </p>
    </Component>
  )
}
