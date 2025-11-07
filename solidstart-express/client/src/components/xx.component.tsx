// import { JSX, createSignal, Show } from 'solid-js'
// import { Filename } from './filename'
// import { ParentProps } from 'solid-js'
// import { OpenChevronRight } from '~/icons/open-chevron-right'

// interface ComponentProps extends ParentProps {
//   filename: string
//   collapsible?: boolean
//   defaultCollapsed?: boolean
// }

// export function Component(props: ComponentProps) {
//   const [isCollapsed, setIsCollapsed] = createSignal(
//     props.defaultCollapsed ?? false
//   )

//   const toggleCollapse = () => {
//     setIsCollapsed(!isCollapsed())
//   }

//   return (
//     <div id="component-01" class="component">
//       <div id="component-02" class="flex items-stretch">
//         <Show
//           when={props.collapsible}
//           fallback={<Filename text={props.filename} />}
//         >
//           <button
//             id="component-03"
//             type="button"
//             class="w-full px-3 m-0 bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center justify-between"
//             onClick={toggleCollapse}
//             aria-label={isCollapsed() ? 'Expand' : 'Collapse'}
//           >
//             <Filename text={props.filename} />
//             <OpenChevronRight isCollapsed={isCollapsed()} />
//           </button>
//         </Show>
//       </div>
//       <Show when={!props.collapsible || !isCollapsed()}>
//         <div class="component-inner">{props.children}</div>
//       </Show>
//     </div>
//   )
// }
