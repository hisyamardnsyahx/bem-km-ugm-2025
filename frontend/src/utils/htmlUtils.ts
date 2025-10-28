import DOMPurify from "dompurify";

export function stripHtml(html: string): string {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

export function sanitizeHtml(html: string): string {
  if (!html) return "";
  return DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
}

export const sanitizeUrl = (url: string | undefined): string => {
  if (!url) {
    return '#';
  }

  try {
    const parsedUrl = new URL(url);
    if (['https:', 'http:', 'blob:'].includes(parsedUrl.protocol)) {
      return url;
    }
  } catch (e) {
    if (url.startsWith('/')) {
      return url;
    }
  }

  return '#';
};
