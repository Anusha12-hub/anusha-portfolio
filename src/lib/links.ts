export function external(value?: string | null) {
  const text = value?.trim();
  if (!text || !/^https:\/\/[^/]/i.test(text) || /[\s\\]/.test(text)) return;
  try {
    const url = new URL(text);
    if (
      !url.username &&
      !url.password &&
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(
        url.hostname,
      ) &&
      url.hostname !== "queueless-backend-4j0q.onrender.com"
    )
      return url.href;
  } catch {
    return;
  }
}
export function certificate(value: string) {
  return /^\/certificates\/[\w -]+\.(pdf|jpe?g|png|webp|avif)$/i.test(value)
    ? value
    : external(value);
}
