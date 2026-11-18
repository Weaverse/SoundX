import "server-only";

export function readPreviewRating(productId: string) {
  if (
    process.env.NODE_ENV !== "development" ||
    process.env.JUDGEME_REVIEW_PREVIEW !== "true"
  ) {
    return undefined;
  }

  // Stable across reloads and tabs, with a different sample for each product.
  let seed = 2166136261;
  for (let character of productId) {
    seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
  }
  let count = (seed % 5) + 1;
  let total = 0;
  for (let index = 0; index < count; index++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    total += (seed % 5) + 1;
  }

  return { value: total / count, count, preview: true };
}
