import { resetData } from '~/client-api/query-action';
import type {DataCollections} from '~/types';
import { Button } from './buttons/button';
import { ButtonRed } from './buttons/button-red';

export function ResetData(props: { dataset: DataCollections }) {
  return (
    <form action={resetData.with(props.dataset)} method="post">
      <button type="submit" class="btn btn-sm btn-red">
        Reset Users
      </button>
    </form>
  )
}