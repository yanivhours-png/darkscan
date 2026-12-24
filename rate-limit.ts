export interface QuotaCheckResult {
  allowed: boolean;
  retryAfterMs: number | null;
}

export function checkQuota(clientId: string): QuotaCheckResult | null {
  if (!clientId) return null;
  return { allowed: true, retryAfterMs: null };
}
