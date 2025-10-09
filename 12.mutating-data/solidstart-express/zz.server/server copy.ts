import { H3, serve } from "h3";
import { handleCors } from "h3/cors";

/*

Handle CORS for the incoming request.

If the incoming request is a CORS preflight request, it will append the CORS preflight headers and send a 204 response.

If return value is true, the request is handled and no further action is needed.

@example

const app = new H3();
const router = createRouter();
router.use("/", async (event) => {
  const corsRes = handleCors(event, {
    origin: "*",
    preflight: {
      statusCode: 204,
    },
    methods: "*",
  });
  if (corsRes) {
    return corsRes;
  }
  // Your code here
});
*/



// Define the event handler with CORS handling



// Learn more: https://h3.dev

const app = new H3({ debug: true });


app.use(handleCors({
    origin: '*', // Specify allowed origins here
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));

// app.use is for middleware
// app.use(handleCors, { origin: "*", methods: "*" });

let users: number[] = [];

app.get("/", () => {
  // if (handleCors(event, { origin: "*" })) {
  //   return;
  // }
  console.log("Root path called");
  try {
  return {reply: "Hello World!"};
  } catch (e) {
    console.error('Error in root path:', e)
    return { error: 'Internal Server Error' }
  }
});

// app.post("/user/:id", (req: { body: any; }) => {
//   const user = req.body.id;
//   users.push(user);
//   const u = JSON.stringify(users);
//   console.log("Current users:", u);
//   return { status: "User added", u };
// });

// export default serve(app, { port: 4000 });

export default app;
