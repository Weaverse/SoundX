import { useState } from "react";

import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { storefrontImageUrl } from "@/lib/storefront/image";
import type { formatProductCard } from "@/lib/storefront/shopify/product-card";

export function useCollectionCard(
  product: ReturnType<typeof formatProductCard>,
) {
  let [color, setColor] = useState<string>();
  let selectedColor =
    product.colors?.find(({ label }) => label === color) ?? product.colors?.[0];
  let variant = selectedColor?.variant;
  let gallery = [
    ...new Map(
      [
        variant?.image,
        ...(variant?.gallery === undefined
          ? [product.featuredImage, ...(product.images ?? [])]
          : variant.gallery),
      ].flatMap((image) => (image ? [[image.url, image] as const] : [])),
    ).values(),
  ].slice(0, 3);
  let [mainImage, hoverImage] = gallery.map(({ url, altText }) => ({
    src: storefrontImageUrl(url, 720),
    alt: altText || product.title,
    unoptimized: true,
  }));
  let price = variant?.price ?? product.formattedPrice;
  let quantity = variant
    ? variant.quantityAvailable
    : product.quantityAvailable;
  let available = variant?.availableForSale ?? product.availableForSale;
  let availabilityLabel: string = STATIC_CONTENT.collection.unavailable;
  if (available) {
    availabilityLabel =
      quantity != null && quantity > 0
        ? STATIC_CONTENT.collection.availableQuantity(quantity)
        : STATIC_CONTENT.collection.available;
  }
  let swatches = product.colors?.map(
    ({ label, color, swatchImage, variant }) => {
      let sampleImage =
        swatchImage ?? (!color ? variant.image?.url : undefined);
      return {
        label,
        color,
        image: sampleImage ? storefrontImageUrl(sampleImage, 80) : undefined,
        selected: label === selectedColor?.label,
      };
    },
  );

  return {
    variant,
    gallery,
    available,
    quantity,
    card: {
      image: mainImage ?? null,
      hoverImage,
      imageTransitionKey: color === undefined ? undefined : variant?.id,
      zoomOnHover: Boolean(variant && !hoverImage),
      price,
      compareAtPrice: variant?.compareAtPrice,
      swatches: swatches?.length ? swatches : undefined,
      onSwatchSelect: swatches?.length ? setColor : undefined,
      availabilityLabel,
    },
  };
}
