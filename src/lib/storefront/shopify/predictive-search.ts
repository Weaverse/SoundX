import "server-only";

import { createPredictiveSearchServerHandlers, gql } from "@shopify/hydrogen";

const PREDICTIVE_SEARCH_OPTIONS = {
  fragments: {
    product: gql(`
      fragment PredictiveSearchProductFragment on Product {
        featuredImage { url altText }
        onlineStoreUrl
      }
    `),
  },
  types: ["QUERY", "PRODUCT", "COLLECTION", "PAGE"],
  limit: 5,
  limitScope: "EACH",
  unavailableProducts: "LAST",
} satisfies Parameters<typeof createPredictiveSearchServerHandlers>[0];

export const PREDICTIVE_SEARCH_HANDLERS = createPredictiveSearchServerHandlers(
  PREDICTIVE_SEARCH_OPTIONS,
);

export type SearchSuggestions = Extract<
  Awaited<ReturnType<typeof PREDICTIVE_SEARCH_HANDLERS.get>>,
  { type: "json" }
>["data"];
