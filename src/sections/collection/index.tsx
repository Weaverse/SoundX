"use client";

import type { WeaverseImage } from "@weaverse/hydrogen/next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { CollectionTabs } from "./collection-tab";
import { type CollectionData, CollectionProducts } from "./products";

import "./collection.css";

type CollectionProps = WeaverseElementProps & {
  layout?: "banner-grid" | "tabs" | "split-banner";
  heading?: string;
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
  let tabs = layout === "tabs";
  let split = layout === "split-banner";
  let badgeLabel = showProductBadge ? productBadgeLabel?.trim() : undefined;
  let image = bannerImage?.url ? bannerImage : bannerMobileImage;
  let hasBanner = Boolean(
    image?.url ||
      bannerHeading ||
      bannerDescription ||
      (bannerButtonLabel && bannerButtonUrl),
  );

  return (
    <section
      {...elementAttributes(rest)}
      className={cn(
        "soundx-collection py-12 min-[1024px]:py-20",
        tabs ? "bg-background" : "bg-surface-subtle",
        className,
      )}
      data-layout={layout}
    >
      <div
        className={cn(
          "soundx-collection-inner mx-auto flex w-full max-w-[1480px] flex-col px-5 min-[1024px]:px-8",
          split ? "gap-16" : "gap-10 min-[1024px]:gap-16",
        )}
      >
        {(heading || (viewAllLabel && viewAllUrl)) && (
          <header
            className={cn(
              "flex flex-col items-start gap-2 min-[1024px]:flex-row min-[1024px]:items-center min-[1024px]:justify-between",
              split && "max-[1024px]:px-3",
            )}
          >
            {heading && (
              <h2 className="font-heading text-heading-h4 text-text-main">
                {heading}
              </h2>
            )}
            {viewAllLabel && viewAllUrl && (
              <Link
                href={viewAllUrl}
                className="font-sans text-ui-base-medium hover:underline"
              >
                {viewAllLabel}
              </Link>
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
                    ? "items-center justify-center text-center"
                    : "items-start justify-end",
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
                    <h3 className="wrap-break-word font-heading text-heading-h5">
                      {bannerHeading}
                    </h3>
                  )}
                  {bannerDescription && (
                    <p className="font-sans text-ui-base">
                      {bannerDescription}
                    </p>
                  )}
                  {bannerButtonLabel && bannerButtonUrl && (
                    <Button
                      href={bannerButtonUrl}
                      variant={split ? "secondary" : "primary"}
                      withBorder={false}
                      className="duration-300"
                    >
                      {bannerButtonLabel}
                    </Button>
                  )}
                </div>
              </div>
            )}
            {Boolean(loaderData?.products.length) && (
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
