export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'RPIP_Diff_Tracker',
    maxRetries: overrides.maxRetries ?? 5,
    revision: overrides.revision ?? 15,
  };
}
