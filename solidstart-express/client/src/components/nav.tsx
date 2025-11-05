import { A } from '@solidjs/router'
import { Component } from './component'

export function Nav() {
  return (
    <Component filename="components/nav.tsx">
      <nav>
        {/* Home & About */}
        <div>
          <A href="/">Home</A>
          <A href="/about">About</A>
        </div>

        {/* Users */}
        <div>
          <h6>/users:</h6>
          <A href="/users">Users</A>
          <A href="/users/add">Add User</A>
          <A href="/users/use-submission-demo">Users Submission Demo</A>
        </div>

        {/* Cars */}
        <div>
          <h6>/cars:</h6>
          <A href="/cars">Cars</A>
        </div>

        {/* Actions */}
        <div>
          <h6>/actions:</h6>
          <A href="/actions/with-js">With JS</A>
          <A href="/actions/no-js">No JS</A>
          <A href="/actions/dot-with">Dot With</A>
        </div>

        {/* Submissions */}
        <div>
          <h6>/submissions:</h6>
          <A href="/submissions/subs">Submissions</A>
          <A href="/submissions/sub-input">Submission Input</A>
          <A href="/submissions/sub-result">Submission Result</A>
          <A href="/submissions/sub-error">Submission Error</A>
          <A href="/submissions/sub-url">Submission URL</A>
          <A href="/submissions/sub-pending">Submission Pending</A>
        </div>

        {/* Errors */}
        <div>
          <h6>/errors:</h6>
          <A href="/errors/action-throw">Action Throw</A>
          <A href="/errors/action-try-throw-catch-rethrow">Action Try Throw Catch Rethrow</A>
          <A href="/errors/action-try-throw-catch-return">Action Try Throw Catch Return</A>
          <A href="/errors/query-throw">Query Throw</A>
          <A href="/errors/query-try-throw-catch-rethrow">Query Try Throw Catch Rethrow</A>
          <A href="/errors/query-try-throw-catch-return">Query Try Throw Catch Return</A>
        </div>
      </nav>
    </Component>
  )
}
