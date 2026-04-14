// Placeholder for config package
export function getEnvVar(name: string, defaultValue?: string): string {
  // Example env parsing placeholder
  return process.env[name] || defaultValue || '';
}
