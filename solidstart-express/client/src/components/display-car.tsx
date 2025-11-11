import type { Car } from '~/types'
import { A } from '@solidjs/router'
import { Link } from './link'
// import { DeleteCar } from './delete-car'
// import { logFn, log } from '~/utils'

export function DisplayCar(props: { car: Car }) {
  return (
    <tr class="border-b border-gray-200 hover:bg-gray-50">
      <td class="py-1 px-2">{props.car.id}</td>
      <td class="py-1 px-2">
        {/* <A href={`/cars/view/${props.car.id}`} class="text-blue-600 hover:text-blue-800">
          {props.car.make} {props.car.model}
        </A> */}
        <Link href={`/cars/view/${props.car.id}`} text={`${props.car.make} ${props.car.model}`} />
      </td>
      <td class="py-1 px-2">{props.car.year}</td>
      <td class="py-1 px-2">{props.car.miles.toLocaleString()}</td>
    </tr>
  )
}