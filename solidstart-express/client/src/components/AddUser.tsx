// import { addUser } from '~/lib/api'
import { addUser } from "~/client-api/query-action"

export function AddUser() {
  return (
    <>
      <form class="bg-red" action={addUser} method={'post'}>
        <label for="name">Name:</label>
        <input type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        <button type="submit">Add User</button>
      </form>
    </>
  )
}
