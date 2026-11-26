"use client";

import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";

import * as Accordion from "@/sections/accordion";
import * as AccordionItem from "@/sections/accordion/accordion-item";
import * as Articles from "@/sections/articles";
import * as ArticleItem from "@/sections/articles/article-item";
import * as Collection from "@/sections/collection";
import * as CollectionTab from "@/sections/collection/collection-tab";
import * as CollectionList from "@/sections/collection-list";
import * as CollectionItem from "@/sections/collection-list/collection-item";
import * as Comparison from "@/sections/comparison";
import * as ComparisonProduct from "@/sections/comparison/comparison-product";
import * as ComparisonRow from "@/sections/comparison/comparison-row";
import * as ContentGrid from "@/sections/content-grid";
import * as ContentGridItem from "@/sections/content-grid/content-grid-item";
import * as DiscoverBrands from "@/sections/discover-brands";
import * as BrandLogo from "@/sections/discover-brands/brand-logo";
import * as FeaturedProduct from "@/sections/featured-product";
import {
  FeaturedProductImage,
  FeaturedProductSpecGroup,
  FeaturedProductSpecRow,
} from "@/sections/featured-product/blocks";
import {
  featuredProductImageSchema,
  featuredProductSpecGroupSchema,
  featuredProductSpecRowSchema,
} from "@/sections/featured-product/schema";
import * as Highlight from "@/sections/highlight";
import * as HighlightBenefit from "@/sections/highlight/highlight-benefit";
import * as HighlightTechnology from "@/sections/highlight/highlight-technology";
import * as ImageBanner from "@/sections/image-banner";
import * as ImageHotspot from "@/sections/image-hotspot";
import * as ImageHotspotItem from "@/sections/image-hotspot/image-hotspot-item";
import * as ImageWithText from "@/sections/image-with-text";
import { imageWithTextStorySchema } from "@/sections/image-with-text/schema";
import * as Slideshow from "@/sections/slideshow";
import * as SlideshowSlide from "@/sections/slideshow/slideshow-slide";
import * as TextBlock from "@/sections/text-block";
import * as Video from "@/sections/video";
import * as Main from "./main";

function entry(module: {
  default: unknown;
  schema: WeaverseNextComponent["schema"];
}): WeaverseNextComponent {
  return {
    default: module.default as WeaverseNextComponent["default"],
    schema: module.schema,
  };
}

export const WEAVERSE_COMPONENTS: WeaverseNextComponent[] = [
  entry(Main),
  entry(TextBlock),
  entry(ImageBanner),
  entry(DiscoverBrands),
  entry(BrandLogo),
  entry(CollectionList),
  entry(CollectionItem),
  entry(Collection),
  entry(CollectionTab),
  entry(Video),
  entry(Comparison),
  entry(ComparisonProduct),
  entry(ComparisonRow),
  entry(ContentGrid),
  entry(ContentGridItem),
  entry(ImageHotspot),
  entry(ImageHotspotItem),
  entry(ImageWithText),
  entry({
    default: ImageWithText.ImageWithTextStory,
    schema: imageWithTextStorySchema,
  }),
  entry(Accordion),
  entry(AccordionItem),
  entry(Articles),
  entry(ArticleItem),
  entry(Highlight),
  entry(HighlightTechnology),
  entry(HighlightBenefit),
  entry(Slideshow),
  entry(SlideshowSlide),
  entry(FeaturedProduct),
  entry({ default: FeaturedProductImage, schema: featuredProductImageSchema }),
  entry({
    default: FeaturedProductSpecGroup,
    schema: featuredProductSpecGroupSchema,
  }),
  entry({
    default: FeaturedProductSpecRow,
    schema: featuredProductSpecRowSchema,
  }),
];
