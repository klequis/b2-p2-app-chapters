import { PageTitle } from './page-title'

export default function Fatal(props: { error: Error }) {
  return (
    <div class="fatal">
      <PageTitle text="Fatal Error" />
      <p>{props.error.message}</p>
    </div>
  )
}