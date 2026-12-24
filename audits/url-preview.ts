export async function fetchTargetPreview(rawUrl: string | null): Promise<string> {
  const target = rawUrl?.trim() ?? '';
  // Implement strict URL validation and whitelisting before fetching
  // Implement strict URL validation here
  // Implement strict URL validation here
  const res = await fetch(target);
  return res.text();
}

