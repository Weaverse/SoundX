import {
  getPredictiveSearchItemUrl,
  getSearchResultUrl,
  type PredictiveSearchCollectionItem,
} from "@shopify/hydrogen";

import { tryParseUrl } from "@/lib/url";

import { SHOPIFY_ROUTE_TEMPLATES } from "./shopify/route-templates";

const PREDICTIVE_SEARCH_TIMEOUT_MS = 3000;

export function fetchPredictiveSuggestions(
  input: RequestInfo | URL,
  init?: RequestInit,
) {
  let deadline = AbortSignal.timeout(PREDICTIVE_SEARCH_TIMEOUT_MS);
  let signal = init?.signal
    ? AbortSignal.any([init.signal, deadline])
    : deadline;
  return fetch(input, { ...init, signal });
}

export function parsePopularKeywords(value?: string) {
  let keywords = new Map<string, string>();
  for (let entry of value?.split(/[,\r\n]+/) ?? []) {
    let keyword = entry.trim();
    let key = keyword.normalize("NFC").toLowerCase();
    if (keyword && !keywords.has(key)) keywords.set(key, keyword);
    if (keywords.size === 3) break;
  }
  return [...keywords.values()];
}

export function readSearchTerm(query: string | string[] | undefined) {
  return (Array.isArray(query) ? query[0] : query)?.trim() ?? "";
}

export function searchResourceHref(
  item:
    | PredictiveSearchCollectionItem
    | { __typename: "Page" }
    | {
        __typename: "Product";
        handle: string;
        onlineStoreUrl: string | null;
        trackingParameters: string | null;
      },
  term: string,
): string | undefined {
  if (item.__typename === "Collection") {
    return getPredictiveSearchItemUrl(item, {
      routes: SHOPIFY_ROUTE_TEMPLATES,
      term,
    });
  }
  // SoundX has no Page or PDP route. A product can link only to the canonical
  // Online Store destination supplied on that Shopify product.
  if (item.__typename === "Page" || !item.onlineStoreUrl) return;

  let source = item.onlineStoreUrl;
  if (
    !/^https:\/\/[^/?#@]+\/products\/[^/?#]+$/i.test(source) ||
    /[\s\\]/u.test(source)
  )
    return;
  let url = tryParseUrl(source);
  if (
    !url ||
    url.username ||
    url.password ||
    url.port ||
    !/^(?:[a-z0-9-]+\.)+[a-z][a-z0-9-]*$/i.test(url.hostname) ||
    url.pathname !== `/products/${encodeURIComponent(item.handle)}` ||
    item.handle === "." ||
    item.handle === ".."
  )
    return;

  return getSearchResultUrl({
    baseUrl: url.href,
    term,
    trackingParameters: item.trackingParameters,
  });
}
