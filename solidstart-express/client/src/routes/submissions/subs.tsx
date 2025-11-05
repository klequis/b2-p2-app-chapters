import { For } from 'solid-js'
import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmissions } from '@solidjs/router'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import { PageTitle } from '~/components/page-title'
import './submissions.css'

//! This code may not be correct. Review before using.

export default function Submissions() {
  // const subs = useSubmissions(addUserNoRedirect)
  return (
    <Component>
      <Filename text="submissions/subs.tsx" small />
      <PageTitle text="subs" />
      {/* //! fix this code
      // <div>
      //   <ul>
      //     <For each={Array.from(subs.entries())}>
      //       {(item) => <li>{JSON.stringify(item)}</li>}
      //     </For>
      //   </ul>
      // </div> */}
    </Component>
  )
}
