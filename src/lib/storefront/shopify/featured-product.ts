import "server-only";

import { gql } from "@shopify/hydrogen";
import { createShopifyReadClient } from "./client";

const FEATURED_PRODUCT_PURCHASE_QUERY = gql(`
  query FeaturedProductPurchase($handle: String!, $after: String) {
    product(handle: $handle) {
      id
      handle
      title
      vendor
      description
      onlineStoreUrl
      featuredImage { url altText width height }
      images(first: 30) {
        nodes { url altText width height }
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
        }
      }
      variants(first: 250, after: $after) {
        nodes {
          id
          availableForSale
          quantityAvailable
          selectedOptions { name value }
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          image { url altText width height }
        }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`);

const FEATURED_PRODUCT_SPECIFICATIONS_QUERY = gql(`
  query FeaturedProductSpecifications($handle: String!) {
    product(handle: $handle) {
      id
      handle
      title
      featuredImage { url altText }
      images(first: 30) {
        nodes { url altText }
      }
      priceRange {
        minVariantPrice { amount currencyCode }
      }
      rating: metafield(namespace: "reviews", key: "rating") { value }
      ratingCount: metafield(namespace: "reviews", key: "rating_count") { value }
    }
  }
`);

export async function readFeaturedProductPurchase(handle: string) {
  let client = createShopifyReadClient();
  let readPage = async (after?: string) => {
    let { data, errors } = await client.graphql(
      FEATURED_PRODUCT_PURCHASE_QUERY,
      { variables: { handle, after } },
    );
    if (errors?.some((error) => error.path?.at(-1) !== "quantityAvailable")) {
      return null;
    }
    return data?.product ?? null;
  };

  let product = await readPage();
  if (!product) return null;
  let { nodes, pageInfo } = product.variants;
  let variants = [...nodes];

  while (pageInfo.hasNextPage) {
    let cursor = pageInfo.endCursor;
    if (!cursor) return null;
    let next = await readPage(cursor);
    if (!next || next.variants.pageInfo.endCursor === cursor) return null;
    variants.push(...next.variants.nodes);
    pageInfo = next.variants.pageInfo;
  }

  return { ...product, variants };
}

export async function readFeaturedProductSpecifications(handle: string) {
  let { data, errors } = await createShopifyReadClient().graphql(
    FEATURED_PRODUCT_SPECIFICATIONS_QUERY,
    { variables: { handle } },
  );
  if (errors?.length) return null;
  return data?.product ?? null;
}
