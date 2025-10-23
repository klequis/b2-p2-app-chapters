/**
 * Truncates large strings and objects for cleaner logging output
 */

const MAX_STRING_LENGTH = 200;
const MAX_OBJECT_DEPTH = 3;

export function truncateForLogging(value: any, depth = 0): any {
  if (depth > MAX_OBJECT_DEPTH) {
    return '[Object too deep]';
  }

  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value === 'string') {
    if (value.length > MAX_STRING_LENGTH) {
      return value.substring(0, MAX_STRING_LENGTH) + `... [truncated ${value.length - MAX_STRING_LENGTH} more chars]`;
    }
    return value;
  }

  if (typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }

  if (Array.isArray(value)) {
    if (value.length > 10) {
      return [
        ...value.slice(0, 5).map(item => truncateForLogging(item, depth + 1)),
        `... [${value.length - 10} more items]`,
        ...value.slice(-5).map(item => truncateForLogging(item, depth + 1))
      ];
    }
    return value.map(item => truncateForLogging(item, depth + 1));
  }

  if (typeof value === 'object') {
    const truncated: any = {};
    const keys = Object.keys(value);
    
    if (keys.length > 20) {
      // If too many keys, show first 10 and indicate truncation
      const firstKeys = keys.slice(0, 10);
      for (const key of firstKeys) {
        truncated[key] = truncateForLogging(value[key], depth + 1);
      }
      truncated['...'] = `[${keys.length - 10} more properties]`;
      return truncated;
    }

    for (const key of keys) {
      truncated[key] = truncateForLogging(value[key], depth + 1);
    }
    return truncated;
  }

  return value;
}