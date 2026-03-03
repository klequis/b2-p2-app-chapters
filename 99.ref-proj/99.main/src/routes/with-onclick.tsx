import { useAction } from "@solidjs/router";
import { addUserUseAction } from "~/lib/api";

export default function NoSubmit() {
  let nameInput: HTMLInputElement | undefined;
  const updateUser = useAction(addUserUseAction);
  const handleSubmitClick = async (e: MouseEvent) => {
    e.preventDefault();
    const value = nameInput?.value;
    const result = await updateUser(value);
  };

  return (
    <>
      <h1>
        <code>/with-onclick</code>
      </h1>
      <form class="bg-red" method={"post"}>
        <label for="name">Name:</label>
        <input ref={nameInput} type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />
        <button type="submit" onClick={(e) => handleSubmitClick(e)}>
          Submit
        </button>
      </form>
    </>
  );
}
