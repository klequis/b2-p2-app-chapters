import { Component } from '~/components/component/component'
import { Button } from '~/components/buttons/button'
import { ButtonLink } from '~/components/buttons/button-link'
import { ButtonIcon } from '~/components/buttons/button-icon'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { getAllButtonColors } from '~/components/buttons/buttons'
import { Title } from '@solidjs/meta'

export default function Buttons() {
  return (
    <Component filename="src/routes/ui/buttons.tsx">
      <Title>Buttons</Title>
      <div class="p-8 space-y-8">
        {/* Regular Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Regular Buttons</h2>
            <div class="flex flex-wrap gap-4">
            <Button type="button" color="blue" text="bg-blue-400" />
            <Button type="button" color="red" text="bg-red-500" />
            <Button type="button" color="green" text="bg-green-400" />
            <Button type="button" color="yellow" text="bg-yellow-400" />
            <Button type="button" color="gray" text="bg-gray-200" />
            <Button type="button" color="indigo" text="bg-indigo-400" />
            <Button type="button" color="cyan" text="bg-cyan-400" />
            <Button type="button" color="purple" text="bg-purple-400" />
            <Button type="button" color="pink" text="bg-pink-400" />
            <Button type="button" color="emerald" text="bg-emerald-400" />
          </div>
        </section>

        {/* Link Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Link Buttons</h2>
          <div class="flex flex-wrap gap-4">
            {getAllButtonColors().map(color => (
              <ButtonLink
                color={color}
                href="#"
                text={`${color} link`}
              />
            ))}
          </div>
        </section>

        {/* Icon Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Icon Buttons</h2>
            <div class="flex flex-wrap gap-4 mb-4">
            {getAllButtonColors().map(color => (
              <ButtonIcon
                type="button"
                color={color}
                text={`${color} delete icon button`}
              >
                <DeleteIcon />
              </ButtonIcon>
            ))}
          </div>

          {/* Edit icon row */}
          <div class="flex flex-wrap gap-4">
            {getAllButtonColors().map(color => (
              <ButtonIcon
                type="button"
                color={color}
                text={`${color} edit icon button`}
              >
                <EditIcon />
              </ButtonIcon>
            ))}
          </div>
        </section>

        {/* Button Sizes Example */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Button Sizes</h2>
          <div class="flex flex-wrap items-end gap-4">
            <Button type="button" size="xs" text="bg-blue-400" />
            <Button type="button" size="sm" text="bg-blue-400" />
            <Button type="button" size="md" text="bg-blue-400" />
            <Button type="button" size="lg" text="bg-blue-400" />
          </div>
        </section>

        {/* Icon Button Sizes (edit icon) */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Icon Button Sizes</h2>
          <div class="flex flex-wrap items-center gap-4">
            <ButtonIcon type="button" size="xs" color="gray" text="bg-gray-200"><EditIcon /></ButtonIcon>
            <ButtonIcon type="button" size="sm" color="gray" text="bg-gray-200"><EditIcon /></ButtonIcon>
            <ButtonIcon type="button" size="md" color="gray" text="bg-gray-200"><EditIcon /></ButtonIcon>
            <ButtonIcon type="button" size="lg" color="gray" text="bg-gray-200"><EditIcon /></ButtonIcon>
          </div>
        </section>
      </div>
    </Component>
  )
}