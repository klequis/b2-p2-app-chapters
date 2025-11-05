import { throwActonTryCatchReturn } from '~/client-api/handle-error'
import { Alert } from "~/components/alert";
import { useSubmission } from '@solidjs/router'
import { createEffect } from 'solid-js'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import Button from '~/components/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'

//* Result
//* Error in terminal
//* No response in browser

export default function ActionTryThrowCatchReturn() {
  return (
    <Component>
      <Filename text="errors/action-try-throw-catch-return.tsx" small />
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6">
          <div class="card shadow-sm border-info">
            <div class="card-body">
              <FormTitle text="Try-Catch-Return Test" />
              <form action={throwActonTryCatchReturn} method={'post'} class="needs-validation" novalidate>
                {/* Name Field */}
                <div class="mb-4">
                  <Label for="name" text="Name" />
                  <input 
                    class="form-control" 
                    type="text" 
                    name="name" 
                    id="name" 
                    placeholder="Enter name (test try-catch-return)"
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
                  <Button type="submit" variant="info">
                    <i class="bi bi-arrow-return-left me-2"></i>
                    Test Try-Catch-Return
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
