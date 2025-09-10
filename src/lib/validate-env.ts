/**
 * Utility functions for validating environment variables
 */

/**
 * Validates that a required environment variable is set
 * @param name - The name of the environment variable
 * @param value - The value of the environment variable
 * @returns The value if it exists
 * @throws Error if the value is not set
 */
export function validateRequiredEnvVar<T extends string>(
  name: string,
  value: T | undefined
): T {
  if (!value) {
    throw new Error(
      `Required environment variable ${name} is not set. Please check your .env.local file.`
    );
  }
  return value;
}

/**
 * Validates that a required environment variable is set and is a valid URL
 * @param name - The name of the environment variable
 * @param value - The value of the environment variable
 * @returns The value if it exists and is a valid URL
 * @throws Error if the value is not set or is not a valid URL
 */
export function validateRequiredUrlEnvVar(
  name: string,
  value: string | undefined
): string {
  const validatedValue = validateRequiredEnvVar(name, value);
  
  try {
    new URL(validatedValue);
    return validatedValue;
  } catch (error) {
    throw new Error(
      `Environment variable ${name} is not a valid URL: ${validatedValue}`
    );
  }
}

/**
 * Validates that an environment variable is set and is a valid boolean
 * @param name - The name of the environment variable
 * @param value - The value of the environment variable
 * @param defaultValue - The default value if not set
 * @returns The parsed boolean value
 */
export function validateBooleanEnvVar(
  name: string,
  value: string | undefined,
  defaultValue: boolean = false
): boolean {
  if (value === undefined) {
    return defaultValue;
  }
  
  const lowerValue = value.toLowerCase();
  if (lowerValue === 'true') return true;
  if (lowerValue === 'false') return false;
  
  throw new Error(
    `Environment variable ${name} must be 'true' or 'false', but got: ${value}`
  );
}

/**
 * Validates that an environment variable is set and is a valid number
 * @param name - The name of the environment variable
 * @param value - The value of the environment variable
 * @param defaultValue - The default value if not set
 * @returns The parsed number value
 * @throws Error if the value is not a valid number
 */
export function validateNumberEnvVar(
  name: string,
  value: string | undefined,
  defaultValue: number
): number {
  if (value === undefined) {
    return defaultValue;
  }
  
  const num = Number(value);
  if (isNaN(num)) {
    throw new Error(
      `Environment variable ${name} must be a valid number, but got: ${value}`
    );
  }
  
  return num;
}