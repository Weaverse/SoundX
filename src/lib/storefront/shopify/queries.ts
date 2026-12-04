import "server-only";

import { gql } from "@shopify/hydrogen";

const CARD_VARIANT = gql(`
  fragment CollectionCardVariant on ProductVariant {
    id
    availableForSale
    quantityAvailable
    selectedOptions { name value }
    image { url altText }
    price { amount currencyCode }
    compareAtPrice { amount currencyCode }
  }
`);

export const CARD_PRODUCT = gql(
  `fragment StorefrontCardProduct on Product {
    id
    handle
    title
    vendor
    onlineStoreUrl
    availableForSale
    totalInventory
    featuredImage { url altText }
    images(first: 48) {
      nodes { url altText }
    }
    options {
      name
      optionValues {
        name
        swatch {
          color
          image { __typename ... on MediaImage { image { url } } }
        }
        firstSelectableVariant { ...CollectionCardVariant }
      }
    }
    variants(first: 30) {
      nodes { ...CollectionCardVariant }
    }
    rating: metafield(namespace: "reviews", key: "rating") { value }
    ratingCount: metafield(namespace: "reviews", key: "rating_count") { value }
    priceRange {
      minVariantPrice { amount currencyCode }
    }
  }`,
  [CARD_VARIANT],
);
