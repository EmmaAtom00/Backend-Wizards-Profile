// --- ENVIRONMENT VARIABLES VALIDATION ---

export function validateEnvVar(key, options = {}) {
  const value = process.env[key];
  if (!value) {
    if (options.critical) {
      throw new Error(
        `Environment variable ${key} is required but not defined.`
      );
    } else if (options.warnIfMissing) {
      console.warn(
        `Warning: Environment variable ${key} is not set. Using default: "${options.defaultValue}"`
      );
    }
  }
  return value || options.defaultValue;
}