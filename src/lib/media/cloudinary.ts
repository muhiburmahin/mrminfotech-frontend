/**
 * Optimizes Cloudinary delivery URLs on the fly using automatic format (AVIF/WebP),
 * automatic quality compression, and responsive width capping.
 * Non-Cloudinary URLs and already-transformed URLs are returned unchanged.
 */
export function optimizeCloudinaryUrl(
  url: string | null | undefined,
  width = 1200,
): string {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  // Skip SVGs or already-optimized URLs
  if (url.toLowerCase().endsWith('.svg') || url.includes('/upload/f_auto')) {
    return url;
  }
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_limit/`);
}
