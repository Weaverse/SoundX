"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/product-card";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import type { loadCollection } from "./loader";

export type CollectionData = NonNullable<
  Awaited<ReturnType<typeof loadCollection>>
>;
type CollectionProduct = CollectionData["products"][number];

const PREVIEW_SWATCHES = [
  { label: "Light grey sample", color: "#D9D9D9", selected: true },
  { label: "Dark grey sample", color: "#A5A2A7" },
];

const PRODUCT_EXAMPLE_IMAGES = [
  "/sections/collection/product-1.png",
  "/sections/collection/product-2.png",
];

const ACTIONS = [
  { icon: "shopping-bag", label: STATIC_CONTENT.collection.addToCart },
  { icon: "eye", label: STATIC_CONTENT.collection.quickView },
  { icon: "layout-columns", label: STATIC_CONTENT.collection.compare },
] as const;

function collectionImageUrl(src: string, width = 720) {
  let url = URL.parse(src);
  if (!url || !/(^|\.)(cdn\.shopify\.com|mock\.shop)$/.test(url.hostname)) {
    return src;
  }

  url.searchParams.set("width", String(width));
  return url.href;
}

function CollectionProductCard({
  product,
  badgeLabel,
}: {
  product: CollectionProduct;
  badgeLabel?: string;
}) {
  let [color, setColor] = useState<string>();
  let dialog = useRef<HTMLDialogElement>(null);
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
    src: collectionImageUrl(url),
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
        image: sampleImage ? collectionImageUrl(sampleImage, 80) : undefined,
        selected: label === selectedColor?.label,
      };
    },
  );

  return (
    <div className="min-w-0">
      <ProductCard
        href={product.onlineStoreUrl ?? undefined}
        title={product.title}
        titleClassName="max-[1024px]:line-clamp-2 max-[1024px]:min-h-[2lh]"
        brand={product.vendor}
        badges={
          badgeLabel
            ? [
                {
                  label: badgeLabel,
                  variant: "custom",
                  backgroundColor: "var(--color-primary-background)",
                  textColor: "var(--color-text-inverse)",
                },
              ]
            : undefined
        }
        image={mainImage ?? null}
        hoverImage={hoverImage}
        imageTransitionKey={color === undefined ? undefined : variant?.id}
        zoomOnHover={Boolean(variant && !hoverImage)}
        price={price}
        compareAtPrice={variant?.compareAtPrice}
        rating={product.rating}
        swatches={swatches?.length ? swatches : PREVIEW_SWATCHES}
        onSwatchSelect={swatches?.length ? setColor : undefined}
        availabilityLabel={availabilityLabel}
        actions={ACTIONS.map(({ icon, label }) => (
          <Button
            key={icon}
            size="icon"
            aria-label={label}
            title={label}
            disabled={icon !== "eye"}
            onClick={
              icon === "eye" ? () => dialog.current?.showModal() : undefined
            }
            className="rounded-md disabled:opacity-100 focus-visible:-outline-offset-4! focus-visible:outline-white!"
          >
            <Icon
              name={icon}
              size={16}
              strokeWidth={1.5}
              stroke="currentColor"
            />
          </Button>
        ))}
      />
      <dialog
        ref={dialog}
        aria-label={product.title}
        className="m-auto max-h-[90dvh] w-[min(90vw,38rem)] overflow-y-auto rounded-md bg-background p-6 text-text-main backdrop:bg-media-overlay/40"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-heading-h5">{product.title}</h3>
            <form method="dialog">
              <Button type="submit" size="sm" variant="outlined">
                {STATIC_CONTENT.collection.close}
              </Button>
            </form>
          </div>
          <p>
            {price} · {availabilityLabel}
          </p>
          {variant?.selectedOptions.map(({ name, value }) => (
            <p key={name}>
              {name}: {value}
            </p>
          ))}
          {Boolean(product.sizes?.length) && (
            <p>
              {STATIC_CONTENT.collection.sizes}: {product.sizes?.join(", ")}
            </p>
          )}
          <div className="grid grid-cols-3 gap-2">
            {gallery.map(({ url, altText }) => (
              <div
                key={url}
                className="relative aspect-square overflow-hidden rounded-md"
              >
                <Image
                  src={collectionImageUrl(url, 400)}
                  alt={altText || product.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}

export function CollectionProducts({
  data,
  badgeLabel,
}: {
  data?: CollectionData | null;
  badgeLabel?: string;
}) {
  let studio = useItemInstance()?.weaverse.isDesignMode;
  if (!data && studio) {
    return PRODUCT_EXAMPLE_IMAGES.map((src) => (
      <ProductCard
        key={src}
        title="Apple Lightning Earpods"
        brand="Apple"
        price="$60.00"
        image={{ src, alt: "" }}
      />
    ));
  }
  return data?.products.map((product) => (
    <CollectionProductCard
      key={product.id}
      product={product}
      badgeLabel={badgeLabel}
    />
  ));
}
