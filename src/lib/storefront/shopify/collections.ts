import "server-only";

import { gql } from "@shopify/hydrogen";
import { createShopifyReadClient } from "./client";

const COLLECTION_QUERY = gql(`
  query CollectionListItem($handle: String!) {
    collection(handle: $handle) {
      title
      image { url }
      onlineStoreUrl
      products(first: 250) {
        nodes { id }
        pageInfo { hasNextPage }
      }
    }
  }
`);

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

const CARD_PRODUCT = gql(
  `fragment StorefrontCardProduct on Product {
          id
          handle
          title
          vendor
          onlineStoreUrl
          availableForSale
          totalInventory
          featuredImage {
            url
            altText
          }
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
            minVariantPrice {
              amount
              currencyCode
            }
          }
  }`,
  [CARD_VARIANT],
);

const COLLECTION_PRODUCTS_QUERY = gql(
  `
  query CollectionProducts($handle: String!, $first: Int!) {
    collection(handle: $handle) {
      title
      products(first: $first) {
        nodes {
          ...StorefrontCardProduct
        }
      }
    }
  }
`,
  [CARD_PRODUCT],
);

const HOTSPOT_PRODUCT_QUERY = gql(
  `query ImageHotspotProduct($handle: String!) {
    product(handle: $handle) { ...StorefrontCardProduct }
  }`,
  [CARD_PRODUCT],
);

export async function readHotspotProduct(handle: string) {
  let { data, errors } = await createShopifyReadClient().graphql(
    HOTSPOT_PRODUCT_QUERY,
    { variables: { handle } },
  );
  let hasRequiredFieldError = errors?.some((error) => {
    let field = error.path?.at(-1);
    return field !== "quantityAvailable" && field !== "totalInventory";
  });
  return hasRequiredFieldError ? null : (data?.product ?? null);
}

const SLIDER_PRODUCT_QUERY = gql(
  `query ProductSliderProduct($handle: String!) {
    product(handle: $handle) { ...StorefrontCardProduct tags }
  }`,
  [CARD_PRODUCT],
);

export async function readProductSliderProduct(handle: string) {
  let { data, errors } = await createShopifyReadClient().graphql(
    SLIDER_PRODUCT_QUERY,
    { variables: { handle } },
  );
  let hasRequiredFieldError = errors?.some((error) => {
    let field = error.path?.at(-1);
    return field !== "quantityAvailable" && field !== "totalInventory";
  });
  return hasRequiredFieldError ? null : (data?.product ?? null);
}

export async function readCollectionListItem(handle: string) {
  let { data, errors } = await createShopifyReadClient().graphql(
    COLLECTION_QUERY,
    { variables: { handle } },
  );
  let collection = data?.collection;

  if (errors?.length || !collection) return null;

  return {
    title: collection.title,
    href: collection.onlineStoreUrl ?? undefined,
    imageUrl: collection.image?.url,
    productCount: collection.products.pageInfo.hasNextPage
      ? undefined
      : collection.products.nodes.length,
  };
}

export async function readCollectionProducts(handle: string, first: number) {
  let { data, errors } = await createShopifyReadClient().graphql(
    COLLECTION_PRODUCTS_QUERY,
    { variables: { handle, first } },
  );
  let collection = data?.collection;

  let hasRequiredFieldError = errors?.some((error) => {
    let field = error.path?.at(-1);
    return field !== "quantityAvailable" && field !== "totalInventory";
  });
  if (hasRequiredFieldError || !collection) return null;

  return {
    title: collection.title,
    products: collection.products.nodes,
  };
}
