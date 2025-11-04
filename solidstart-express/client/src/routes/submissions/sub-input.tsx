import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { addItem } from '~/client-api/express-data'
import { createEffect, createSignal, Match, onMount, Switch } from 'solid-js'
import { log } from '~/utils'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import './submissions.css'

export default function SubInput() {
  const sub = useSubmission(addUserNoRedirect)
  // let inputRef!: HTMLInputElement;
  const [inputData, setInputData] = createSignal()
  createEffect(() => {
    //* sub.input
    if (sub.input) {
      let data: object[] = []
      //* sub.input
      console.log('sub.input:', sub.input)
      //* sub.input.length
      console.log('sub.input.length:', sub.input.length)
      //* sub.input[0]
      console.log('sub.input[0]:', sub.input[0])
      //* sub.input[0].size
      console.log('sub.input[0].size:', (sub.input[0] as any).size)
      //* sub.input[0].get('name')
      console.log("sub.input[0].get('name'):", sub.input[0].get('name'))
      //* sub.input[0].get('age')
      console.log("sub.input[0].get('age'):", sub.input[0].get('age'))
      //* sub.input[0].forEach
      sub.input[0].forEach((value, key) => {
        data.push({ key, value })
      })
      //* used in formDataToObject()
      console.log('data:', data)
    }
  })
  return (
    <Component>
      <Filename text="submissions/sub-input.tsx" small />
      <div class="result-container">
      <h2 class="result-title">sub.input</h2>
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

      <div id="sub-input" class="data-section debug-section">
        <h4 class="console-log-heading">console.log(sub.input)</h4>

        <pre class="code-output">
          {sub.input
            ? `[${sub.input.map((item) => item.constructor.name).join(', ')}]`
            : 'undefined'}
        </pre>

        <h4 class="console-log-heading">console.log(sub.input.length)</h4>
        <pre class="code-output">
          {sub.input ? `${sub.input.length}` : 'undefined'}
        </pre>

        <h4 class="console-log-heading">console.log(sub.input[0])</h4>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${sub.input[0].constructor.name} {size: ${
                Array.from(sub.input[0]).length
              }}`
            : 'undefined'}
        </pre>

        <h4 class="console-log-heading">console.log((sub.input[0] as any).size)</h4>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${(sub.input[0] as any).size || 'undefined'}`
            : 'undefined'}
        </pre>

        <h4 class="console-log-heading">console.log(sub.input[0].get('name'))</h4>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${sub.input[0].get('name') || 'null'}`
            : 'undefined'}
        </pre>

        <h4 class="console-log-heading">console.log(sub.input[0].get('age'))</h4>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${sub.input[0].get('age') || 'null'}`
            : 'undefined'}
        </pre>

        <h4 class="console-log-heading">console.log(data)</h4>
        <pre class="code-output">
          {inputData() ? `${JSON.stringify(inputData(), null, 2)}` : '[]'}
        </pre>
        {/*         */}
      </div>
    </div>
    </Component>
  )
}
