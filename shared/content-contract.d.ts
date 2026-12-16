export function assertNoConfidentialPricing(content: unknown): void;
export function validateSnapshot<T extends { schemaVersion: number; template: string; content: unknown }>(
  snapshot: T,
  defaults: { content: unknown },
): T;
