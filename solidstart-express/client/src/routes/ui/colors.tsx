import { createSignal, onMount } from 'solid-js'
// @ts-ignore
// For saving data
/*
    - https://coolors.co/0ea5e9/palettes
*/

type Color = { name: string; hex: string }

const colors = [
  { name: 'blue', hex: '#0EA5E9' },
  { name: 'blue2', hex: '#2669a3' },
  { name: 'blue3', hex: '#0284c7' },
  { name: 'green', hex: '#10b981' },
  { name: 'red', hex: '#E9100E' },
  { name: 'amber', hex: '#fbbf24' },
  { name: 'darkOrange', hex: '#E9940E' },
  { name: 'darkViolet', hex: '#8B0EE9' },
  { name: 'magenta', hex: '#E70EE9' },
  { name: 'deepPink', hex: '#E90E8F' },
  { name: 'crimson', hex: '#E90E33' },
  { name: 'orangeRed', hex: '#E9450E' },
  { name: 'orange', hex: '#E9A10E' },
]

export default function Colors(cs: Color[]) {
  return (
    <div class="max-w-xl mx-auto p-4">
      <h2 class="text-2xl font-bold mb-4">Color Swatches</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {colors.map((color) => (
          <div class="flex items-center gap-4 p-3 border rounded shadow-sm bg-white">
            <div
              class="w-full h-16 rounded border flex flex-col items-center justify-center"
              style={{ background: color.hex }}
            >
              <span
                class="font-semibold text-base text-white drop-shadow"
                // style={{ textShadow: '0 1px 2px #0008' }}
              >
                {color.name}
              </span>
              <span
                class="text-xs font-mono text-white drop-shadow"
                // style={{ textShadow: '0 1px 2px #0008' }}
              >
                {color.hex}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
