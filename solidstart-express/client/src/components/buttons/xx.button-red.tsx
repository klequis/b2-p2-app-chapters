export function ButtonRed(props: { text: string; onClick?: () => void }) {
  return (
    <button class="bg-blue-400 hover:bg-blue-500 text-white py-1 px-1.5 rounded text-[1rem]">
      {props.text}
    </button>
  )
}
