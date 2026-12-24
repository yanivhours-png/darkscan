export async function fetchTargetPreview(rawUrl: string | null): Promise<string> {
  const target = rawUrl?.trim() ?? '';
  const res = await fetch(target);
  return res.text();
}

