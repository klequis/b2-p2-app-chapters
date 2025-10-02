import { AddUser } from "~/components/addUser";
import { ShowUsers } from "~/components/showUsers";

export default function Home() {
  return (
    <main>
      <h2>Home</h2>
      <ShowUsers />
      <AddUser />
    </main>
  );
}
