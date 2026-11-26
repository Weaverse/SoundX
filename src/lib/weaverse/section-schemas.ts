import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";

import {
  accordionItemSchema,
  schema as accordionSchema,
} from "@/sections/accordion/schema";
import {
  schema as articlesSchema,
  articleItemSchema,
} from "@/sections/articles/schema";

import {
  schema as collectionSchema,
  collectionTabSchema,
} from "@/sections/collection/schema";
import {
  collectionItemSchema,
  schema as collectionListSchema,
} from "@/sections/collection-list/schema";
import {
  comparisonProductSchema,
  comparisonRowSchema,
  schema as comparisonSchema,
} from "@/sections/comparison/schema";
import {
  schema as contentGridSchema,
  contentGridItemSchema,
} from "@/sections/content-grid/schema";
import {
  brandLogoSchema,
  schema as discoverBrandsSchema,
} from "@/sections/discover-brands/schema";
import {
  schema as featuredProductSchema,
  featuredProductImageSchema,
  featuredProductSpecGroupSchema,
  featuredProductSpecRowSchema,
} from "@/sections/featured-product/schema";
import {
  schema as highlightSchema,
  highlightTechnologySchema,
  highlightBenefitSchema,
} from "@/sections/highlight/schema";
import { schema as imageBannerSchema } from "@/sections/image-banner/schema";
import {
  schema as imageHotspotSchema,
  imageHotspotItemSchema,
} from "@/sections/image-hotspot/schema";
import {
  schema as imageWithTextSchema,
  imageWithTextStorySchema,
} from "@/sections/image-with-text/schema";
import {
  schema as slideshowSchema,
  slideshowSlideSchema,
} from "@/sections/slideshow/schema";
import { schema as textBlockSchema } from "@/sections/text-block/schema";
import { schema as videoSchema } from "@/sections/video/schema";
import { schema as mainSchema } from "./main-schema";

export const SECTION_SCHEMAS: WeaverseNextComponent["schema"][] = [
  mainSchema,
  textBlockSchema,
  imageBannerSchema,
  discoverBrandsSchema,
  brandLogoSchema,
  collectionListSchema,
  collectionItemSchema,
  collectionSchema,
  collectionTabSchema,
  videoSchema,
  comparisonSchema,
  comparisonProductSchema,
  comparisonRowSchema,
  contentGridSchema,
  contentGridItemSchema,
  imageHotspotSchema,
  imageHotspotItemSchema,
  imageWithTextSchema,
  imageWithTextStorySchema,
  accordionSchema,
  accordionItemSchema,
  articlesSchema,
  articleItemSchema,
  highlightSchema,
  highlightTechnologySchema,
  highlightBenefitSchema,
  slideshowSchema,
  slideshowSlideSchema,
  featuredProductSchema,
  featuredProductImageSchema,
  featuredProductSpecGroupSchema,
  featuredProductSpecRowSchema,
];
