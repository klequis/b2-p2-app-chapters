import { throwActon } from "~/client-api/handle-error";
import { Alert } from "~/components/alert";
import { useSubmission } from '@solidjs/router'
import { createEffect } from 'solid-js'
import { actionThrow } from '~/client-api/query-action'
import { Component } from '~/components/component'
import { Filename } from '~/components/filename'
import { PageTitle } from '~/components/page-title'
import Button from '~/components/button'
import Label from '~/components/label'
import FormTitle from '~/components/FormTitle'


//* Result
//* Action fails silently terminal and browser

export default function ActionThrow() {
  return (
    <Component filename="errors/action-throw.tsx">
      <Filename text="errors/action-throw.tsx"/>
      <PageTitle text="action>throw" />
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6">
          <div class="card shadow-sm border border-danger">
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

                {/* Submit Button */}
                <div class="d-flex justify-content-center pt-3 border-top">
                  <Button type="submit" variant="danger">
                    <span class="icon icon-exclamation-triangle icon-me-2"></span>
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
