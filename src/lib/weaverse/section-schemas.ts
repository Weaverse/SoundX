import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";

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
  schema as highlightSchema,
  highlightTechnologySchema,
  highlightBenefitSchema,
} from "@/sections/highlight/schema";
import { schema as imageBannerSchema } from "@/sections/image-banner/schema";
import {
  schema as imageHotspotSchema,
  imageHotspotItemSchema,
} from "@/sections/image-hotspot/schema";
import { schema as textBlockSchema } from "@/sections/text-block/schema";
import { schema as videoSchema } from "@/sections/video/schema";

export const SECTION_SCHEMAS: WeaverseNextComponent["schema"][] = [
import {
  schema as slideshowSchema,
  slideshowSlideSchema,
} from "@/sections/slideshow/schema";
  textBlockSchema,
  imageBannerSchema,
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
  articlesSchema,
  articleItemSchema,
  highlightSchema,
  highlightTechnologySchema,
  highlightBenefitSchema,
];
  slideshowSchema,
  slideshowSlideSchema,
