"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import { Children, isValidElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import type { loadFeaturedProduct } from "./loader";
import { FeaturedProductPurchase } from "./purchase";
import { FeaturedProductSpecifications } from "./specifications";
import "./featured-product.css";

type FeaturedProductProps = WeaverseElementProps & {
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
};

export default function FeaturedProduct({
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
  className,
  ...rest
}: FeaturedProductProps) {
  let item = useItemInstance();
  let images: ReactNode[] = [];
  let groups: ReactNode[] = [];
  if (loaderData?.layout === "specifications") {
    for (let child of Children.toArray(children)) {
      if (!isValidElement<{ id?: string }>(child) || !child.props.id) continue;
      let type = item?.weaverse.itemInstances.get(child.props.id)?.data.type;
      if (type === "featured-product-image") images.push(child);
      if (type === "featured-product-spec-group") groups.push(child);
    }
  }
  return (
    <section
      {...elementAttributes(rest)}
      className={cn("soundx-featured-product", className)}
      data-featured-layout={loaderData?.layout}
      hidden={!loaderData}
    >
      {loaderData?.layout === "purchase" && (
        <FeaturedProductPurchase
          key={loaderData.id}
          product={loaderData}
          addToBagLabel={addToBagLabel}
          productDetailsLabel={productDetailsLabel}
          showShopPay={showShopPay}
          shippingMessage={shippingMessage}
        />
      )}
      {loaderData?.layout === "specifications" && (
        <FeaturedProductSpecifications
          key={loaderData.id}
          product={loaderData}
          heading={heading}
          description={description}
          shopNowLabel={shopNowLabel}
          specificationsNote={specificationsNote}
          images={images}
        >
          {groups}
        </FeaturedProductSpecifications>
      )}
    </section>
  );
}

export { schema } from "./schema";
