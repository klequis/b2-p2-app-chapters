import { useAction } from "@solidjs/router";
import { createEffect } from "solid-js";
import { addUser } from "~/lib/api";

//TODO: isadmin input has value hard coded.

const log = console.log;

let nameInput: HTMLInputElement | undefined;

export function AddUser() {
  createEffect(() => {
    nameInput?.focus();
  });

  const formBlur = () => {
    log("formBlur");
  };

  // const addClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   log('addClick')
  //   useAction(addUser( ))
  //   // nameInput!.value = "";
  // };
  // 'e' is a MouseEvent from SolidJS, not React
  // Update the type to: MouseEvent
  // Import MouseEvent from 'solid-js'

  // const addClick = (e: MouseEvent) => {
  //   log('addClick');
  //   useAction(addUser(e.));
  //   // nameInput!.value = "";
  // };
  return (
    <>
      <form class="bg-red" action={addUser} method={"post"} onBlur={formBlur}>
        <label for="name">Name:</label>
        <input ref={nameInput} type="text" name="name" id="name" required />

        <label for="isadmin">Is admin</label>
        <input type="checkbox" name="isadmin" id="isadmin" value="true" />

        {/* <button type="submit" onClick={addClick}>
          Add User
        </button> */}
      </form>
    </>
  );
}

//* Notes
//! If button has onClick then enter is not longer captured by pressing Enter.