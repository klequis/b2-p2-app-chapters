import { A } from '@solidjs/router'
import styles from './nav.module.css'
import { Component } from './component'

export function Nav() {
  return (
    <Component>
      <nav class={styles.navContainer}>
        {/* Home & About */}
        <div>
          <A href="/" class={styles.navBtnPrimary}>Home</A>
          <A href="/about" class={styles.navBtnPrimary}>About</A>
        </div>

        {/* Users */}
        <div>
          <h6>/users:</h6>
          <A href="/users" class={styles.navBtnPrimary}>Users</A>
          <A href="/users/add" class={styles.navBtnPrimary}>Add User</A>
          <A href="/users/use-submission-demo" class={styles.navBtnPrimary}>Users Submission Demo</A>
        </div>

        {/* Cars */}
        <div>
          <h6>/cars:</h6>
          <A href="/cars" class={styles.navBtnPrimary}>Cars</A>
        </div>

        {/* Actions */}
        <div>
          <h6>/actions:</h6>
          <A href="/actions/with-js" class={styles.navBtnPrimary}>With JS</A>
          <A href="/actions/no-js" class={styles.navBtnPrimary}>No JS</A>
          <A href="/actions/dot-with" class={styles.navBtnPrimary}>Dot With</A>
        </div>

        {/* Submissions */}
        <div>
          <h6>/submissions:</h6>
          <A href="/submissions/subs" class={styles.navBtnPrimary}>Submissions</A>
          <A href="/submissions/sub-input" class={styles.navBtnPrimary}>Submission Input</A>
          <A href="/submissions/sub-result" class={styles.navBtnPrimary}>Submission Result</A>
          <A href="/submissions/sub-error" class={styles.navBtnPrimary}>Submission Error</A>
          <A href="/submissions/sub-url" class={styles.navBtnPrimary}>Submission URL</A>
          <A href="/submissions/sub-pending" class={styles.navBtnPrimary}>Submission Pending</A>
        </div>

        {/* Errors */}
        <div>
          <h6>/errors:</h6>
          <A href="/errors/action-throw" class={styles.navBtnDanger}>Action Throw</A>
          <A href="/errors/action-try-throw-catch-rethrow" class={styles.navBtnDanger}>Action Try Throw Catch Rethrow</A>
          <A href="/errors/action-try-throw-catch-return" class={styles.navBtnDanger}>Action Try Throw Catch Return</A>
          <A href="/errors/query-throw" class={styles.navBtnDanger}>Query Throw</A>
          <A href="/errors/query-try-throw-catch-rethrow" class={styles.navBtnDanger}>Query Try Throw Catch Rethrow</A>
          <A href="/errors/query-try-throw-catch-return" class={styles.navBtnDanger}>Query Try Throw Catch Return</A>
        </div>
      </nav>
    </Component>
  )
}
