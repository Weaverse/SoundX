"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import { type ReactNode, type Ref, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  COLLECTION_LAYOUT,
  CollectionBanner,
  CollectionTitle,
  CollectionViewAll,
} from "./blocks";
import { CollectionTabs, collectionChildren } from "./collection-tab";
import { type CollectionData, CollectionProducts } from "./products";
import type { CollectionLayout } from "./schema";

import "./collection.css";

type CollectionProps = WeaverseElementProps &
  SectionLayoutProps & {
    layout?: CollectionLayout;
    useContentBlocks?: boolean;
    heading?: string | null;
    headingLevel?: string | null;
    viewAllLabel?: string | null;
    viewAllUrl?: string | null;
    showProductBadge?: boolean;
    productBadgeLabel?: string;
    bannerImage?: WeaverseImage | null;
    bannerMobileImage?: WeaverseImage | null;
    bannerHeading?: string | null;
    bannerHeadingLevel?: string | null;
    bannerDescription?: string | null;
    bannerButtonLabel?: string | null;
    bannerButtonUrl?: string | null;
    loaderData?: CollectionData | null;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  };

export default function Collection({
  layout = "banner-grid",
  contentWidth = "design-default",
  verticalPadding = "design-default",
  useContentBlocks = false,
  heading,
  headingLevel,
  viewAllLabel,
  viewAllUrl,
  showProductBadge,
  productBadgeLabel,
  bannerImage,
  bannerMobileImage,
  bannerHeading,
  bannerHeadingLevel,
  bannerDescription,
  bannerButtonLabel,
  bannerButtonUrl,
  loaderData,
  children,
  ref,
  className,
  ...rest
}: CollectionProps) {
  let section = useItemInstance();
  let studio = section?.weaverse.isDesignMode;
  let tabs = layout === "tabs";
  let split = layout === "split-banner";
  let badgeLabel = showProductBadge ? productBadgeLabel?.trim() : undefined;
  // The SDK falls back to childIds for an empty children array. For authored
  // content blocks, an explicitly empty array instead means all were deleted.
  let nodes =
    useContentBlocks && section?.data.children?.length === 0
      ? undefined
      : children;
  let blocks = useContentBlocks ? collectionChildren(section, nodes) : [];
  let title = blocks.find(
    ({ instance }) => instance.data.type === "collection-heading",
  )?.node;
  let viewAll = blocks.find(
    ({ instance }) => instance.data.type === "collection-view-all",
  )?.node;
  let banner = tabs
    ? undefined
    : blocks.find(({ instance }) => instance.data.type === "collection-banner");
  let getBannerVisibility = () =>
    !!banner && !banner.instance.getSnapShot().__hidden;
  let visibleBanner = useSyncExternalStore(
    (notify) => banner?.instance.subscribe(notify) ?? (() => {}),
    getBannerVisibility,
    getBannerVisibility,
  );
  // The legacy banner always has promotion media as its final fallback.
  let hasBanner = !useContentBlocks || visibleBanner;
  let hasHeader = useContentBlocks
    ? title || viewAll
    : heading === null || heading || viewAllLabel;

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-collection",
        verticalPadding === "design-default"
          ? cn(
              "py-12 min-[1024px]:py-section-wide",
              split
                ? "md:max-[1024px]:py-section-mobile"
                : "md:max-[1024px]:py-14",
            )
          : "py-[var(--section-layout-padding)]",
        SECTION_VERTICAL_PADDING[verticalPadding],
        tabs ? "bg-background" : "bg-surface-subtle",
        className,
      )}
      data-layout={layout}
    >
      <COLLECTION_LAYOUT.Provider value={layout}>
        <div
          className={cn(
            "mx-auto flex w-full flex-col",
            split ? "gap-16" : "gap-10 md:gap-16",
            (contentWidth === "design-default" || contentWidth === "fixed") &&
              "max-w-page",
            contentWidth !== "full" &&
              cn(
                "px-page-mobile min-[1024px]:px-page-desktop",
                split
                  ? "md:max-[1024px]:px-8"
                  : "md:max-[1024px]:px-page-tablet",
              ),
          )}
        >
          {hasHeader && (
            <header
              className={cn(
                "flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between",
                split && "max-md:px-3",
                useContentBlocks && "empty:hidden",
              )}
            >
              {useContentBlocks ? (
                title
              ) : (
                <CollectionTitle
                  content={heading}
                  headingLevel={headingLevel}
                />
              )}
              {useContentBlocks ? (
                viewAll
              ) : (
                <CollectionViewAll label={viewAllLabel} url={viewAllUrl} />
              )}
            </header>
          )}

          {tabs ? (
            <CollectionTabs badgeLabel={badgeLabel}>{nodes}</CollectionTabs>
          ) : (
            <div
              className="soundx-collection-body"
              data-has-banner={hasBanner || undefined}
            >
              {useContentBlocks ? (
                visibleBanner && banner?.node
              ) : (
                <CollectionBanner
                  image={bannerImage}
                  mobileImage={bannerMobileImage}
                  heading={bannerHeading}
                  headingLevel={bannerHeadingLevel}
                  description={bannerDescription}
                  buttonLabel={bannerButtonLabel}
                  buttonUrl={bannerButtonUrl}
                />
              )}
              {(Boolean(loaderData?.products.length) ||
                (studio && !loaderData)) && (
                <section
                  className="soundx-collection-products"
                  aria-label={
                    split && hasBanner ? loaderData?.title : undefined
                  }
                  tabIndex={split && hasBanner ? 0 : undefined}
                >
                  <CollectionProducts
                    data={loaderData}
                    badgeLabel={badgeLabel}
                  />
                </section>
              )}
            </div>
          )}
        </div>
      </COLLECTION_LAYOUT.Provider>
    </section>
  );
}

export { schema } from "./schema";
