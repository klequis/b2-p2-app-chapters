

export function PageTitle(props: {text: string}) {
  return (
    <div class={"d-flex align-items-center mb-4"}>
      <h1 class="mb-0">
        {props.text}
      </h1>
    </div>
  )
}

export default PageTitle