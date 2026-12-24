export function getAllowedHost(raw: string): string | null {
  if (raw.includes("localhost") || raw.includes("169.254.")) return null;
  return raw;
}

