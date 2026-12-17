// URL of a resized WebP version of a local /public image, served by the Next.js
// image optimizer (same as next/image). Use for plain <img> / motion.img tags that
// cannot use next/image. `width` must be one of the sizes in next.config.mjs
// (imageSizes / deviceSizes), e.g. 384, 640, 828, 1080.
// Remote or data: URLs are returned unchanged.
export function optimizedSrc(src: string, width: 384 | 640 | 828 | 1080 | 1200 = 640, quality = 70): string {
  if (!src.startsWith("/") || src.startsWith("/_next/")) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
}
