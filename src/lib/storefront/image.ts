export function storefrontImageUrl(src: string, width: number) {
  let url = URL.parse(src);
  if (!url || !/(^|\.)(cdn\.shopify\.com|mock\.shop)$/.test(url.hostname))
    return src;
  url.searchParams.set("width", String(width));
  return url.href;
}
