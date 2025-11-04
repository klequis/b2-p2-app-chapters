//? From https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
//* If this parameter is omitted, a value of 0 is used, meaning execute "immediately",
//* or more accurately, the next event cycle.

//* setTimeout() is an asynchronous function, meaning that the timer function will not
//* pause execution of other functions in the functions stack. In other words,
//* you cannot use setTimeout() to create a "pause" before the next function in
//* the function stack fires.

//* One important case to note is that the function or code snippet cannot be executed
//* until the thread that called setTimeout() has terminated.

//? From obsidian://open?vault=Book2Notes&file=Routing-Topics%2FData%2Fforms%2Fform-events
/*
> Calling `setTimeout` with no milliseconds defaults to a delay of 0 milliseconds, meaning the specified function will execute as soon as possible after the current code execution completes. However, it does not run immediately; it waits until the current stack of code is finished.
> 
> In other words: 
> - Asynchronous callbacks are assigned to a message queue.
> - The call to `setTimeout` is added to the message queue after the specified time has elapsed (in this case 0 seconds).
> - When no code is running the message queue gets processed.
> - The `setTimeout` call will get executed when the messages ahead of it are done processing.
>
> source: [stackoverflow](https://stackoverflow.com/questions/33955650/what-is-settimeout-doing-when-set-to-0-milliseconds )
> further reading: [Concurrency model and event loop, MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
*/

//? Clearing inputs
/*
> The setTimout method
>
> //* form.reset (ryan 2/27/24)
Interesting. i've always driven forms with state or rather cleared them at submit time and used optimistic updates. Although that is tricky I admit because it needs to run after the submit event which leads to to timeouts. https://github.com/solidjs/solid-start/blob/main/examples/todomvc/src/routes/index.tsx#L71

This is a fair question though in general. Actions and forms aren't really attached to each other although I suppose we could tie the submission to the form if it exists. Would that help though. You'd still need an effect. I don't think we can assume form clearing...

Something like this maybe?
```js
createEffect(() => {
  if (!submission.pending) submission.form?.reset()
})
```
Then if you restricted to one submission at a time (use the pending state to disable) then that wouldn't be bad. This could be a decent API. Worth consideration.

Today you could also do this and use a ref:
```js
export default function Form() {
  const submission = useSubmission(myAction);
  let form;
  createEffect(() => {
    if (!submission.pending) form?.reset();
  });
  return (<form id="form-id" ref={form}>...</form>)
};
```

I looked up Remix and saw they do similar:
https://sergiodxa.com/tutorials/reset-a-form-on-success-in-remix

> 

*/


export default function WithJs() {
  return (
    <>
      <h1>With .js files</h1>
      <form
        action={addUserNoRedirect}
        method="post"
        class="result-form"
        onSubmit={(e) => {
          //   if (!inputRef.value.trim()) // likely don't need this
          e.preventDefault()
          setTimeout(() => (inputRef.value = ''))
        }}
      >
        <div class="form-group">
          <label for="name" class="form-label">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value="Ian"
            class="form-input"
          />
        </div>
        <div class="form-group">
          <label for="age" class="form-label">
            Age
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value="32"
            class="form-input"
          />
        </div>
        <button class="submit-button">Submit Form</button>
      </form>
    </>
  )
}
