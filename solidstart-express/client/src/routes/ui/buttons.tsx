import { Component } from '~/components/component'
import { Button } from '~/components/button'
import { ButtonLink } from '~/components/button-link'
import { ButtonIcon } from '~/components/button-icon'
import { DeleteIcon } from '~/icons/delete-icon'
import type { ButtonColor } from '~/components/button-colors'

const colors: ButtonColor[] = [
  'blue',
  'red',
  'green',
  'yellow',
  'gray',
  'indigo',
  'cyan',
  'purple',
  'pink',
  'emerald'
]

export default function Buttons() {
  return (
    <Component filename="src/routes/ui/buttons.tsx">
      <div class="p-8 space-y-8">
        {/* Regular Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Regular Buttons</h2>
          <div class="flex flex-wrap gap-4">
            {colors.map(color => (
              <Button color={color}>
                {color} button
              </Button>
            ))}
          </div>
        </section>

        {/* Link Buttons */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Link Buttons</h2>
          <div class="flex flex-wrap gap-4">
            {colors.map(color => (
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
          <div class="flex flex-wrap gap-4">
            {colors.map(color => (
              <ButtonIcon
                color={color}
                title={`${color} icon button`}
              >
                <DeleteIcon />
              </ButtonIcon>
            ))}
          </div>
        </section>

        {/* Button Sizes Example */}
        <section>
          <h2 class="text-xl font-semibold mb-4">Button Sizes</h2>
          <div class="flex flex-wrap items-end gap-4">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>
      </div>
    </Component>
  )
}