import { throwActon } from "~/client-api/handle-error";

function Alert() {
  return (
    <div class="alert alert-info" role="alert">
      This is an info alert—check it out!
    </div>
  )
}

//* Result
//* Action fails silently terminal and browser

export default function ActionThrow() {
  return (
    <>
      <h1>action&gt;throw</h1>
      <form class="bg-red" action={throwActon} method={'post'}>
        <label for="name">Name:</label>
        <input type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        <button type="submit">Add User</button>
      </form>
    </>
  )
}
