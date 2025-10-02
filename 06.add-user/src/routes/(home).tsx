import { ShowUsers } from "~/components/showUsers";
import { AddUser } from "~/components/addUser";

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <ShowUsers />
      <AddUser />
    </main>
  );
}
