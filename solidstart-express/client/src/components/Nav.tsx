import { A } from '@solidjs/router'
export function Nav() {
  return (
    <>
      <div>
        <ul>
          <li>
            <A href="/">Home</A>
          </li>
        </ul>
      </div>

      {/* <A href="/users">Users</A>
      <A href="/about">About</A> */}
      <div>
        <ul>
          <li>
            <A href="/errors/action-throw">Action Throw</A>
          </li>

          <li>
            <A href="/errors/action-try-throw-catch-rethrow">
              Action Try Throw Catch Rethrow
            </A>
          </li>

          <li>
            <A href="/errors/action-try-throw-catch-return">
              Action Try Throw Catch Return
            </A>
          </li>
        </ul>
      </div>
      <div>
        <ul>
          <li>
            <A href="/errors/query-throw">Query Throw</A>
          </li>
          <li>
            <A href="/errors/query-try-throw-catch-rethrow">
              Query Try Throw Catch Rethrow
            </A>
          </li>
          <li>
            <A href="/errors/query-try-throw-catch-return">
              Query Try Throw Catch Return
            </A>
          </li>
        </ul>
      </div>
    </>
  )
}
