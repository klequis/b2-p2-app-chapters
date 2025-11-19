import { For, Show } from 'solid-js'
import { OpenChevron } from '~/icons/open-chevron'

function Segment(props: { segment: string; lastSegment: boolean }) {
  return (
    <div
      class={`inline-flex items-center ${
        props.lastSegment ? 'text-white font-bold' : 'text-gray-200'
      }`}
    >
      {props.segment}
      <Show when={!props.lastSegment}>
        {/* <OpenChevron direction="right" /> */}
        <span>&nbsp;&gt;&nbsp;</span>
      </Show>
    </div>
  )
}

export function Filename(props: { text: string }) {
  // Only change the text to look like breadcrumbs, keep original styling
  const segments = props.text.split('/').filter(Boolean)
  return (
    <>
      {/* <OpenChevronRight direction="right" /> */}
      <div
        id="filename-01"
        // class="filename text-white tracking-wide text-[1.1rem] flex items-center"
        class="filename text-white tracking-wide text-[0.9rem] flex items-center"
      >
        <For each={segments}>
          {(segment, idx) => (
            <Segment
              segment={segment}
              lastSegment={idx() === segments.length - 1}
            />
          )}
        </For>
      </div>
    </>
  )
}
