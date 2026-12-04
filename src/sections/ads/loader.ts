import "server-only";

import { gql } from "@shopify/hydrogen";
import type { WeaverseNextComponentLoaderArgs } from "@weaverse/hydrogen/next";

import { createShopifyReadClient } from "@/lib/storefront/shopify/client";

const ADS_COLLECTION_QUERY = gql(`
  query AdsCollectionHandle($id: ID!) {
    node(id: $id) {
      ... on Collection {
        handle
      }
    }
  }
`);

function collectionGid(collection: unknown) {
  if (!collection || typeof collection !== "object" || !("id" in collection)) {
    return null;
  }
  let id = collection.id;
  if (typeof id === "number" && Number.isSafeInteger(id) && id > 0) {
    return `gid://shopify/Collection/${id}`;
  }
  if (typeof id === "string") {
    if (/^gid:\/\/shopify\/Collection\/[1-9]\d*$/.test(id)) {
      return id;
    }
    if (/^[1-9]\d*$/.test(id)) {
      return `gid://shopify/Collection/${id}`;
    }
  }
  return null;
}

export async function loadAdsBanner({ data }: WeaverseNextComponentLoaderArgs) {
  let collection =
    data && typeof data === "object" && "collection" in data
      ? data.collection
      : null;
  let id = collectionGid(collection);
  if (!id) {
    return null;
  }

  try {
    let client = createShopifyReadClient();
    let { data, errors } = await client.graphql(ADS_COLLECTION_QUERY, {
      variables: { id },
    });
    let node = data?.node;
    let handle = node && "handle" in node ? node.handle : null;
    return !errors?.length && typeof handle === "string" && handle.trim()
      ? { handle }
      : null;
  } catch {
    return null;
  }
}
