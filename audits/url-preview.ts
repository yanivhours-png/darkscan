export async function fetchTargetPreview(rawUrl: string | null): Promise<string> {
  const target = rawUrl?.trim() ?? '';
  // Implement strict URL validation and whitelisting before fetching
  const res = await fetch(target);
  return res.text();
}

