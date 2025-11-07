type Direction = "left" | "right" | "up" | "down"

export function OpenChevron(props: { 
  direction: Direction 
}) {
  const getRotation = () => {
    const rotations = {
      right: 'rotate-90',
      down: 'rotate-180',
      left: 'rotate-270',
      up: 'rotate-0'
    }
    return rotations[props.direction]
  }

  return (
    <svg
      class="w-5 h-5 transition-transform"
      classList={{ [getRotation()]: true }}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M9 5l7 7-7 7"
      />
    </svg>
  )
}
