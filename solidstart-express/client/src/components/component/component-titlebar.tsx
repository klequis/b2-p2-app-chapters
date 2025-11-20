import { createEffect, createSignal, For, Show } from 'solid-js'
import { Filename } from '~/components/component/filename'
import { getTime } from '~/utils/get-time'
import ChavronLeft from 'lucide-solid/icons/chevron-left'
import ChevronDown from 'lucide-solid/icons/chevron-down'
import ChevronRight from 'lucide-solid/icons/chevron-right'
// border border-white

function Segment(props: { text: string; separator: boolean }) {
  return (
    <div class="inline-flex px-0 py-0">
      <div class="px-0 py-0"><div class="px-0 py-0">{props.text}</div></div>
      <Show when={props.separator}>
        <div class="inline-flex items-center px-0 py-0 pt-[0.18rem]">
          <ChevronRight size={16} strokeWidth={2} />
        </div>
      </Show>
    </div>
  )
}

function Breadcrumbs(props: { text: string }) {
  const segments = props.text.split('/').filter(Boolean)
  return (
    <For each={segments}>
      {(segment, idx) => (
        <Segment text={segment} separator={idx() !== segments.length - 1} />
      )}
    </For>
  )
}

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
      class="flex rounded-t-md text-white shadow-md pl-2 py-0.5 mb-2"
      style={{ background: '#0284c7' }}
    >
      {/* <div class="h-4 text-center">one</div> */}
      <Breadcrumbs text={props.filename} />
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
