import type { WeaverseNextComponent } from "@weaverse/hydrogen/next";

import { schema as textBlockSchema } from "@/sections/text-block/schema";
import { schema as imageBannerSchema } from "@/sections/image-banner/schema";

export const SECTION_SCHEMAS: WeaverseNextComponent["schema"][] = [
  textBlockSchema,
  imageBannerSchema,
];
