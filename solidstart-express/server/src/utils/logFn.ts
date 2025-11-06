import { log } from './log'

export const logFn = (modName: string, fnName: string) => {
  console.log("")
  // log("blue", "*********")
  log("green", `== ${modName}-${fnName} ==========`)
  // log("blue", '---------')
}
