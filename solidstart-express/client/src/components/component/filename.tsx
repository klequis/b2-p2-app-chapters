import { For, Show } from 'solid-js'
import ChevronRight from 'lucide-solid/icons/chevron-right'

function Segment(props: { text: string; separator: boolean }) {
  return (
    <div class="inline-flex items-baseline">
      {props.text}
      <ChevronRight strokeWidth={2} />
    </div>
  )
}

function Breadcrumbs(text: string) {
  const segments = text.split('/').filter(Boolean)
  return (
    <For each={segments}>
      {(segment, idx) => (
        <Segment text={segment} separator={idx() !== segments.length - 1} />
      )}
    </For>
  )
}

// function Segment(props: { segment: string; lastSegment: boolean }) {
//   return (
//     <div
//       class={`inline-flex items-baseline`}
//     >
//       {props.segment}
//       <Show when={!props.lastSegment}>
//         {/* <OpenChevron direction="right" /> */}
//         {/* <span>&nbsp;&gt;&nbsp;</span> */}
//         <ChevronRight strokeWidth={2} />
//       </Show>
//     </div>
//   )
// }

export function Filename(props: { text: string }) {
  // Only change the text to look like breadcrumbs, keep original styling
  const segments = props.text.split('/').filter(Boolean)
  // font-medium
  return (
    <>
      {/* <OpenChevronRight direction="right" /> */}
      <div
      // sclass="text-white inline-flex items-baseline"
      // class="mt-[0.1rem] mb-[0.1rem] tracking-wide text-[0.9rem] flex items-center"
      >
        <div class="flex">
          one <ChevronRight class="m-0 p-0 h-3" strokeWidth={2} />
        </div>
        {/* <For each={segments}>
          {(segment, idx) => (
            <div class="inline-flex items-baseline">{segment} <div><ChevronRight class="m-0 p-0" strokeWidth={2} /></div></div>
            
          )}
        </For> */}
      </div>
    </>
  )
}
