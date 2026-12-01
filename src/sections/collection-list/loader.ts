import "server-only";

import type { WeaverseNextComponentLoaderArgs } from "@weaverse/hydrogen/next/server";
import { readCollectionListItem } from "@/lib/storefront/shopify/collections";

export async function loadCollectionListItem({
  data,
}: WeaverseNextComponentLoaderArgs) {
  let handle = (data as { collection?: { handle?: unknown } } | undefined)
    ?.collection?.handle;

  if (typeof handle !== "string" || !handle.trim()) return null;

  return readCollectionListItem(handle.trim());
}
