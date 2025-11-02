import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { addItem } from '~/client-api/expressData'
import { createEffect, createSignal, Match, onMount, Switch } from 'solid-js'
import { log } from '~/utils'
import './result.css'

export default function InputResult() {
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
      //! maybe
      //   setInputData(data)
    }
  })
  return (
    <div class="result-container">
      <h2 class="result-title">Input Result</h2>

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
        <button class="submit-button">Submit Form</button>
      </form>

      <div id="sub-input" class="data-section">
        <h3 class="section-heading">console.log(sub.input)</h3>
        <pre class="code-output">
          {sub.input
            ? `[${sub.input.map((item) => item.constructor.name).join(', ')}]`
            : 'undefined'}
        </pre>

        <h3 class="section-heading">console.log(sub.input.length)</h3>
        <pre class="code-output">
          {sub.input
            ? `${sub.input.length}`
            : 'undefined'}
        </pre>

        <h3 class="section-heading">console.log(sub.input[0])</h3>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${sub.input[0].constructor.name} {size: ${
                Array.from(sub.input[0]).length
              }}`
            : 'undefined'}
        </pre>

        <h3 class="section-heading">console.log((sub.input[0] as any).size)</h3>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${(sub.input[0] as any).size || 'undefined'}`
            : 'undefined'}
        </pre>

        <h3 class="section-heading">console.log(sub.input[0].get('name'))</h3>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${sub.input[0].get('name') || 'null'}`
            : 'undefined'}
        </pre>

        <h3 class="section-heading">console.log(sub.input[0].get('age'))</h3>
        <pre class="code-output">
          {sub.input && sub.input[0]
            ? `${sub.input[0].get('age') || 'null'}`
            : 'undefined'}
        </pre>

        <h3 class="section-heading">console.log(data)</h3>
        <pre class="code-output">
          {inputData()
            ? `${JSON.stringify(inputData(), null, 2)}`
            : '[]'}
        </pre>
      </div>
      {/* <div>
        <p><strong>Submission Input Data</strong></p>
        <pre>{JSON.stringify(inputData(), null, 2) || 'undefined'}</pre>
      </div> */}
      {/* <div>
        <p><strong>Submission Result Data</strong></p>
        <pre>{JSON.stringify(sub.result, null, 2) || 'undefined'}</pre>
      </div> */}
      {/*<pre>{JSON.stringify(sub.input, null, 2)}</pre> */}
    </div>
  )
}
