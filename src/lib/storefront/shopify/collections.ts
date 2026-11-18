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
