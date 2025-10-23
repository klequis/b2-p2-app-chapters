import colors from "@colors/colors";
import { truncateForLogging } from './truncateForLogging';

type LogColor = "green" | "blue" | "red" | "yellow" | "magenta";

export function log(
  color: LogColor,
  message?: string,
  ...optionalParams: any[]
): void {
  const timestamp = new Date().toISOString();
  
  // Truncate large objects/strings in optional parameters
  const truncatedParams = optionalParams.map(param => truncateForLogging(param));
  
  switch (color) {
    case "green":
      console.log()
      console.log(colors.green(`[${timestamp}] ${message}`), ...truncatedParams);
      console.log()
      break;
    case "blue":
      console.log()
      console.log(colors.blue(`[${timestamp}] ${message}`), ...truncatedParams);
      console.log()
      break;
    case "red":
      console.log()
      console.log(colors.red(`[${timestamp}] ${message}`), ...truncatedParams);
      console.log()
      break;
    case "yellow":
      console.log()
      console.log(
        colors.yellow(`[${timestamp}] ${message}`),
        ...truncatedParams
      );
      console.log()
      break;
    case "magenta":
      console.log()
      console.log(
        colors.magenta(`[${timestamp}] ${message}`),
        ...truncatedParams
      );
      console.log()
      break;
    default:
      console.log()
      console.log(`[${timestamp}] ${message}`, ...truncatedParams);
      console.log()
      break;
  }
}
