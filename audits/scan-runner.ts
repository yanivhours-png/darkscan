import { checkQuota } from "./rate-limit";

export function startAudit(clientId: string): string {
  const quota = checkQuota(clientId);
  if (!quota.allowed) {
    return `Wait ${quota.retryAfterMs.toFixed(0)}ms`;
  }
  return "Audit started";
}
