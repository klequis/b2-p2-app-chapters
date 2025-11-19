import { Component } from '~/components/component/component'

import Label from '~/components/label'
import { addUser } from '~/client-api/query-action'

export default function NoJSAction() {
  return (
    <Component filename="routes/actions/no-js.tsx" isRouteRoot={true} title="Add User (No JS)">
      <div class="form-container">
        <h1 class="form-title">Add User (No JS)</h1>
        <p class="form-subtitle">This form works without JavaScript enabled</p>
        <form action={addUser} method={'post'} novalidate>
          <div class="form-field">
            <Label for="name" text="Full Name" />
            <input
              class="form-input"
              type="text"
              name="name"
              id="name"
              placeholder="Enter user's first and last name"
              required
            />
          </div>
          <div class="form-field">
            <Label for="age" text="Age (1-120 years)" />
            <input
              class="form-input"
              type="number"
              name="age"
              id="age"
              placeholder="Enter age"
              min="1"
              max="120"
              required
            />
          </div>
          <div class="form-actions">
            <button
              class="btn btn-gray btn-md"
              //TODO: this is not solid code, useNavigate or similar
              onClick={() => window.history.back()}
            >
              <span class="icon icon-arrow-left icon-me-2"></span>
              Cancel
            </button>
            <button type="submit" class="btn btn-blue btn-md">
              Add User
            </button>
          </div>
        </form>
      </div>
    </Component>
  )
}
