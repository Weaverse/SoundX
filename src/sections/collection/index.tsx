"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";

import type { ReactNode } from "react";

import { SectionAction } from "@/sections/section-action";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { CollectionTabs } from "./collection-tab";
import { type CollectionData, CollectionProducts } from "./products";
import { COLLECTION_BANNER_IMAGE, COLLECTION_DEFAULT_HEADINGS } from "./schema";

import "./collection.css";

type CollectionProps = WeaverseElementProps & {
  layout?: "banner-grid" | "tabs" | "split-banner";
  heading?: string | null;
  viewAllLabel?: string;
  viewAllUrl?: string;
  showProductBadge?: boolean;
  productBadgeLabel?: string;
  bannerImage?: WeaverseImage;
  bannerMobileImage?: WeaverseImage;
  bannerHeading?: string;
  bannerDescription?: string;
  bannerButtonLabel?: string;
  bannerButtonUrl?: string;
  loaderData?: CollectionData | null;
  children?: ReactNode;
};

export default function Collection({
  layout = "banner-grid",
  heading,
  viewAllLabel,
  viewAllUrl,
  showProductBadge,
  productBadgeLabel,
  bannerImage,
  bannerMobileImage,
  bannerHeading,
  bannerDescription,
  bannerButtonLabel,
  bannerButtonUrl,
  loaderData,
  children,
  className,
  ...rest
}: CollectionProps) {
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let bannerGrid = layout === "banner-grid";
  let tabs = layout === "tabs";
  let title =
    heading === null
      ? COLLECTION_DEFAULT_HEADINGS[tabs ? "tabs" : "banner"]
      : heading;
  let split = layout === "split-banner";
  let badgeLabel = showProductBadge ? productBadgeLabel?.trim() : undefined;
  let image = bannerImage?.url
    ? bannerImage
    : bannerMobileImage?.url
      ? bannerMobileImage
      : COLLECTION_BANNER_IMAGE;
  let hasBanner = Boolean(
    image?.url || bannerHeading || bannerDescription || bannerButtonLabel,
  );

  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "soundx-collection py-12 min-[1024px]:py-section-wide",
        split ? "md:max-[1024px]:py-section-mobile" : "md:max-[1024px]:py-14",
        tabs ? "bg-background" : "bg-surface-subtle",
        className,
      )}
      data-layout={layout}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-page flex-col px-page-mobile min-[1024px]:px-page-desktop",
          split
            ? "gap-16 md:max-[1024px]:px-8"
            : "gap-10 md:gap-16 md:max-[1024px]:px-page-tablet",
        )}
      >
        {(title || viewAllLabel) && (
          <header
            className={cn(
              "flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between",
              split && "max-md:px-3",
            )}
          >
            {title && (
              <h2
                className={cn(
                  "font-heading text-heading-h4 text-text-main",
                  bannerGrid && "wrap-break-word max-md:me-8 min-[1024px]:ms-1",
                  split && "min-[1024px]:-ms-2",
                )}
              >
                {title}
              </h2>
            )}
            {viewAllLabel && (
              <SectionAction
                href={viewAllUrl}
                textLink
                className={cn(
                  "font-sans text-ui-base-medium hover:underline",
                  bannerGrid && "min-[1024px]:me-1",
                )}
              >
                {viewAllLabel}
              </SectionAction>
            )}
          </header>
        )}

        {tabs ? (
          <CollectionTabs badgeLabel={badgeLabel}>{children}</CollectionTabs>
        ) : (
          <div
            className="soundx-collection-body"
            data-has-banner={hasBanner || undefined}
          >
            {hasBanner && (
              <div
                className={cn(
                  "soundx-collection-banner relative isolate flex flex-col overflow-hidden rounded-md bg-text-main p-9 text-text-inverse",
                  split
                    ? "items-center justify-center text-center md:max-[1024px]:rounded-sm"
                    : "items-start justify-end max-md:py-8",
                )}
              >
                {image?.url && (
                  <picture>
                    {bannerImage?.url && bannerMobileImage?.url && (
                      <source
                        media="(width < 1024px)"
                        srcSet={bannerMobileImage.url}
                      />
                    )}
                    <img
                      src={image.url}
                      alt=""
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      className="absolute inset-0 -z-10 size-full object-cover"
                    />
                  </picture>
                )}
                <div
                  className={cn(
                    "flex w-full max-w-[400px] flex-col gap-6",
                    split ? "items-center" : "items-start",
                  )}
                >
                  {bannerHeading && (
                    <h3
                      className={cn(
                        "wrap-break-word font-heading text-heading-h5",
                        split
                          ? "min-[1024px]:text-heading-h4"
                          : "min-[1024px]:text-heading-h3",
                      )}
                    >
                      {bannerHeading}
                    </h3>
                  )}
                  {bannerDescription && (
                    <p className="font-sans text-ui-base">
                      {bannerDescription}
                    </p>
                  )}
                  {bannerButtonLabel && (
                    <SectionAction
                      href={bannerButtonUrl}
                      variant={split ? "secondary" : "primary"}
                      withBorder={false}
                      className="duration-300"
                    >
                      {bannerButtonLabel}
                    </SectionAction>
                  )}
                </div>
              </div>
            )}
            {(Boolean(loaderData?.products.length) ||
              (studio && !loaderData)) && (
              <section
                className="soundx-collection-products"
                aria-label={split && hasBanner ? loaderData?.title : undefined}
                tabIndex={split && hasBanner ? 0 : undefined}
              >
                <CollectionProducts data={loaderData} badgeLabel={badgeLabel} />
              </section>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export { schema } from "./schema";
