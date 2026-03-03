import { createEffect, createSignal } from "solid-js";

export default function BlurTest() {
  let el: HTMLInputElement | undefined;

  createEffect(() => {
    el?.focus();
  });

  const blur = () => console.log("blur fn");
  return (
    <>
      <h1>home</h1>
      <input ref={el} onBlur={blur} />
    </>
  );
}
