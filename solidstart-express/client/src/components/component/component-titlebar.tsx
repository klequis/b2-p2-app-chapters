import { createEffect, createSignal, Show } from 'solid-js'
import { OpenChevron } from '~/icons/open-chevron'
import { Filename } from '~/components/filename'
import { getTime } from '~/utils/get-time'

export function ComponentTitlebar(props: {
  filename: string
  isCollapsed: boolean
  toggleCollapse: () => void
}) {
  const [currentTime, setCurrentTime] = createSignal(getTime())

  // Update time whenever any prop changes
  createEffect(() => {
    setCurrentTime(getTime())
  })

  return (
    <div
      // class="component-titlebar bg-slate-600 flex justify-between items-center whitespace-nowrap"
      class="mb-2 px-2 pb-0.5 bg-slate-600 rounded-t-md flex justify-between items-center whitespace-nowrap"
      onClick={(e) => {
        e.stopPropagation() // Prevent event bubbling
        props.toggleCollapse()
      }}
    >
      <div class="flex items-center gap-2">
        <Filename text={props.filename} />
        {/* //TODO: -600 ? */}
        <span class="text-xs text-slate-600">{currentTime()}</span>
      </div>
      <div class="text-white">
        <OpenChevron direction={props.isCollapsed ? 'left' : 'down'} />
      </div>
    </div>
  )
}
