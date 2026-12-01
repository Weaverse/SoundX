import "server-only";

import { gql } from "@shopify/hydrogen";
import { createShopifyReadClient } from "./client";

const COMPARISON_PRODUCT_QUERY = gql(`
  query ComparisonProduct($handle: String!) {
    product(handle: $handle) {
      id
      handle
      title
      onlineStoreUrl
      featuredImage { url altText width height }
      priceRange {
        minVariantPrice { amount currencyCode }
      }
      options {
        name
        optionValues {
          name
          swatch {
            color
            image {
              __typename
              ... on MediaImage { image { url altText } }
            }
          }
          firstSelectableVariant { image { url altText } }
        }
      }
      metafields(identifiers: [
        { namespace: "info", key: "driver" }
        { namespace: "info", key: "weight" }
        { namespace: "info", key: "dimensions" }
        { namespace: "info", key: "battery" }
      ]) {
        namespace
        key
        type
        value
      }
    }
  }
`);

export async function readComparisonProduct(handle: string) {
  let { data, errors } = await createShopifyReadClient().graphql(
    COMPARISON_PRODUCT_QUERY,
    { variables: { handle } },
  );

  if (errors?.length || !data?.product) return null;

  return data.product;
}
