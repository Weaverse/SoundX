import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";

import {
  collectionItemSchema,
  schema as collectionListSchema,
} from "@/sections/collection-list/schema";
import { schema as imageBannerSchema } from "@/sections/image-banner/schema";
import { schema as textBlockSchema } from "@/sections/text-block/schema";

export const SECTION_SCHEMAS: WeaverseNextComponent["schema"][] = [
  textBlockSchema,
  imageBannerSchema,
  collectionListSchema,
  collectionItemSchema,
];
