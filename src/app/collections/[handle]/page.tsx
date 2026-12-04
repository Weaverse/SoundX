import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { CatalogGrid } from "@/components/catalog-grid";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { prepareCollectionFilters } from "@/lib/storefront/collection-filters";
import { readListingCount } from "@/lib/storefront/shopify/listing-count";
import {
  listingHref,
  listingSlice,
  listingSortOptions,
  readMainCollection,
} from "@/lib/storefront/shopify/main-collection";
import { WeaversePage } from "@/lib/weaverse/page";
import { type SearchParams, toSearchParams } from "@/lib/weaverse/request-info";
import { hasVisibleSection } from "@/lib/weaverse/section-visibility";
import {
  loadNavigationDirectory,
  loadWeaversePage,
  weaverseProjectId,
} from "@/lib/weaverse/server";
import type { CollectionHeroData } from "@/sections/collection-hero/data-context";
import { COLLECTION_HERO_TYPE } from "@/sections/collection-hero/schema";
import type { MainCollectionData } from "@/sections/main-collection/data-context";
import {
  MAIN_COLLECTION_TYPE,
  PRODUCT_GRID_TYPE,
  TOOLBAR_TYPE,
} from "@/sections/main-collection/schema";

const MAIN_COLLECTION_PREVIEW_TYPES = new Set([
  MAIN_COLLECTION_TYPE,
  PRODUCT_GRID_TYPE,
  TOOLBAR_TYPE,
]);

type CollectionPageProps = {
  params: Promise<{ handle: string }>;
  searchParams: Promise<SearchParams>;
};

async function CollectionContent({
  params,
  searchParams,
}: CollectionPageProps) {
  let { handle } = await params;
  await connection();

  let query = await searchParams;
  let pathname = `/collections/${encodeURIComponent(handle)}`;
  let urlParams = toSearchParams(query);
  let projectId = weaverseProjectId();
  let [{ keys, selected, collection, filters: effectiveFilters }, data] =
    await Promise.all([
      readMainCollection(handle, urlParams),
      loadWeaversePage({
        type: "COLLECTION",
        pathname,
        handle,
        searchParams: query,
      }),
    ]);

  let composition = projectId && data?.page ? { data, projectId } : null;
  let configs = composition?.data.configs;
  let isMainCollectionPreview =
    configs?.isPreviewMode === true &&
    typeof configs.sectionType === "string" &&
    MAIN_COLLECTION_PREVIEW_TYPES.has(configs.sectionType);
  let hasMainCollection =
    composition &&
    hasVisibleSection(composition.data.page, MAIN_COLLECTION_TYPE, {
      respectEmptyChildren: true,
    });
  if (collection === null && !isMainCollectionPreview) {
    notFound();
  }

  let heroData: CollectionHeroData | undefined;
  let mainCollection: MainCollectionData | undefined;
  if (collection) {
    let {
      products,
      hasNextPage,
      endCursor,
      filters,
      currencyCode,
      priceFacets,
      technicalKeys,
      ...hero
    } = collection;
    heroData = hero;
    mainCollection = {
      status: "ready",
      ...listingSlice(pathname, urlParams, products, {
        hasNextPage,
        endCursor,
      }),
      sourceHref: listingHref(pathname, urlParams),
      sortOptions: listingSortOptions(pathname, urlParams),
      totalCount: hasMainCollection
        ? readListingCount(handle, effectiveFilters)
        : undefined,
      filters: prepareCollectionFilters(
        pathname,
        urlParams,
        selected,
        filters,
        currencyCode,
        priceFacets,
        keys ?? technicalKeys,
      ),
    };
  } else if (collection === undefined) {
    mainCollection = {
      status: "error",
      filters: prepareCollectionFilters(pathname, urlParams, selected, []),
    };
  }

  let isDesignMode = composition?.data.configs?.isDesignMode === true;
  let directory = composition
    ? await loadNavigationDirectory(composition.data)
    : undefined;
  let showFallbackHeading =
    isDesignMode ||
    !composition ||
    !hasVisibleSection(composition.data.page, COLLECTION_HERO_TYPE);

  return (
    <div data-collection-design={isDesignMode ? "" : undefined}>
      {composition && (
        <WeaversePage
          {...composition}
          collection={heroData}
          directory={directory}
          mainCollection={mainCollection}
        />
      )}
      {!hasMainCollection && !isMainCollectionPreview && (
        <section
          className="mx-auto max-w-page px-6 py-12"
          data-main-collection-fallback=""
        >
          {showFallbackHeading && heroData && (
            <h1
              className="font-heading text-heading-h2"
              data-collection-fallback-heading=""
            >
              {heroData.title}
            </h1>
          )}
          <div className="mt-6">
            {mainCollection?.status === "ready" ? (
              <CatalogGrid
                products={mainCollection.products}
                empty={
                  <p>
                    {mainCollection.filters?.chips.length
                      ? STATIC_CONTENT.mainCollection.filteredEmpty
                      : STATIC_CONTENT.mainCollection.empty}
                  </p>
                }
              />
            ) : (
              <p>{STATIC_CONTENT.mainCollection.error}</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default function CollectionPage(props: CollectionPageProps) {
  return (
    <Suspense
      fallback={<p className="collection-loading">Loading collection…</p>}
    >
      <CollectionContent {...props} />
    </Suspense>
  );
}
