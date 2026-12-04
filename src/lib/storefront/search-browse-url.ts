const STUDIO_PARAM =
  /^(?:isDesignMode|isPreviewMode|sectionType|__revisionId|__weaverseDraftItem|weaverse(?:DraftItem|ProjectId|Host|Version|Incarnation))$/i;
const ATTRIBUTION_PARAM =
  /^(?:utm_[a-z0-9_]+|gclid|fbclid|msclkid|pr_[a-z0-9_]+)$/i;

export const SEARCH_STUDIO_HEADER = "x-soundx-search-studio";

export function searchStudioParams(params: URLSearchParams) {
  return [...params].filter(([name]) => STUDIO_PARAM.test(name));
}

function isForwarded(name: string) {
  return STUDIO_PARAM.test(name) || ATTRIBUTION_PARAM.test(name);
}

export function searchForwardedParams(params: URLSearchParams) {
  return [...params].filter(([name]) => isForwarded(name));
}

export function searchBrowseParams(params: URLSearchParams) {
  return new URLSearchParams(
    [...params].filter(
      ([name]) =>
        name === "q" ||
        name === "sort_by" ||
        name === "after" ||
        name === "before" ||
        name.startsWith("filter.") ||
        isForwarded(name),
    ),
  );
}
