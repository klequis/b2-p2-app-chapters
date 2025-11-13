import { Component } from '~/components/component/component'
import { Button } from '~/components/buttons/button'
import { ButtonLink } from '~/components/buttons/button-link'
import { ButtonIcon } from '~/components/buttons/button-icon'
import { DeleteIcon } from '~/icons/delete-icon'
import { EditIcon } from '~/icons/edit-icon'
import { getAllButtonColors } from '~/components/buttons/buttons'




export default function Buttons() {
  return (
    <Component filename="src/routes/ui/buttons.tsx">
      <div class="p-8 space-y-8">
        {/* Regular Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Regular Buttons</h2>
            <div class="flex flex-wrap gap-4">
            {getAllButtonColors().map((color) => (
              <Button type="button" color={color} text={`${color} button`} />
            ))}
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
            <Button type="button" size="xs" text="Extra Small" />
            <Button type="button" size="sm" text="Small" />
            <Button type="button" size="md" text="Medium" />
            <Button type="button" size="lg" text="Large" />
          </div>
        </section>

        {/* Icon Button Sizes (edit icon) */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Icon Button Sizes</h2>
          <div class="flex flex-wrap items-center gap-4">
            <ButtonIcon type="button" size="xs" color="gray" text="Edit xs"><EditIcon /></ButtonIcon>
            <ButtonIcon type="button" size="sm" color="gray" text="Edit sm"><EditIcon /></ButtonIcon>
            <ButtonIcon type="button" size="md" color="gray" text="Edit md"><EditIcon /></ButtonIcon>
            <ButtonIcon type="button" size="lg" color="gray" text="Edit lg"><EditIcon /></ButtonIcon>
          </div>
        </section>
      </div>
    </Component>
  )
}