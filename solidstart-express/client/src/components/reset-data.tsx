import { resetData } from '~/client-api/query-action';
import type {DataCollections} from '~/types';

export function ResetData(props: { dataset: DataCollections }) {
  return (
    <form action={resetData.with(props.dataset)} method="post">
      <button type="submit" class="btn btn-sm btn-outline-secondary mb-3">
        <span class="icon icon-arrows-rotate icon-me-2"></span>
        Reset {props.dataset.charAt(0).toUpperCase() + props.dataset.slice(1)}
      </button>
    </form>
  )
}