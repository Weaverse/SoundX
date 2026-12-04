import { createContext } from "react";
import type { CollectionFilters } from "@/lib/storefront/collection-filters";
import type { formatProductCard } from "@/lib/storefront/shopify/product-card";

export type ListingSlice = {
  products: ReturnType<typeof formatProductCard>[];
  nextHref?: string;
};

export type MainCollectionData =
  | (ListingSlice & {
      scope?: "catalog" | "search";
      status: "ready";
      sourceHref: string;
      scopeKey?: string;
      countCapped?: boolean;
      sortOptions?: { label: string; selected: boolean; href: string }[];
      totalCount?: Promise<number | undefined> | number;
      filters?: CollectionFilters;
    })
  | {
      scope?: "catalog" | "search";
      status: "error";
      filters?: CollectionFilters;
    };

export const MAIN_COLLECTION_CONTEXT = createContext<
  MainCollectionData | undefined
>(undefined);

export const COLLECTION_GRID_VISIBLE_CONTEXT = createContext(false);
