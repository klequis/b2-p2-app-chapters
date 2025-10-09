import { createAsync } from "@solidjs/router";
import { getUsers } from "~/lib/api";

export const route = {
  preload(props: { id: string }) {
    return getUsers(props.id);
  }
};

export default function UserDetail(props: { id: string }) {
  const user = createAsync(async () => {
    const a = await getUsers(props.id);
    return a.length > 0 ? a[0] : undefined;
  });
  return (
    <div>
      <h2>User Detail</h2>
      <p>User ID: {user()?.id}</p>
      <p>User Name: {user()?.name}</p>
      <p>User Email: {user()?.admin}</p>
    </div>
  );
}
