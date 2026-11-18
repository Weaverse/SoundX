import "server-only";

import { formatMoney } from "@shopify/hydrogen";
import type { WeaverseNextComponentLoaderArgs } from "@weaverse/hydrogen/next/server";
import { readJudgeMeRating } from "@/lib/storefront/reviews/judge-me";
import { readPreviewRating } from "@/lib/storefront/reviews/preview";
import { readCollectionProducts } from "@/lib/storefront/shopify/collections";

const SECTION_PRODUCT_LIMIT = 6;
const TAB_PRODUCT_LIMIT = 4;

type CollectionLoaderSettings = {
  layout?: unknown;
  collection?: { handle?: unknown };
};

type CollectionProduct = NonNullable<
  Awaited<ReturnType<typeof readCollectionProducts>>
>["products"][number];

function imageFinishKey(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function readFinishImages(
  images: CollectionProduct["images"]["nodes"],
  label: string,
) {
  let suffix = `-${imageFinishKey(label)}-angle-`;
  return images.filter(({ url }) => {
    let filename = URL.parse(url)?.pathname.split("/").at(-1) ?? "";
    let index = filename.toLowerCase().lastIndexOf(suffix);
    return (
      index >= 0 &&
      /^\d+\.[a-z0-9]+$/i.test(filename.slice(index + suffix.length))
    );
  });
}

function readRating(product: CollectionProduct) {
  let count = Number(product.ratingCount?.value);
  if (!Number.isSafeInteger(count) || count <= 0 || !product.rating?.value) {
    return undefined;
  }

  try {
    let rating = JSON.parse(product.rating.value) as {
      value?: string | number;
      scale_max?: string | number;
    } | null;
    let value = Number(rating?.value);
    let max = Number(rating?.scale_max ?? 5);
    if (Number.isFinite(value) && max > 0 && value >= 0 && value <= max) {
      return { value: (value / max) * 5, count };
    }
  } catch {
    // Review apps may leave legacy or incomplete aggregates.
  }
  return undefined;
}

function formatCollectionProduct(product: CollectionProduct, locale?: string) {
  let formatPrice = (
    price: CollectionProduct["priceRange"]["minVariantPrice"],
  ) => formatMoney(price, { locale: locale ?? "en-US" }).toString();
  let colorOption =
    product.options.find(({ name }) =>
      /^(colou?r|màu(?: sắc)?)$/iu.test(name.trim()),
    ) ??
    product.options.find(({ name }) => name.trim().toLowerCase() === "finish");
  let variants = product.variants.nodes;
  let images = product.images.nodes;
  let finishImagesByLabel = new Map<string, typeof images>();
  let genericImages = images;
  let finishLabels = (colorOption?.optionValues ?? [])
    .map(({ name }) => name)
    .sort((a, b) => imageFinishKey(b).length - imageFinishKey(a).length);
  for (let label of finishLabels) {
    let matches = readFinishImages(genericImages, label);
    finishImagesByLabel.set(label, matches);
    genericImages = genericImages.filter((image) => !matches.includes(image));
  }

  return {
    id: product.id,
    title: product.title,
    vendor: product.vendor,
    onlineStoreUrl: product.onlineStoreUrl,
    availableForSale: product.availableForSale,
    quantityAvailable: product.totalInventory,
    featuredImage: product.featuredImage,
    images: product.images.nodes.slice(0, 3),
    formattedPrice: formatPrice(product.priceRange.minVariantPrice),
    rating: readRating(product),
    sizes: product.options
      .find(({ name }) => /^(size|kích cỡ|kích thước)$/iu.test(name.trim()))
      ?.optionValues.map(({ name }) => name),
    colors: colorOption?.optionValues.flatMap(
      ({ name, swatch, firstSelectableVariant }) => {
        let variant =
          variants.find(
            (entry) =>
              entry.availableForSale &&
              entry.selectedOptions.some(
                (option) =>
                  option.name === colorOption.name && option.value === name,
              ),
          ) ?? firstSelectableVariant;
        if (!variant) return [];
        let finishImages = finishImagesByLabel.get(name) ?? [];
        let image =
          finishImages.find((entry) => entry.url === variant.image?.url) ??
          finishImages[0] ??
          variant.image ??
          product.featuredImage;

        return [
          {
            label: name,
            color: swatch?.color ?? undefined,
            swatchImage:
              swatch?.image?.__typename === "MediaImage"
                ? swatch.image.image?.url
                : undefined,
            variant: {
              id: variant.id,
              image,
              gallery: [...finishImages, ...genericImages]
                .filter((entry) => entry.url !== image?.url)
                .slice(0, 2),
              selectedOptions: variant.selectedOptions,
              availableForSale: variant.availableForSale,
              quantityAvailable: variant.quantityAvailable,
              price: formatPrice(variant.price),
              compareAtPrice:
                variant.compareAtPrice &&
                Number(variant.compareAtPrice.amount) >
                  Number(variant.price.amount)
                  ? formatPrice(variant.compareAtPrice)
                  : undefined,
            },
          },
        ];
      },
    ),
  };
}

async function loadSelectedCollection(
  settings: CollectionLoaderSettings | undefined,
  limit: number,
  locale: string | undefined,
) {
  let handle = settings?.collection?.handle;

  if (typeof handle !== "string" || !handle.trim()) return null;

  let collection = await readCollectionProducts(handle.trim(), limit);
  if (!collection) return null;

  return {
    title: collection.title,
    products: await Promise.all(
      collection.products.map(async (product) => {
        let card = formatCollectionProduct(product, locale);
        return {
          ...card,
          rating:
            card.rating ??
            (await readJudgeMeRating(product.id)) ??
            readPreviewRating(product.id),
        };
      }),
    ),
  };
}

export async function loadCollection({
  data,
  context,
}: WeaverseNextComponentLoaderArgs) {
  let settings = data as CollectionLoaderSettings | undefined;

  if (settings?.layout === "tabs") return null;

  return loadSelectedCollection(
    settings,
    SECTION_PRODUCT_LIMIT,
    context?.i18n?.locale,
  );
}

export async function loadCollectionTab({
  data,
  context,
}: WeaverseNextComponentLoaderArgs) {
  return loadSelectedCollection(
    data as CollectionLoaderSettings | undefined,
    TAB_PRODUCT_LIMIT,
    context?.i18n?.locale,
  );
}
