import { log } from './log';

export const logFn = (modName: string, fnName: string) => {
  // console.log("");
  // console.log("---------");
  log("green", `${modName}-${fnName}`);
  log("green", `== ${modName}-${fnName} ==========`)
  // console.log("---------");
  
}
