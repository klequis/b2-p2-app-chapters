import { throwActonTryCatchReturn } from '~/client-api/handle-error'
import { Alert } from "~/components/alert";
import { Component } from "~/components/component";
import { Filename } from "~/components/filename";

//* Result
//* Error in terminal
//* No response in browser

export default function ActionTryThrowCatchReturn() {
  return (
    <Component>
      <Filename text="errors/action-try-throw-catch-return.tsx" small />
      <h1>action&gt;try&gt;throw&gt;catch&gt;return</h1>
      <form class="bg-red" action={throwActonTryCatchReturn} method={'post'}>
        <label for="name">Name:</label>
        <input type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        <button type="submit" class="btn btn-primary">Add User (Try-Catch-Return)</button>
      </form>
    </Component>
  )
}
