import "server-only";

import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";
import { loadArticleItem } from "@/sections/articles/loader";
import {
  articleItemSchema,
  articlesItemSchema,
} from "@/sections/articles/schema";
import {
  loadCollection,
  loadCollectionTab,
} from "@/sections/collection/loader";
import {
  schema as collectionSchema,
  collectionTabSchema,
} from "@/sections/collection/schema";
import { loadCollectionListItem } from "@/sections/collection-list/loader";
import { collectionItemSchema } from "@/sections/collection-list/schema";
import {
  loadComparison,
  loadComparisonProduct,
} from "@/sections/comparison/loader";
import {
  comparisonProductSchema,
  legacyComparisonProductSchema,
  schema as comparisonSchema,
} from "@/sections/comparison/schema";

import { loadFeaturedProduct } from "@/sections/featured-product/loader";
import { schema as featuredProductSchema } from "@/sections/featured-product/schema";
import { loadImageHotspotItem } from "@/sections/image-hotspot/loader";
import { imageHotspotItemSchema } from "@/sections/image-hotspot/schema";

import { loadProductSliderProduct } from "@/sections/product-slider/loader";
import { productSliderProductSchema } from "@/sections/product-slider/schema";

import { SECTION_SCHEMAS } from "./section-schemas";

const NO_RENDER: WeaverseNextComponent["default"] = () => null;

const SECTION_LOADERS = new Map<
  WeaverseNextComponent["schema"],
  NonNullable<WeaverseNextComponent["loader"]>
>([
  [collectionItemSchema, loadCollectionListItem],
  [collectionSchema, loadCollection],
  [collectionTabSchema, loadCollectionTab],
  [comparisonSchema, loadComparison],
  [comparisonProductSchema, loadComparisonProduct],
  [legacyComparisonProductSchema, loadComparisonProduct],
  [imageHotspotItemSchema, loadImageHotspotItem],
  [articleItemSchema, loadArticleItem],
  [articlesItemSchema, loadArticleItem],
  [featuredProductSchema, loadFeaturedProduct],
  [productSliderProductSchema, loadProductSliderProduct],
]);

export const WEAVERSE_SERVER_COMPONENTS: WeaverseNextComponent[] =
  SECTION_SCHEMAS.map((schema) => {
    let loader = SECTION_LOADERS.get(schema);
    return { default: NO_RENDER, schema, ...(loader ? { loader } : {}) };
  });
