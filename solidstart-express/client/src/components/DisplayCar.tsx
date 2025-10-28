import type { Car } from '~/types'
import { A } from '@solidjs/router'
import { DeleteCar } from './DeleteCar'
// import { logFn, log } from '~/utils'



export function DisplayCar(props: { car: Car }) {
  // logFn('blue', '<DisplayCar>')
  // log('blue', '<DisplayCar>', { car: props.car })
  // log('blue', '<DisplayCar> props.car.id:', props.car)
  // log('blue', '<DisplayCar> props.car.id:', props.car.id)
  return (
    <li class="car-li">
      {props.car.id},
      <A href={`/cars/view/${props.car.id}`}>{props.car.make} {props.car.model}</A>,{' '}
      {props.car.year}, {props.car.miles.toLocaleString()} miles
      {/* <A class="btn btn-primary" href={`/cars/edit/${props.car.id}`}> */}
      <A class="btn btn-primary" href={`/cars/edit/${props.car.id}`}>
        Edit
      </A>
      <DeleteCar id={props.car.id} />
    </li>
  )
}