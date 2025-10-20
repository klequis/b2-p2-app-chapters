import { deleteUser } from "~/lib/api"

export function DeleteUser(props: {id: number}) {
  return (
    <form action={deleteUser.with(props.id)} method="post">
      <button type="submit" class="btn btn-primary btn-sm">
        Delete
      </button>
    </form>
  )
}
