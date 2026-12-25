export function cloudflareImageSrcset(path: string) {
  // `astro dev` has no /cdn-cgi.
  if (!import.meta.env.PROD) return undefined

  return [720, 1200, 1440]
    .map(
      (width) =>
        `/cdn-cgi/image/width=${width},quality=90,format=auto${path} ${width}w`,
    )
    .join(', ')
}
