import "server-only";

import type { WeaverseNextComponentLoaderArgs } from "@weaverse/hydrogen/next/server";
import { readArticleItem } from "@/lib/storefront/shopify/articles";
import { readShopifyEnv } from "@/lib/storefront/shopify/env";
import { tryParseUrl } from "@/lib/url";

export function parseArticleUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  let input = value.trim();
  let absolute = /^https?:\/\//i.test(input);
  if (
    !input.startsWith("/") &&
    !absolute &&
    !/^(?:[a-z]{2}(?:-[a-z]{2})?\/)?blogs\//i.test(input)
  )
    return null;
  if (input.startsWith("//") || input.includes("\\")) return null;
  let url = absolute
    ? tryParseUrl(input)
    : tryParseUrl(input, "https://article-path.invalid");
  let match = url?.pathname.match(
    /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?blogs\/([^/]+)\/([^/]+)\/?$/i,
  );
  if (!match) return null;
  try {
    let blogHandle = decodeURIComponent(match[1]);
    let articleHandle = decodeURIComponent(match[2]);
    let validHandle = /^[\p{L}\p{N}_-]+$/u;
    if (!validHandle.test(blogHandle) || !validHandle.test(articleHandle))
      return null;
    return { blogHandle, articleHandle };
  } catch {
    return null;
  }
}

function parseArticleDestination(value: unknown) {
  if (typeof value !== "string" || /[\s\p{Cc}\\]/u.test(value)) return null;
  // Check the original path before URL parsing normalizes dot segments.
  let parts = /^https?:\/\/[^/@?#]+(\/[^?#]*)?(?:[?#].*)?$/i.exec(value);
  if (!parts) return null;
  let path = parts[1] ?? "";
  if (
    /%(?![\da-f]{2})/i.test(value) ||
    /%2f|%5c|(?:^|\/)(?:\.|%2e){1,2}(?:\/|$)/i.test(path)
  )
    return null;
  let url = tryParseUrl(value);
  if (
    !url?.host ||
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    url.username ||
    url.password
  )
    return null;
  return url;
}

export function estimateReadingMinutes(content: string) {
  let words =
    content.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return words ? Math.max(1, Math.ceil(words / 200)) : null;
}

export async function loadArticleItem({
  data,
}: WeaverseNextComponentLoaderArgs) {
  let articleUrl = (data as { articleUrl?: unknown } | undefined)?.articleUrl;
  let handles = parseArticleUrl(articleUrl);
  if (!handles) return null;
  let article = await readArticleItem(
    handles.blogHandle,
    handles.articleHandle,
  );
  if (!article) return null;
  let { content, onlineStoreUrl, primaryDomainUrl, ...card } = article;
  let href = parseArticleDestination(onlineStoreUrl)?.href ?? null;
  if (
    !href &&
    handles.blogHandle === card.blog.handle &&
    handles.articleHandle === card.handle
  ) {
    let authoredUrl = parseArticleDestination(articleUrl);
    if (
      authoredUrl &&
      !authoredUrl.port &&
      (authoredUrl.host === readShopifyEnv().storeDomain ||
        authoredUrl.host === parseArticleDestination(primaryDomainUrl)?.host)
    ) {
      href = authoredUrl.href;
    }
  }
  return { ...card, href, readingMinutes: estimateReadingMinutes(content) };
}
