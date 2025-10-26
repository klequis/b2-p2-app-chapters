import { throwActonTryCatchRethrow } from '~/client-api/handle-error'
import { Alert } from "~/components/Alert";

//* Result
//* Error in terminal
//* No response in browser
export default function ActionTryThrowCatchRethrow() {
  return (
    <>
      <h1>action&gt;try&gt;throw&gt;catch&gt;rethrow</h1>
      <form class="bg-red" action={throwActonTryCatchRethrow} method={'post'}>
        <label for="name">Name:</label>
        <input type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        <button type="submit">Add User (Try-Catch-Rethrow)</button>
      </form>
    </>
  )
}
