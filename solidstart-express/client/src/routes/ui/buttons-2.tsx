import { For } from 'solid-js'
import { Component } from '~/components/component/component'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { A } from '@solidjs/router'
import { getAllButtonColors, type ButtonColors, type ButtonSizes } from '~/components/buttons/buttons'
import { Button } from '~/components/buttons/button'
import { Title } from '@solidjs/meta'

export default function Buttons2() {

  return (
    <Component filename="src/routes/ui/buttons-2.tsx">
      <Title>Buttons 2</Title>
      <div class="p-8 space-y-8">
        {/* Regular Buttons (shorthand classes: btn-{color}-{size}) */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Regular Buttons</h2>
          <div class="flex flex-wrap gap-4">
            <For each={getAllButtonColors()}>
              {(color: ButtonColors) => (
                <Button
                  type="button"
                  text={`${color} button`}
                  size="sm"
                  color={color}
                />
              )}
            </For>
          </div>
        </section>

        {/* Link Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Link Buttons (shorthand)</h2>
          <div class="flex flex-wrap gap-4">
            <For each={getAllButtonColors()}>
              {(color: ButtonColors) => (
                <A class={`btn-${color}-sm`} href="#">
                  {color} link
                </A>
              )}
            </For>
          </div>
        </section>

        {/* Icon Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Icon Buttons (shorthand)</h2>
          <div class="flex flex-wrap gap-4 mb-4">
            <For each={getAllButtonColors()}>
              {(color: ButtonColors) => (
                <button class={`btn-${color}-xs`} title={`${color} delete`} aria-label={`${color} delete`}>
                  <span class="w-4 h-4 inline-block">
                    <DeleteIcon />
                  </span>
                </button>
              )}
            </For>
          </div>

          <div class="flex flex-wrap gap-4">
            <For each={getAllButtonColors()}>
              {(color: ButtonColors) => (
                <button class={`btn-${color}-xs`} title={`${color} edit`} aria-label={`${color} edit`}>
                  <span class="w-4 h-4 inline-block">
                    <EditIcon />
                  </span>
                </button>
              )}
            </For>
          </div>
        </section>

        {/* Button Sizes Example */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Button Sizes</h2>
          <div class="flex flex-wrap items-end gap-4">
            <Button type="button" text="Extra Small" size="xs" color="blue" />
            <Button type="button" text="Small" size="sm" color="blue" />
            <Button type="button" text="Medium" size="md" color="blue" />
            <Button type="button" text="Large" size="lg" color="blue" />
          </div>
        </section>

        {/* Icon Button Sizes */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Icon Button Sizes (shorthand)</h2>
          <div class="flex flex-wrap items-center gap-4">
            <button class="btn-gray-xs" aria-label="edit xs"><EditIcon /></button>
            <button class="btn-gray-sm" aria-label="edit sm"><EditIcon /></button>
            <button class="btn-gray-md" aria-label="edit md"><EditIcon /></button>
            <button class="btn-gray-lg" aria-label="edit lg"><EditIcon /></button>
          </div>
        </section>
      </div>
    </Component>
  )
}
