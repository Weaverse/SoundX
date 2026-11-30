"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/lib/cn";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  FeaturedProductDescription,
  FeaturedProductHeading,
  FeaturedProductNote,
  FeaturedProductShipping,
  FeaturedProductShopNow,
} from "./blocks";
import type { loadFeaturedProduct } from "./loader";
import { ProductGallery } from "./product-gallery";
import { FeaturedProductPurchase } from "./purchase";
import {
  FEATURED_PRODUCT_BLOCK_TYPES,
  resolveFeaturedProductBlockType,
} from "./schema";
import { FeaturedProductSpecifications } from "./specifications";
import "./featured-product.css";

type FeaturedProductProps = WeaverseElementProps & {
  layout?: "purchase" | "specifications" | null;
  product?: { handle?: string } | null;
  useContentBlocks?: boolean;
  loaderData?: Awaited<ReturnType<typeof loadFeaturedProduct>>;
  children?: ReactNode;
  heading?: string;
  description?: string;
  shopNowLabel?: string;
  specificationsNote?: string;
  addToBagLabel?: string;
  productDetailsLabel?: string;
  showShopPay?: boolean;
  shippingMessage?: string;
  specGroupHeadingColor?: string;
  ref?: Ref<HTMLElement>;
};

const PURCHASE_PREVIEW_IMAGES = [
  { url: "/sections/featured-product/purchase-front.png" },
  { url: "/sections/featured-product/purchase-side.png" },
];

export default function FeaturedProduct({
  layout,
  product,
  useContentBlocks,
  loaderData,
  children,
  heading,
  description,
  shopNowLabel,
  specificationsNote,
  addToBagLabel,
  productDetailsLabel,
  showShopPay,
  shippingMessage,
  specGroupHeadingColor,
  className,
  ref,
  ...rest
}: FeaturedProductProps) {
  let item = useItemInstance();
  let studio = item?.weaverse.isDesignMode || item?.weaverse.isPreviewMode;
  let displayedLayout =
    (studio && layout) || loaderData?.layout || layout || "purchase";
  let data =
    loaderData?.layout === displayedLayout &&
    (!studio ||
      product === undefined ||
      product?.handle?.trim() === loaderData.handle)
      ? loaderData
      : null;
  let {
    shipping,
    heading: headingType,
    description: descriptionType,
    shopNow,
    note,
    image,
  } = FEATURED_PRODUCT_BLOCK_TYPES;
  let blocks = new Map<string, ReactNode>();
  let images: ReactNode[] = [];
  for (let child of Children.toArray(children)) {
    if (!isValidElement<{ id?: string }>(child) || !child.props.id) continue;
    let savedType = item?.weaverse.itemInstances.get(child.props.id)?.data.type;
    if (!savedType) continue;
    let type = resolveFeaturedProductBlockType(savedType);
    if (type === image) {
      images.push(child);
    } else if (!blocks.has(type)) {
      blocks.set(type, child);
    }
  }
  let shippingSlot =
    useContentBlocks === true ? (
      blocks.get(shipping)
    ) : (
      <FeaturedProductShipping content={shippingMessage} />
    );
  let headingColor =
    displayedLayout === "specifications"
      ? specGroupHeadingColor?.trim()
      : undefined;
  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-featured-product", className)}
      data-featured-layout={displayedLayout}
      hidden={!data && !studio}
      style={
        headingColor
          ? ({
              "--soundx-featured-group-heading-color": headingColor,
            } as CSSProperties)
          : undefined
      }
    >
      {!data && studio && displayedLayout === "purchase" && (
        <div className="grid gap-6">
          <ProductGallery images={PURCHASE_PREVIEW_IMAGES} />
          {addToBagLabel && (
            <SectionAction showInactive>{addToBagLabel}</SectionAction>
          )}
          {shippingSlot}
        </div>
      )}
      {data?.layout === "purchase" && (
        <FeaturedProductPurchase
          key={data.id}
          product={data}
          addToBagLabel={addToBagLabel}
          productDetailsLabel={productDetailsLabel}
          showShopPay={showShopPay}
          shipping={shippingSlot}
        />
      )}
      {displayedLayout === "specifications" && (data || studio) && (
        <FeaturedProductSpecifications
          product={data?.layout === "specifications" ? data : undefined}
          heading={
            useContentBlocks === true
              ? blocks.get(headingType)
              : heading && <FeaturedProductHeading content={heading} />
          }
          description={
            useContentBlocks === true
              ? blocks.get(descriptionType)
              : description && (
                  <FeaturedProductDescription content={description} />
                )
          }
          shopNow={
            useContentBlocks === true
              ? blocks.get(shopNow)
              : shopNowLabel && <FeaturedProductShopNow label={shopNowLabel} />
          }
          note={
            useContentBlocks === true
              ? blocks.get(note)
              : specificationsNote && (
                  <FeaturedProductNote content={specificationsNote} />
                )
          }
          images={images}
        />
      )}
    </section>
  );
}

export { schema } from "./schema";
