import { addUserNoRedirect } from '~/client-api/query-action'
import { useSubmission } from '@solidjs/router'
import { addItem } from '~/client-api/expressData'
import { createEffect, createSignal, Match, onMount, Switch } from 'solid-js'
import { log } from '~/utils'

export default function InputResult() {
  const sub = useSubmission(addUserNoRedirect)
  // let inputRef!: HTMLInputElement;
  const [inputData, setInputData] = createSignal()
  createEffect(() => {
    let data:object[] = []
    if (sub.input) {
      console.log('sub.input[0]:', sub.input[0])
      const name = sub.input[0].get('name')
      const age = sub.input[0].get('age')
      console.log({name, age})
      sub.input[0].forEach((value, key) => {
        // console.log(`${key}: ${value}`)
        data.push({ key, value })
      })
      setInputData(data)
    }
  })
  return (
    <div>
      <h2>Input Result</h2>
      <form action={addUserNoRedirect} method="post">
        <div>
          <label for="name">Name</label>
          <input type="text" id="name" name="name" value="Ian" />
        </div>
        <div>
          <label for="age">Age</label>
          <input type="number" id="age" name="age" value="32" />
        </div>
        <button class="submit">Submit Form</button>
      </form>
      <div>
        <h3>Submission Input Data</h3>
        <pre>{JSON.stringify(inputData(), null, 2)}</pre>
      </div>
      <div>
        <h3>Submission Result Data</h3>
        <pre>{JSON.stringify(sub.result, null, 2)}</pre>
      </div>
      {/*<pre>{JSON.stringify(sub.input, null, 2)}</pre> */}
    </div>
  )
}
