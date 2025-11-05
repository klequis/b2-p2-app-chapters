import { addUserNoRedirect } from "~/client-api/query-action"
import { Component } from "~/components/component"
import { Filename } from "~/components/filename"
import { clientOnly } from '@solidjs/start'
import Button from '../../components/button'
import Label from '../../components/label'




export default function WithJs() {
  let formRef!: HTMLFormElement
  return (
    <Component>
      <Filename text="actions/with-js.tsx" small />
      <h1>With .js files</h1>
      <form
        action={addUserNoRedirect}
        method="post"
        class="result-form"
        onSubmit={(e) => {
          // Let SolidJS handle the action - don't prevent unless validation fails
          // For now, just allow the action to proceed
        }}
      >
        <div class="form-group">
          <Label for="name" text="Name" />
          <input
            type="text"
            id="name"
            name="name"
            class="form-input"
          />
        </div>
        <div class="form-group">
          <Label for="age" text="Age" />
          <input
            type="number"
            id="age"
            name="age"
            class="form-input"
          />
        </div>
        <Button type="submit" variant="primary">Submit Form</Button>
      </form>
    </Component>
  )
}
