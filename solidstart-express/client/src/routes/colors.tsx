import { For } from 'solid-js'


const COLORS = [
  { name: 'blue-400', class: 'text-blue-400' },
  { name: 'green-400', class: 'text-green-400' },
  { name: 'cyan-400', class: 'text-cyan-400' },
  { name: 'purple-400', class: 'text-purple-400' },
  { name: 'indigo-400', class: 'text-indigo-400' },
  { name: 'emerald-400', class: 'text-emerald-400' },
  { name: 'pink-400', class: 'text-pink-400' },
  { name: 'gray-200', class: 'text-gray-200' },
]

function BreadcrumbSwatch(props: { colorClass: string; name: string }) {
  const segments = ['src', 'components', props.name + '.tsx']
  return (
    <div class="w-full max-w-lg bg-blue-400 rounded-md px-6 py-4 mb-4 flex items-center justify-center">
      <div class="flex text-[1.1rem] tracking-wide font-normal">
        <For each={segments}>{(segment, i) => {
          const idx = typeof i === 'function' ? i() : i;
          return (
            <span class={`inline-flex items-center ${idx === segments.length - 1 ? 'text-white font-bold' : 'text-gray-200'}`}>
              {segment}
              {idx < segments.length - 1 && (
                <svg class="w-4 h-4 mx-1 text-gray-200 inline-block" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </span>
          )
        }}</For>
      </div>
    </div>
  )
}

export default function Colors() {
  return (
    <div class="p-8 max-w-xl mx-auto">
      <h1 class="text-2xl font-bold mb-6">Breadcrumb Color Swatches</h1>
      <For each={COLORS}>{(color) => <BreadcrumbSwatch colorClass={color.class} name={color.name} />}</For>
    </div>
  )
}
