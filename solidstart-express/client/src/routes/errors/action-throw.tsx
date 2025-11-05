import { throwActon } from "~/client-api/handle-error";
import { Alert } from "~/components/alert";
import { useSubmission } from '@solidjs/router'
import { createEffect } from 'solid-js'
import { actionThrow } from '~/client-api/query-action'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'


//* Result
//* Action fails silently terminal and browser

export default function ActionThrow() {
  return (
    <Component>
      <Filename text="errors/action-throw.tsx" small />
      <h1>action&gt;throw</h1>
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6">
          <div class="card shadow-sm border-danger">
            <div class="card-body">
              <FormTitle text="Action Throw Test" />
              <form action={throwActon} method={'post'} class="needs-validation" novalidate>
                {/* Name Field */}
                <div class="mb-4">
                  <Label for="name" text="Name" />
                  <input 
                    class="form-control" 
                    type="text" 
                    name="name" 
                    id="name" 
                    placeholder="Enter name (test error handling)"
                    required 
                  />
                </div>

                {/* Admin Checkbox */}
                <div class="mb-4">
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      name="isadmin" 
                      id="isadmin" 
                      value="true" 
                    />
                    <Label for="isadmin" check text="Is admin" />
                  </div>
                </div>

                {/* Submit Button */}
                <div class="d-flex justify-content-center pt-3 border-top">
                  <Button type="submit" variant="danger">
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    Test Action Throw
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Component>
  )
}
