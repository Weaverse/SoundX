import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import {
  catalogFilterLinks,
  listingHref,
  listingSortOptions,
  readMainCatalog,
} from "@/lib/storefront/shopify/main-collection";
import { WeaversePage } from "@/lib/weaverse/page";
import { type SearchParams, toSearchParams } from "@/lib/weaverse/request-info";
import { hasVisibleSection } from "@/lib/weaverse/section-visibility";
import {
  loadNavigationDirectory,
  loadWeaversePage,
  weaverseProjectId,
} from "@/lib/weaverse/server";
import type { MainCollectionData } from "@/sections/main-collection/data-context";
import {
  MAIN_COLLECTION_TYPE,
  PRODUCT_GRID_TYPE,
  TOOLBAR_TYPE,
} from "@/sections/main-collection/schema";

import { ProductsLoading } from "./products-loading";

type AllProductsPageProps = {
  searchParams: Promise<SearchParams>;
};

async function AllProductsContent({ searchParams }: AllProductsPageProps) {
  await connection();

  let query = await searchParams;
  let urlParams = toSearchParams(query);
  let pathname = "/products";
  let projectId = weaverseProjectId();
  let data = await loadWeaversePage({
    type: "ALL_PRODUCTS",
    pathname,
    searchParams: query,
  });

  if (!projectId || !data?.page) {
    notFound();
  }

  let hasMainCollection = hasVisibleSection(data.page, MAIN_COLLECTION_TYPE, {
    respectEmptyChildren: true,
  });
  let configs = data.configs;
  let isMainCollectionPreview =
    configs?.isPreviewMode === true &&
    (configs.sectionType === MAIN_COLLECTION_TYPE ||
      configs.sectionType === TOOLBAR_TYPE ||
      configs.sectionType === PRODUCT_GRID_TYPE);
  let [catalog, directory] = await Promise.all([
    readMainCatalog(urlParams, {
      includeMetadata: hasMainCollection || isMainCollectionPreview,
    }).catch(() => undefined),
    loadNavigationDirectory(data),
  ]);
  let mainCollection: MainCollectionData = catalog
    ? {
        scope: "catalog",
        status: "ready",
        ...catalog,
        sourceHref: listingHref(pathname, urlParams),
        sortOptions: listingSortOptions(pathname, urlParams),
      }
    : {
        scope: "catalog",
        status: "error",
        filters: catalogFilterLinks(urlParams),
      };

  return (
    <WeaversePage
      data={data}
      projectId={projectId}
      directory={directory}
      mainCollection={mainCollection}
    />
  );
}

export default function AllProductsPage(props: AllProductsPageProps) {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <AllProductsContent {...props} />
    </Suspense>
  );
}
