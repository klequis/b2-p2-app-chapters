import { For } from 'solid-js'
import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmissions } from '@solidjs/router'
import './submissions.css'

//! This code may not be correct. Review before using.

export default function Submissions() {
  // const subs = useSubmissions(addUserNoRedirect)
  return (
    <h1>subs</h1>
    //! fix this code
    // <div>
    //   <ul>
    //     <For each={Array.from(subs.entries())}>
    //       {(item) => <li>{JSON.stringify(item)}</li>}
    //     </For>
    //   </ul>
    // </div>
  )
}
