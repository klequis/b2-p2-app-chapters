export function validateNumber(value: any): boolean {
  // logFn("validateNumber", `value: ${value} (${typeof value})`);
  return typeof value === 'number' && isFinite(value)
}
