import { throwActon } from "~/client-api/handle-error";
import { Alert } from "~/components/alert";
import { useSubmission } from '@solidjs/router'
import { createEffect } from 'solid-js'
import { actionThrow } from '~/client-api/query-action'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'


//* Result
//* Action fails silently terminal and browser

export default function ActionThrow() {
  return (
    <Component>
      <Filename text="errors/action-throw.tsx" small />
      <h1>action&gt;throw</h1>
      <form class="bg-red" action={throwActon} method={'post'}>
        <label for="name">Name:</label>
        <input type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        <Button type="submit" variant="primary">Add User</Button>
      </form>
    </Component>
  )
}
