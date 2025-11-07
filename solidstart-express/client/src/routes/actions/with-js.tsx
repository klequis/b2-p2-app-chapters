import { addUserNoRedirect } from "~/client-api/query-action"
import { Component } from "~/components/xcomponent"
import { Filename } from "~/components/filename"
import { PageTitle } from "~/components/page-title"
import { clientOnly } from '@solidjs/start'
import Button from '../../components/button'
import Label from '../../components/label'


export default function WithJs() {
  let formRef!: HTMLFormElement
  return (
    <Component filename="actions/with-js.tsx">
      <PageTitle text="With .js files" />
      <form
        ref={formRef}
        action={addUserNoRedirect}
        method="post"
        class="result-form"
        onSubmit={(e) => {
          // Wait a tick and then reset the form
          // Otherwise the form inputs are cleard too soon and
          // the action receives empty values
          setTimeout(() => {formRef.reset()}, 0)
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
