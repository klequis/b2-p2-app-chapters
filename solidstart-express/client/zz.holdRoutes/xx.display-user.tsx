// import type { User } from '~/types'
// import { A } from '@solidjs/router'
// import { deleteUser } from '~/client-api/query-action'
// import { DeleteIcon } from '~/icons/delete-icon'
// import { EditIcon } from '~/icons/edit-icon'
// import { Button } from './me.button'
// import { logFn, log } from '~/utils'

// type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

// function TWButton(props: { size: ButtonSize; color: string; text: string }) {
//   const size = {
//     xs: 'h-1',
//     sm: 'h-16',
//     md: 'h-24',
//     lg: 'h-32',
//   }
//   const s = `
//       flex
//       items-center
//       justify-center ${size[props.size]}
//       bg-${props.color}-500
//       text-white px-2
//       rounded
//       text-[0.6rem]
//       p-2
//     `
//   return <button class={s}>{props.text}</button>
// }

// const Box = (props: { height: string; color: string; type: string }) => {
//   // const s = `display: flex; align-items: center; height: ${props.height}; background-color: ${props.color};`

//   const st = `flex items-center h-2.5 bg-${props.color}-500 ${props.height}`
//   const sb = `flex items-center h-2.5 bg-${props.color}-500 ${props.height}`

//   if (props.type === 'text') {
//     return <div class={st}>A</div>
//   }
//   return <button class={sb}>B</button>
// }

// export function DisplayUser(props: { user: User }) {
//   return (
//     <div class="flex items-center gap-2 p-4 border border-gray-200 rounded-lg">
//       <div class="flex-1">
//         <span class="text-gray-700">{props.user.name}</span>
//       </div>
      
//       {/* Using Button components for actions */}
//       <form action={deleteUser.with(props.user.id)} method="post" class="inline">
//         <Button 
//           size="sm" 
//           type="submit"
//           class="bg-red-500 hover:bg-red-600 text-white"
//         >
//           <DeleteIcon />
//         </Button>
//       </form>

//       <A href={`/users/edit/${props.user.id}`}>
//         <Button 
//           size="sm"
//           class="bg-blue-400 hover:bg-blue-500 text-white"
//         >
//           <EditIcon />
//         </Button>
//       </A>
//     </div>
//   )
//   // console.group('<DisplayUser>')
//   // log('blue', '', { user: props.user })
//   // log('blue', 'props.user.id:', props.user)
//   // log('blue', 'props.user.id:', props.user.id)
//   // console.groupEnd()

//   // d-flex align-items-center gap-3
//   // return (
//   //   <div
//   //     // class="d-flex border border-white-700" /*class="d-flex align-items-center justify-content-between"*/
//   //     style={{ display: 'flex', 'align-items': 'stretch', border: '1px solid white', 'margin-bottom': `500px`}}
//   //   >
//   //     <div id="user-id" class="text-red-800 px-2 border border-red-800">
//   //       id: {props.user.id}
//   //     </div>
//   //     <div id="user-name">
//   //       <A
//   //         href={`/users/view/${props.user.id}`}
//   //         class="text-green-800 px-2 border border-green-800"
//   //       >
//   //         {props.user.name}
//   //       </A>
//   //     </div>
//   //     <div id="user-age" class="text-blue-800 px-2 border border-blue-800">
//   //       Age: {props.user.age}
//   //     </div>
//   //     <div id="user-edit">
//   //       <A
//   //         class="btn btn-outline-primary btn-sm"
//   //         href={`/users/edit/${props.user.id}`}
//   //       >
//   //         <span class="icon icon-pencil">Edit</span>
//   //       </A>
//   //     </div>
//   //     {/* <div id="user-form" style={{ border: '1px solid purple'}}> */}
//   //       <form action={deleteUser.with(props.id)} method="post">
//   //         <button style={{ border: '1px solid red', color: 'red', 'font-size': '0.8rem' }} type="submit">
//   //           {/* <span class="icon icon-trash">Delete</span> */}
//   //           Delete
//   //         </button>
//   //       </form>
//   //     {/* </div> */}
//   //     {/* <DeleteUser id={props.user.id} /> */}
//   //   </div>
//   // )
// }
