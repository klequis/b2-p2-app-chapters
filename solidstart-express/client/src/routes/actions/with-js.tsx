import { addUserNoRedirect } from "~/client-api/query-action"
import { Component } from "~/components/component"
import { Filename } from "~/components/filename"
import { PageTitle } from "~/components/page-title"
import { clientOnly } from '@solidjs/start'
import Button from '../../components/button'
import Label from '../../components/label'




export default function WithJs() {
  let formRef!: HTMLFormElement
  return (
    <Component filename="actions/with-js.tsx">
      <Filename text="actions/with-js.tsx"/>
      <PageTitle text="With .js files" />
      <form
        action={addUserNoRedirect}
        method="post"
        class="result-form"
        onSubmit={(e) => {
          // Let SolidJS handle the action - don't prevent unless validation fails
          // For now, just allow the action to proceed
        }}
      >
        <div class="mb-4">
          <Label for="name" text="Name" />
          <input
            type="text"
            id="name"
            name="name"
            class="form-input"
          />
        </div>
        <div class="mb-4">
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
