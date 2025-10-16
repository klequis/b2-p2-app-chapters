pnpm i cookie-parser cors debug express morgan unstorage

pnpm i -D @types/cookie-parser @types/cors @types/express @types/morgan ts-node typescript

I have a SolidStart app that has a database running in the SolidStart server. The db is a wrapper around `unstorage`. The db is going to move to a separate server with a REST API. 

I'm wondering how things should be structured in the SolidStart or if I should continue to use SS at all.

Currently all `query` and `actions` are in one file (not in a component file) and have "use server". 

It seems to me that I could just have a straight SolidJS app by running all the `query` and `action` on the client which leaves nothing running in the SS server.

**CARL**

what if I were using mongodb atlas, would I use SS?
how about third party authentication
Take a look that the reference-proj an dsee what they did.