import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { createEffect, createSignal, Match, onMount, Switch } from 'solid-js'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'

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
    <Component filename="submissions/sub-url.tsx">
      <Filename text="submissions/sub-url.tsx"/>
      <div class="result-container">
      <h2 class="result-title">sub.url</h2>
      
      <div class="row justify-content-center mb-4">
        <div class="col-12 col-md-8 col-lg-6">
          <div class="card shadow-sm border-secondary">
            <div class="card-body">
              <FormTitle text="URL Submission Test" />
              <form action={addUserNoRedirect} method="post" class="needs-validation" novalidate>
                {/* Name Field */}
                <div class="mb-4">
                  <Label for="name" text="Name" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value="Ian"
                    class="form-control"
                    placeholder="Enter name (test URL tracking)"
                    required
                  />
                </div>

                {/* Age Field */}
                <div class="mb-4">
                  <Label for="age" text="Age" />
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value="32"
                    class="form-control"
                    placeholder="Enter age (monitor URL changes)"
                    min="1"
                    max="120"
                    required
                  />
                </div>

                {/* Submit Button */}
                <div class="d-flex justify-content-center pt-3 border-top">
                  <Button variant="secondary">
                    <span class="icon icon-link icon-me-2"></span>
                    Submit Form
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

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