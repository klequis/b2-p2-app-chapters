type Direction = "left" | "right" | "up" | "down"

export function OpenChevron(props: { 
  direction: Direction 
}) {
  const getRotation = () => {
    // rotate-270 does not work.
    const rotations = {
      right: 'rotate-none',
      down: 'rotate-90',
      left: 'rotate-180',
      up: '-rotate-90'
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
