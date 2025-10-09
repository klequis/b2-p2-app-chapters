import { addUser } from "~/lib/api";

let nameInput: HTMLInputElement | undefined;

export default function NoSubmit() {
  return (
    <form class="bg-red" action={addUser} method={"post"}>
      <label for="name">Name:</label>
      <input ref={nameInput} type="text" name="name" id="name" required />

      <label for="isadmin">Is admin</label>
      <input type="checkbox" name="isadmin" id="isadmin" value="true" />
      <button type="submit">Submit</button>
    </form>
  );
}
