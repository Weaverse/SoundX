import "server-only";

import { formatMoney } from "@shopify/hydrogen";
import type { WeaverseNextComponentLoaderArgs } from "@weaverse/hydrogen/next/server";
import { readJudgeMeRating } from "@/lib/storefront/reviews/judge-me";
import { readProductSliderProduct } from "@/lib/storefront/shopify/collections";
import { formatProductCard } from "@/lib/storefront/shopify/product-card";

type CardImage = {
  url: string;
  altText?: string | null;
};

export type SliderProduct = {
  id: string;
  title: string;
  vendor: string;
  onlineStoreUrl: string;
  availableForSale: boolean;
  quantityAvailable?: number | null;
  featuredImage?: CardImage | null;
  formattedPrice: string;
  formattedCompareAtPrice?: string;
  rating?: { value: number; count?: number };
  bestSeller: boolean;
  colors?: {
    label: string;
    color?: string;
    swatchImage?: string;
    variant: {
      id: string;
      image?: CardImage | null;
      availableForSale: boolean;
      quantityAvailable?: number | null;
      price: string;
      compareAtPrice?: string;
    };
  }[];
};

export async function loadProductSliderProduct({
  data,
  context,
}: WeaverseNextComponentLoaderArgs): Promise<SliderProduct | null> {
  let handle = (data as { product?: { handle?: unknown } } | undefined)?.product
    ?.handle;
  if (typeof handle !== "string" || !handle.trim()) return null;

  try {
    let product = await readProductSliderProduct(handle.trim());
    if (!product) return null;
    let locale = context?.i18n?.locale;
    let card = formatProductCard(product, locale);
    let variant = product.variants.nodes[0];
    let compareAt = variant?.compareAtPrice;
    let formattedCompareAtPrice =
      !card.colors?.length &&
      product.variants.nodes.length === 1 &&
      compareAt &&
      compareAt.currencyCode === variant.price.currencyCode &&
      Number(compareAt.amount) > Number(variant.price.amount)
        ? formatMoney(compareAt, { locale: locale ?? "en-US" }).toString()
        : undefined;

    return {
      ...card,
      onlineStoreUrl:
        product.onlineStoreUrl ||
        `/products/${encodeURIComponent(product.handle)}`,
      rating: card.rating ?? (await readJudgeMeRating(product.id)),
      formattedCompareAtPrice,
      bestSeller: product.tags.some((tag) =>
        /^best[\s_-]*seller$/i.test(tag.trim()),
      ),
    };
  } catch {
    return null;
  }
}
