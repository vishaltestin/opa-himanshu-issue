export function getTextFromHtml(html?: string): string {
  if (!html) return '';

  const text = html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // ✅ decode HTML entities like &#39; &amp; &quot; etc
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;

  return textarea.value;
}
