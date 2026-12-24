import { getAllowedHost } from "./allowlist";

export async function fetchTargetPreview(rawUrl: string): Promise<string> {
  const safeHost = getAllowedHost(rawUrl);
  const res = await fetch(safeHost.trim());
  return res.text();
}
