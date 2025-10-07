import { A } from "@solidjs/router";
export function Nav() {
  return (
    <nav>
      <A href="/">Home</A>
      <A href="/users">Users</A>
      <A href="/about">About</A>
    </nav>
  );
}
