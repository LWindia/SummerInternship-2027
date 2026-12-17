// Adds a Cloudinary delivery transformation to an image URL, e.g. to serve a small,
// face-cropped WebP/AVIF thumbnail instead of the full-size original.
// Non-Cloudinary URLs are returned unchanged.
export function cloudinaryResize(url: string | undefined, transform: string): string {
  if (!url) return "";
  const marker = "/image/upload/";
  const i = url.indexOf(marker);
  if (!url.includes("res.cloudinary.com") || i === -1) return url;
  return `${url.slice(0, i + marker.length)}${transform}/${url.slice(i + marker.length)}`;
}

// Square avatar thumbnail (2x the largest displayed size of 80px).
export const avatarThumb = (url: string | undefined) => cloudinaryResize(url, "c_fill,g_face,w_160,h_160,f_auto,q_auto");
