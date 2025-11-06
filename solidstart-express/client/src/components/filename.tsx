import { For, Show } from 'solid-js'

function Segment(props: { segment: string; lastSegment: boolean }) {
  return (
    <div
      class={`inline-flex items-center ${
        props.lastSegment ? 'text-white font-bold' : 'text-gray-200'
      }`}
    >
      {props.segment}
      <Show when={!props.lastSegment}>
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Show>
    </div>
  )
}

function ChevronRight() {
  return (
    <div>
      <svg
        class="w-4 h-4 mx-1 text-gray-200 inline-block"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  )
}

export function Filename(props: { text: string }) {
  // Only change the text to look like breadcrumbs, keep original styling
  const segments = props.text.split('/').filter(Boolean)
  return (
    <div>
      <div class="filename text-white tracking-wide text-[1.1rem] flex items-center">
        <For each={segments}>
          {(segment, idx) => (
            <Segment
              segment={segment}
              lastSegment={idx() === segments.length - 1}
            />
          )}
        </For>
      </div>
    </div>
  )
}
