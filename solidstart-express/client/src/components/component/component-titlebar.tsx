import { createEffect, createSignal, Show } from 'solid-js'
import { Filename } from '~/components/filename'
import { getTime } from '~/utils/get-time'
import ChavronLeft from 'lucide-solid/icons/chevron-left'
import ChevronDown from 'lucide-solid/icons/chevron-down'
import ChevronRight from 'lucide-solid/icons/chevron-right'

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
  // class="flex border text-center"
  // bg-cyan-500
  // #0284c7
  // bg-sky-500
  return (
    <div
      class="flex rounded-t-md pl-2 text-white pb-0.5 shadow-md mb-2"
      style={{ background: '#0284c7' }}
    >
      {/* <div class="h-4 text-center">one</div> */}
      <div class="text-sm">one</div>
      <div class="mt-[0.4rem] mr-0">
        <ChevronRight
          class="text-black size-3 "
          strokeWidth={2}
          color="white"
        />
      </div>
    </div>
  )
}

// export function ComponentTitlebar(props: {
//   filename: string
//   isCollapsed: boolean
//   toggleCollapse: () => void
// }) {
//   const [currentTime, setCurrentTime] = createSignal(getTime())

//   // Update time whenever any prop changes
//   createEffect(() => {
//     setCurrentTime(getTime())
//   })

//   return (
//     <div
//       // class="component-titlebar bg-slate-600 flex justify-between items-center whitespace-nowrap"
//       class="mb-2 px-2 pb-0.5 bg-slate-600 rounded-t-md flex justify-between items-center whitespace-nowrap"
//       onClick={(e) => {
//         e.stopPropagation() // Prevent event bubbling
//         props.toggleCollapse()
//       }}
//     >
//       <div class="flex items-center gap-2">
//         <Filename text={props.filename} />
//         {/* //TODO: -600 ? */}
//         <span class="text-xs text-slate-600">{currentTime()}</span>
//       </div>
//       <div class="text-white">
//         <Show when={props.isCollapsed}>
//           <ChavronLeft  strokeWidth={2} />
//         </Show>
//         <Show when={!props.isCollapsed}>
//           <ChevronDown  strokeWidth={2} />
//         </Show>
//         {/* <OpenChevron direction={props.isCollapsed ? 'left' : 'down'} /> */}
//       </div>
//     </div>
//   )
// }
