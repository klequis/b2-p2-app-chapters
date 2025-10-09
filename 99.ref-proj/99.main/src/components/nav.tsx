import { A } from "@solidjs/router";
import * as changeCase from "change-case";

const log = console.log;
// type Route = { path: string };

export function Nav() {
  
  return (
    <nav>
      <A href="/">Home</A>
      <A href="/users">Users</A>
      <A href="/about">About</A>
    </nav>
  );
}

// function mkNames(routes: Route[]) {
//   // log('routes', routes)
//   const allPaths = routes.map((r) => r.path);
//   log("allPaths", allPaths);
//   const filteredPaths = allPaths.filter((p) => {
//     if (p.includes("404")) return false;
//     // log('typeof p', typeof p)
//     return true;
//   });
//   log("filteredPaths", filteredPaths);
//   const names = filteredPaths.map((p) => {
//     if (p === "/") return "Home";
//     const snake = p.replace("/", "");
//     const pascal = changeCase.pascalCase(snake);
//     return pascal;
//   });
//   log("names", names);
//   const letters = ["a", "b"];
//   const numbers = [3, 9];

//   // Create tuples
//   const result = letters.map((letter, index) => [letter, numbers[index]]);
//   // names filteredPaths
//   const tuples = names.map((n:string,idx:number) => [n, filteredPaths[idx]])
//   log('result',result)
//   // log("tuples", tuple);
//   // log('paths', paths)
//   // const names =
// }
