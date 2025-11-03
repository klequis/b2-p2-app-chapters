import { A } from '@solidjs/router'
export function Nav() {
  return (
    <nav>
      <A href="/">Home</A>
      <A href="/users">Users</A>
      <A href="/users/add">Add User</A>
      <A href="/about">About</A>
      <A href="/cars">Cars</A>
      <A href="/cars/add">Add Car</A>
      <A href="/about">About</A>
      <A href="/errors/action-try-throw-catch-rethrow">
        Action Try Throw Catch Rethrow
      </A>
      <A href="/about">About</A>
      <A href="/submissions/sub-input">submission.input</A>
      <A href="/submissions/sub-result">submission.result</A>
      <A href="/submissions/sub-error">submission.error</A>
      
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
      {/* <div>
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
      </div> */}
    </nav>
  )
}
