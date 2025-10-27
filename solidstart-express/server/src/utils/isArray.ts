import { log } from "./log";

export function isArray(name: string, value: any):void {
  const result = Array.isArray(value);
  if (!result) {
    log("red", `${name}:isArray`, { value, result });
    throw new Error(`${name} is not an array`);
  }
}
