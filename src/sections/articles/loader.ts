import "server-only";

import { tryParseUrl } from "@/lib/url";
import type { WeaverseNextComponentLoaderArgs } from "@weaverse/hydrogen/next/server";
import { readArticleItem } from "@/lib/storefront/shopify/articles";

export function parseArticleUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  let input = value.trim();
  if (!input.startsWith("/") && !/^https?:\/\//i.test(input)) return null;
  if (input.startsWith("//") || input.includes("\\")) return null;
  let url = tryParseUrl(input, "https://article-path.invalid");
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

export function estimateReadingMinutes(content: string) {
  let words =
    content.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return words ? Math.max(1, Math.ceil(words / 200)) : null;
}

export async function loadArticleItem({
  data,
}: WeaverseNextComponentLoaderArgs) {
  let handles = parseArticleUrl(
    (data as { articleUrl?: unknown } | undefined)?.articleUrl,
  );
  if (!handles) return null;
  let article = await readArticleItem(
    handles.blogHandle,
    handles.articleHandle,
  );
  if (!article) return null;
  let { content, ...card } = article;
  return { ...card, readingMinutes: estimateReadingMinutes(content) };
}
