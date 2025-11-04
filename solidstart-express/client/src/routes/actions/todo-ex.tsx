import { addUserNoRedirect } from "~/client-api/query-action";
import { Component } from "~/components/component";
import { Filename } from "~/components/filename";

export default function TodoEx() {
  let nameInputRef!: HTMLInputElement;
  let ageInputRef!: HTMLInputElement;
  let formRef!: HTMLFormElement;

  return (
    <Component>
      <Filename text="actions/todo-ex.tsx" small />
      <section class="user-form">
      <header class="header">
        <h1>Add User</h1>
        
        <form
          ref={formRef}
          action={addUserNoRedirect}
          method="post"
          onSubmit={(e) => {
            // Prevent submission if name is empty
            if (!nameInputRef.value.trim()) {
              e.preventDefault();
              return;
            }
            
            // Clear form after a short delay to show the submission
            setTimeout(() => {
              nameInputRef.value = "";
              ageInputRef.value = "";
            }, 100);
          }}
        >
          <div class="form-group">
            <label for="name" class="form-label">
              Name
            </label>
            <input
              name="name"
              id="name"
              type="text"
              class="form-input"
              placeholder="Enter user name"
              ref={nameInputRef}
              autofocus
            />
          </div>

          <div class="form-group">
            <label for="age" class="form-label">
              Age
            </label>
            <input
              name="age"
              id="age"
              type="number"
              class="form-input"
              placeholder="Enter user age"
              ref={ageInputRef}
            />
          </div>

          <button type="submit" class="btn btn-primary">
            Add User
          </button>
        </form>
      </header>
    </section>
    </Component>
  );
}