import "server-only";

import { gql } from "@shopify/hydrogen";
import type { ProductSortKeys } from "@shopify/hydrogen/storefront-api-types";
import { createShopifyReadClient } from "./client";
import { ALL_PRODUCTS_QUERY } from "./collection-query";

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

export async function readAllProducts(
  first: number,
  after?: string,
  request?: Request,
  sort?: { sortKey: ProductSortKeys; reverse: boolean },
  query?: string,
) {
  let { data, errors } = await createShopifyReadClient(request).graphql(
    ALL_PRODUCTS_QUERY,
    {
      variables: {
        first,
        ...(after === undefined ? {} : { after }),
        ...sort,
        ...(query === undefined ? {} : { query }),
      },
    },
  );
  let hasRequiredFieldError = errors?.some(({ path }) => {
    let field = path?.at(-1);
    return field !== "quantityAvailable" && field !== "totalInventory";
  });

  if (hasRequiredFieldError || !data?.products) {
    throw new Error("Could not read the Shopify product catalog.");
  }

  return {
    products: data.products.nodes,
    pageInfo: data.products.pageInfo,
  };
}
