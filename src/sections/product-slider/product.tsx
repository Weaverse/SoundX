import { createContext, type Ref, useContext, useState } from "react";
import {
  ProductCard,
  type ProductCardProps,
} from "@/components/ui/product-card";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { storefrontImageUrl } from "@/lib/storefront/image";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import type { SliderProduct } from "./loader";
import { PRODUCT_SLIDER_DEFAULTS } from "./schema";

type CardSettings = {
  studio?: boolean;
  productHeadingLevel?: string;
  reviewCountColor?: string;
  availabilityColor?: string;
};

export const PRODUCT_SLIDER_CARD_SETTINGS = createContext<CardSettings>({});

type ProductProps = WeaverseElementProps & {
  loaderData?: SliderProduct | null;
  product?: { handle?: string } | null;
  ref?: Ref<HTMLDivElement>;
};

export function ProductSliderProduct({
  loaderData,
  product,
  className,
  ref,
  ...rest
}: ProductProps) {
  let {
    studio,
    productHeadingLevel,
    reviewCountColor = PRODUCT_SLIDER_DEFAULTS.reviewCountColor,
    availabilityColor = PRODUCT_SLIDER_DEFAULTS.availabilityColor,
  } = useContext(PRODUCT_SLIDER_CARD_SETTINGS);
  let { tag, typography } = resolveHeading(
    productHeadingLevel,
    "h3",
    "font-body text-body-semibold",
  );
  let settings = {
    titleAs: tag,
    titleTypography:
      typography === "font-body text-body-semibold"
        ? typography
        : cn("font-heading", typography),
    reviewCountColor:
      reviewCountColor?.trim() || PRODUCT_SLIDER_DEFAULTS.reviewCountColor,
    availabilityColor:
      availabilityColor?.trim() || PRODUCT_SLIDER_DEFAULTS.availabilityColor,
  };
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-product-slider-card", className)}
    >
      {loaderData ? (
        <SliderCard
          key={loaderData.id}
          product={loaderData}
          settings={settings}
        />
      ) : studio &&
        (typeof product?.handle !== "string" || !product.handle.trim()) ? (
        <ProductCard
          {...settings}
          title={STATIC_CONTENT.productSlider.previewTitle}
          brand={STATIC_CONTENT.productSlider.previewBrand}
          image={{
            src: "/sections/image-hotspot/speaker.png",
            alt: "",
            unoptimized: true,
          }}
          price=""
        />
      ) : null}
    </div>
  );
}

function SliderCard({
  product,
  settings,
}: {
  product: SliderProduct;
  settings: Pick<
    ProductCardProps,
    "titleAs" | "titleTypography" | "reviewCountColor" | "availabilityColor"
  >;
}) {
  let [color, setColor] = useState<string>();
  let selected =
    product.colors?.find((value) => value.label === color) ??
    product.colors?.[0];
  let variant = selected?.variant;
  let image = variant?.image ?? product.featuredImage;
  let available = variant?.availableForSale ?? product.availableForSale;
  let quantity = variant
    ? variant.quantityAvailable
    : product.quantityAvailable;
  let stock = STATIC_CONTENT.collection;

  return (
    <ProductCard
      {...settings}
      href={product.onlineStoreUrl}
      title={product.title}
      brand={product.vendor}
      image={
        image
          ? {
              src: storefrontImageUrl(image.url, 720),
              alt: image.altText || product.title,
              unoptimized: true,
            }
          : null
      }
      imageTransitionKey={color === undefined ? undefined : variant?.id}
      price={variant?.price ?? product.formattedPrice}
      compareAtPrice={
        variant ? variant.compareAtPrice : product.formattedCompareAtPrice
      }
      badges={
        product.bestSeller
          ? [
              {
                label: STATIC_CONTENT.productSlider.bestSeller,
                variant: "custom",
                backgroundColor: "var(--color-primary-background)",
                textColor: "var(--color-text-inverse)",
              },
            ]
          : undefined
      }
      rating={product.rating}
      swatches={product.colors?.map((value) => ({
        label: value.label,
        color: value.color,
        image: value.swatchImage
          ? storefrontImageUrl(value.swatchImage, 80)
          : !value.color && value.variant.image
            ? storefrontImageUrl(value.variant.image.url, 80)
            : undefined,
        selected: selected?.label === value.label,
      }))}
      onSwatchSelect={setColor}
      availabilityLabel={
        available
          ? quantity != null && quantity > 0
            ? stock.availableQuantity(quantity)
            : stock.available
          : stock.unavailable
      }
    />
  );
}
