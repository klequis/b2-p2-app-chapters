import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect } from 'solid-js'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import './submissions.css'

export default function SubUrl() {
  const sub = useSubmission(addUserNoRedirect)
  
  createEffect(() => {
    //* sub.url
    if (sub.url) {
      console.log('sub.url (encoded):', sub.url)
      console.log('sub.url (decoded):', decodeURIComponent(sub.url))
    }
  })
  
  return (
    <Component>
      <Filename text="submissions/sub-url.tsx" small />
      <div class="result-container">
      <h2 class="result-title">sub.url</h2>
      
      <form action={addUserNoRedirect} method="post" class="result-form">
        <div class="form-group">
          <label for="name" class="form-label">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value="Ian"
            class="form-input"
          />
        </div>
        <div class="form-group">
          <label for="age" class="form-label">
            Age
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value="32"
            class="form-input"
          />
        </div>
        <Button variant="primary">Submit Form</Button>
      </form>

      <div id="sub-url" class="data-section debug-section">
        <h4 class="console-log-heading">console.log(sub.url) - encoded</h4>
        <pre class="code-output url-wrap">
          {sub.url ? `"${sub.url}"` : 'undefined'}
        </pre>
        
        <h4 class="console-log-heading">console.log(sub.url) - decoded</h4>
        <pre class="code-output url-wrap">
          {sub.url ? `"${decodeURIComponent(sub.url)}"` : 'undefined'}
        </pre>
      </div>
    </div>
    </Component>
  )
}