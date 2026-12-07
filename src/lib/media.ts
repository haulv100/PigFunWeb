/**
 * Resolve media URLs for local assets or Cloudflare R2 public base URL.
 * Never put R2 secrets or API tokens in browser code.
 *
 * Optional Cloudflare Images transforms can be added later via `transformMediaUrl`.
 */

const mediaBase = (import.meta.env.PUBLIC_MEDIA_BASE_URL as string | undefined)?.replace(
  /\/$/,
  '',
);

export function mediaUrl(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (mediaBase) {
    return `${mediaBase}${normalized}`;
  }

  return normalized;
}

export type MediaTransformOptions = {
  width?: number;
  height?: number;
  fit?: 'scale-down' | 'contain' | 'cover' | 'crop' | 'pad';
  format?: 'auto' | 'webp' | 'avif' | 'json';
};

/**
 * Hook for future Cloudflare Images / Image Resizing.
 * Currently returns the resolved URL unchanged when transforms are not configured.
 */
export function transformMediaUrl(
  path: string,
  _options: MediaTransformOptions = {},
): string {
  return mediaUrl(path);
}
