"use client";

import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";

import * as Collection from "@/sections/collection";
import * as CollectionTab from "@/sections/collection/collection-tab";
import * as CollectionList from "@/sections/collection-list";
import * as CollectionItem from "@/sections/collection-list/collection-item";
import * as ImageBanner from "@/sections/image-banner";
import * as TextBlock from "@/sections/text-block";
import * as Video from "@/sections/video";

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
  entry(TextBlock),
  entry(ImageBanner),
  entry(CollectionList),
  entry(CollectionItem),
  entry(Collection),
  entry(CollectionTab),
  entry(Video),
];
