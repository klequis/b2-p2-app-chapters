import { resetData } from '~/client-api/query-action';
import type {DataCollections} from '~/types';
import { Button } from './buttons/button';

export function ResetData(props: { dataset: DataCollections }) {
  return (
    <form action={resetData.with(props.dataset)} method="post">
      <Button type="submit" color="red" size="xs" text={`Reset ${props.dataset.charAt(0).toUpperCase() + props.dataset.slice(1)}`} />
    </form>
  )
}